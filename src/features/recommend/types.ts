import type { Allergen } from "../profile/types";

export interface Brand {
  id: string;
  name: string;
  // 이번 주 답변에서 이 브랜드를 언급한 AI 수 (0~6)
  aiMentions: number;
}

export interface Drink {
  id: string;
  brandId: string;
  name: string;
  sizeMl: number;
  temp: "hot" | "ice";
  sugarG: number;
  caffeineMg: number;
  // 빈 목록은 "표시에 없음", null은 "정보 없음"
  allergens: Allergen[] | null;
  mayContain: Allergen[];
  checkedAt: string;
  // 브랜드의 대표 음료. 순서를 바꾸기 전에 보여 준다
  signature?: boolean;
}

export type CheckStatus = "pass" | "fail" | "unknown";

export interface Check {
  label: string;
  status: CheckStatus;
  value: string;
}

export interface Result {
  brand: Brand;
  drink: Drink;
  checks: Check[];
  passed: number;
}
