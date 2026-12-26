import { DrinkIcon } from "../../components/ui/DrinkIcon";
import { GUEST } from "../auth/guest";
import { DayReceipt } from "./DayReceipt";
import { byFit, judge, remainingAfter } from "./recommend";
import { TopResult } from "./ResultCard";
import { BRANDS, DRINKS, SAMPLE_DATE } from "./sampleCatalog";
import type { Brand, Drink } from "./types";

// 홈의 소개에 넣는 예시 화면. 누를 수 없고, 추천 화면과 같은 규칙으로 계산한다
const { profile } = GUEST;
const drink = (id: string) => DRINKS.find((d) => d.id === id)!;
const HAD = [drink("b1")];
const LEFT = remainingAfter(profile, HAD);
const check = (d: Drink, b: Brand) => judge(d, b, profile, LEFT, profile, SAMPLE_DATE);

export function ReceiptExample() {
  return <DayReceipt consumed={HAD} profile={profile} remaining={LEFT} />;
}

export function MenuExample() {
  const rows = ["a2", "b2", "a3", "c2"].map((id) => {
    const d = drink(id);
    const { checks } = check(d, BRANDS.find((b) => b.id === d.brandId)!);
    const over = d.sugarG - LEFT.sugarG!;
    // 알레르기를 먼저 보고, 그다음 당류를 본다
    const why = checks[2].status !== "pass" ? checks[2].value : over > 0 ? `당류 ${over} g 초과` : null;
    return { d, why };
  });
  return (
    <ul className="bg-espresso px-5 py-3 text-white sm:px-7">
      {rows.map(({ d, why }) => (
        <li key={d.id} className="flex items-center gap-4 border-b border-white/15 py-3 last:border-0">
          <DrinkIcon name={d.name} temp={d.temp} className={`h-10 w-9 shrink-0 ${why ? "opacity-40" : ""}`} />
          <span className={`flex-1 font-bold ${why ? "text-white/65 line-through decoration-tangerine decoration-2" : ""}`}>
            {d.name}
          </span>
          <span className={why ? "text-apricot" : "font-bold text-honey"}>{why ?? "조건에 맞아요"}</span>
        </li>
      ))}
    </ul>
  );
}

export function ResultExample() {
  return <TopResult result={byFit(BRANDS, DRINKS, profile, check).results[0]} />;
}
