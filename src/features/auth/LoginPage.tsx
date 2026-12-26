import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { Button } from "../../components/ui/Button";
import { Notice } from "../../components/ui/Notice";
import { usePageTitle } from "../../lib/usePageTitle";
import { useAuth } from "./AuthContext";
import { AuthLayout } from "./AuthLayout";
import { KakaoButton } from "./KakaoButton";

export function LoginPage() {
  usePageTitle("로그인");
  const { account, signIn, startAsGuest } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [missing, setMissing] = useState(false);

  // 체험 중인 사람은 여기서 진짜 계정으로 넘어갈 수 있다
  if (account && !account.guest) return <Navigate to="/app" replace />;

  const login = async () => {
    setBusy(true);
    const found = await signIn();
    setBusy(false);
    if (found) navigate("/app");
    else setMissing(true);
  };

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold">로그인</h1>
      <p className="mt-3 text-lg text-mocha">가입할 때 쓴 카카오 계정으로 로그인해 주세요.</p>
      <div className="mt-8 space-y-3">
        <KakaoButton label="카카오 로그인" busy={busy} onClick={login} />
        {missing && (
          <Notice kind="warn" role="alert">
            가입한 정보가 없어요.{" "}
            <Link to="/signup" className="font-bold underline underline-offset-4">
              회원가입
            </Link>
            을 먼저 해 주세요.
          </Notice>
        )}
        <Button
          variant="outline"
          className="min-h-14 w-full text-lg"
          onClick={() => {
            startAsGuest();
            navigate("/app");
          }}
        >
          로그인 없이 체험하기
        </Button>
      </div>
      <p className="mt-8">
        처음이신가요?{" "}
        <Link to="/signup" className="font-bold underline underline-offset-4">
          회원가입
        </Link>
      </p>
    </AuthLayout>
  );
}
