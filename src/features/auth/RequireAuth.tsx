import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useAuth } from "./AuthContext";

// 로그인하지 않았으면 로그인 화면으로 보낸다
export function RequireAuth({ children }: { children: ReactNode }) {
  const { account } = useAuth();
  return account ? children : <Navigate to="/login" replace />;
}
