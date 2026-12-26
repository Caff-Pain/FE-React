import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Button } from "../../components/ui/Button";
import { RadioGroup } from "../../components/ui/Choice";
import { Notice } from "../../components/ui/Notice";
import { SITE } from "../../lib/site";
import { usePageTitle } from "../../lib/usePageTitle";
import { useAuth } from "../auth/AuthContext";
import type { Account, Temp } from "../profile/types";
import { DayReceipt } from "./DayReceipt";
import { DrinkPicker } from "./DrinkPicker";
import { byAiOrder, byFit, judge, remainingAfter } from "./recommend";
import { ResultRow, TopResult } from "./ResultCard";
import { BRANDS, DRINKS, SAMPLE_DATE } from "./sampleCatalog";
import type { Brand, Drink } from "./types";

export function RecommendPage() {
  const { account } = useAuth();
  return account ? <Recommend account={account} /> : null;
}

function Recommend({ account }: { account: Account }) {
  usePageTitle("내 추천");
  const { profile } = account;
  const [consumed, setConsumed] = useState<Drink[]>([]);
  const [applied, setApplied] = useState(false);
  // 오늘만 바꾸는 값. 프로필은 그대로 둔다
  const [temp, setTemp] = useState<Temp>(profile.temp);
  const [maxSizeMl, setMaxSize] = useState<number | null>(profile.maxSizeMl);
  const [lowSugar, setLowSugar] = useState(false);

  const remaining = remainingAfter(profile, consumed);
  const { results, excluded } = useMemo(() => {
    const check = (d: Drink, b: Brand) =>
      judge(d, b, profile, remainingAfter(profile, consumed), { temp, maxSizeMl }, SAMPLE_DATE);
    return applied
      ? byFit(BRANDS, DRINKS, profile, check)
      : { results: byAiOrder(BRANDS, DRINKS, check), excluded: [] };
  }, [applied, consumed, maxSizeMl, profile, temp]);

  const [top, ...rest] = results;
  const watchesSugar = profile.health.diabetes !== "none" && profile.health.diabetes !== "no_answer";

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 md:py-14">
      <h1 className="text-3xl font-bold">{account.nickname} 님의 다음 한 잔</h1>
      <div className="mt-5 space-y-3">
        <Notice>화면을 확인하기 위한 예시 자료예요. 브랜드와 수치는 모두 가상이에요.</Notice>
        {account.guest && (
          <Notice>
            우유 알레르기가 있는 체험 프로필로 보고 있어요.{" "}
            <Link to="/signup" className="font-bold underline underline-offset-4">
              내 정보로 가입하기
            </Link>
          </Notice>
        )}
        {!profile.healthConsent && (
          <Notice kind="warn">건강 정보 수집에 동의하지 않아 알레르기가 추천에 반영되지 않아요.</Notice>
        )}
      </div>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[20rem_1fr]">
        <div className="space-y-8">
          <DayReceipt
            consumed={consumed}
            profile={profile}
            remaining={remaining}
            onRemove={(i) => setConsumed(consumed.filter((_, n) => n !== i))}
          />
          <DrinkPicker brands={BRANDS} drinks={DRINKS} onPick={(d) => setConsumed([...consumed, d])} />
        </div>

        <section aria-label="추천 결과">
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <div>
              <p className="mb-2 font-bold">오늘 온도</p>
              <RadioGroup
                name="today-temp"
                value={temp}
                onChange={setTemp}
                options={[
                  { value: "any", label: "상관없음" },
                  { value: "hot", label: "따뜻하게" },
                  { value: "ice", label: "아이스로" },
                ]}
              />
            </div>
            <div>
              <p className="mb-2 font-bold">오늘 크기</p>
              <RadioGroup
                name="today-size"
                value={String(maxSizeMl ?? 0)}
                onChange={(v) => setMaxSize(Number(v) || null)}
                options={[
                  { value: "0", label: "상관없음" },
                  { value: "355", label: "355 mL 이하" },
                  { value: "473", label: "473 mL 이하" },
                ]}
              />
            </div>
          </div>

          {lowSugar ? (
            <div className="mt-6 rounded bg-apricot p-6" role="alert">
              <h2 className="text-2xl font-bold">추천을 멈췄어요</h2>
              <p className="mt-2 max-w-prose">
                저혈당일 때는 당류를 줄인 음료가 맞지 않아요. 의료진에게 안내받은 대처를 먼저 해 주세요. 의식이 흐려지거나 나아지지
                않으면 119에 연락하세요.
              </p>
              <Button className="mt-5" onClick={() => setLowSugar(false)}>
                추천 다시 보기
              </Button>
            </div>
          ) : (
            <>
              <Button
                variant={applied ? "outline" : "accent"}
                className="mt-6 min-h-14 w-full text-lg"
                onClick={() => setApplied(!applied)}
              >
                {applied ? "AI 추천 순서로 돌아가기" : "아까 마신 거까지 반영하기"}
              </Button>
              <h2 className="mt-8 mb-3 text-xl font-bold" aria-live="polite">
                {applied ? "나에게 맞는 순서" : "AI가 많이 추천한 순서"}
              </h2>
              {top ? (
                <>
                  <TopResult result={top} />
                  <ul className="mt-3">
                    {rest.map((r) => (
                      <ResultRow key={r.drink.id} result={r} />
                    ))}
                  </ul>
                </>
              ) : (
                <Notice kind="warn">
                  피할 성분을 빼고 나니 추천할 음료가 없어요. 물이나 무가당 차를 고르고, 성분은 매장에 확인해 주세요.
                </Notice>
              )}
              {excluded.length > 0 && (
                <details className="mt-4 rounded border border-[#c9b5ab] px-4">
                  <summary className="min-h-11 content-center font-bold">알레르기 때문에 뺀 음료 {excluded.length}개</summary>
                  <ul className="pb-4">
                    {excluded.map((r) => (
                      <li key={r.drink.id} className="py-1">
                        {r.brand.name} {r.drink.name}: {r.checks[2].value}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
              {watchesSugar && (
                <Button variant="quiet" className="mt-4 px-0!" onClick={() => setLowSugar(true)}>
                  지금 저혈당 증상이 있어요
                </Button>
              )}
            </>
          )}

          <p className="mt-8 text-mocha">
            알레르기 성분은 매장에서 섞일 수 있으니 주문할 때 다시 확인해 주세요. AI 추천 데이터 출처:{" "}
            <a href={SITE.genrank} className="font-bold text-espresso underline underline-offset-4">
              GenRank.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
