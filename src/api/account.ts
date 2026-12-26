// 회원 기능의 서버 통신을 모아 둔 곳.
// 지금은 서버 대신 이 브라우저에 저장한다. 백엔드를 붙일 때 이 파일의 함수 안쪽만 바꾸면 된다.
//
//   signInWithKakao  → GET /auth/kakao/login, POST /auth/exchange, GET /me/profile
//   signUp, saveProfile → PUT /me/profile
//   withdraw         → DELETE /me (아직 백엔드에 없음)
import type { Account, Profile } from "../features/profile/types";

const ACCOUNT = "caffpain.account";
const SESSION = "caffpain.session";

// 저장소를 쓸 수 없는 브라우저에서도 화면은 동작하게 한다
const memory = new Map<string, string>();
function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return memory.get(key) ?? null;
  }
}
function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    if (value === null) memory.delete(key);
    else memory.set(key, value);
  }
}

function readAccount(): Account | null {
  const raw = read(ACCOUNT);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Account;
  } catch {
    write(ACCOUNT, null);
    return null;
  }
}

// 새로고침해도 로그인 상태 유지
export function restoreSession(): Account | null {
  return read(SESSION) ? readAccount() : null;
}

// 가입한 적이 없으면 null
export async function signInWithKakao(): Promise<Account | null> {
  const account = readAccount();
  if (account) write(SESSION, "1");
  return account;
}

export async function signUp(nickname: string, profile: Profile): Promise<Account> {
  const account: Account = { nickname, guest: false, profile };
  write(ACCOUNT, JSON.stringify(account));
  write(SESSION, "1");
  return account;
}

export async function saveAccount(account: Account): Promise<void> {
  write(ACCOUNT, JSON.stringify(account));
}

export async function signOut(): Promise<void> {
  write(SESSION, null);
}

export async function withdraw(): Promise<void> {
  write(SESSION, null);
  write(ACCOUNT, null);
}
