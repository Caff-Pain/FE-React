import type { ReactNode } from "react";
import { useLocation } from "react-router";
import { Banner } from "../../components/ui/Banner";
import { ButtonLink } from "../../components/ui/Button";
import { Notice } from "../../components/ui/Notice";
import { SITE } from "../../lib/site";
import { usePageTitle } from "../../lib/usePageTitle";
import { useAuth } from "../auth/AuthContext";
import { MenuExample, ReceiptExample, ResultExample } from "../recommend/Examples";

// 처음 들어온 사람에게 보여 주는 소개. 실제 기능은 로그인한 뒤 /app에서 쓴다
export function HomePage() {
  usePageTitle();
  const { account } = useAuth();
  const { state } = useLocation();
  const notice = (state as { notice?: string } | null)?.notice;
  const start = account ? { to: "/app", label: "내 추천 보기" } : { to: "/signup", label: "회원가입" };

  return (
    <>
      {notice && (
        <div className="mx-auto max-w-5xl px-5 py-4 sm:px-8">
          <Notice role="status">{notice}</Notice>
        </div>
      )}
      <Banner>
        <h1 className="mt-7 text-2xl leading-snug font-bold sm:text-3xl">
          아까 마신 음료까지 세어서
          <br />
          다음 한 잔을 골라 드려요
        </h1>
        <ButtonLink to={start.to} className="mt-7">
          {start.label}
        </ButtonLink>
      </Banner>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Row
          title="아까 마신 음료를 빼요"
          text="하루 목표에서 오늘 마신 음료의 당류와 카페인을 빼고, 얼마나 남았는지 알려 드려요."
        >
          <ReceiptExample />
        </Row>
        <Row
          title="안 맞는 음료를 지워요"
          text="남은 양을 넘거나, 피해야 할 알레르기 성분이 있거나, 성분을 확인할 수 없는 음료는 빼요."
        >
          <MenuExample />
        </Row>
        <Row
          title="남은 음료에서 골라 드려요"
          text="AI 6곳이 추천한 카페 브랜드 가운데 조건이 가장 많이 맞는 음료를 먼저 보여 드려요."
          note={
            <>
              출처:{" "}
              <a href={SITE.genrank} className="font-bold text-espresso underline underline-offset-4">
                GenRank.com
              </a>
            </>
          }
        >
          <ResultExample />
        </Row>
        <p className="border-t border-line py-6 text-sm text-mocha">
          예시 화면의 브랜드와 수치는 가상이에요. 알레르기 성분은 매장에서 섞일 수 있으니 주문할 때 다시 확인해 주세요.
        </p>
      </div>
    </>
  );
}

// 왼쪽에 설명, 오른쪽에 예시 화면
function Row({ title, text, note, children }: { title: string; text: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className="grid items-center gap-6 border-t border-line py-12 first:border-0 md:grid-cols-[1fr_1.5fr] md:gap-14 md:py-16">
      <div>
        <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
        <p className="mt-3 text-mocha">{text}</p>
        {note && <p className="mt-3 text-mocha">{note}</p>}
      </div>
      <div>{children}</div>
    </section>
  );
}
