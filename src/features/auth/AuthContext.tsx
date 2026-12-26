import { createContext, type ReactNode, useContext, useMemo, useState } from "react";
import * as api from "../../api/account";
import type { Account, Profile } from "../profile/types";
import { GUEST } from "./guest";

interface Auth {
  account: Account | null;
  signIn: () => Promise<boolean>;
  signUp: (nickname: string, profile: Profile) => Promise<void>;
  startAsGuest: () => void;
  save: (account: Account) => Promise<void>;
  signOut: () => Promise<void>;
  withdraw: () => Promise<void>;
}

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<Account | null>(api.restoreSession);

  const auth = useMemo<Auth>(
    () => ({
      account,
      // 가입한 적이 없으면 false
      signIn: async () => {
        const found = await api.signInWithKakao();
        setAccount(found);
        return found !== null;
      },
      signUp: async (nickname, profile) => setAccount(await api.signUp(nickname, profile)),
      // 체험 프로필은 저장하지 않는다
      startAsGuest: () => setAccount(GUEST),
      save: async (next) => {
        if (!next.guest) await api.saveAccount(next);
        setAccount(next);
      },
      signOut: async () => {
        await api.signOut();
        setAccount(null);
      },
      withdraw: async () => {
        await api.withdraw();
        setAccount(null);
      },
    }),
    [account],
  );

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export function useAuth(): Auth {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth는 AuthProvider 안에서만 쓸 수 있습니다");
  return auth;
}
