import type { Brand, Drink } from "./types";

// 화면을 만들기 위한 가상 자료. 백엔드의 GET /catalog를 붙이면 지운다
export const SAMPLE_DATE = "2026-12-26";

export const BRANDS: Brand[] = [
  { id: "a", name: "A 브랜드", aiMentions: 6 },
  { id: "b", name: "B 브랜드", aiMentions: 5 },
  { id: "c", name: "C 브랜드", aiMentions: 4 },
  { id: "d", name: "D 브랜드", aiMentions: 3 },
  { id: "e", name: "E 브랜드", aiMentions: 2 },
];

const drink = (d: Omit<Drink, "mayContain" | "checkedAt"> & Partial<Drink>): Drink => ({
  mayContain: [],
  checkedAt: "2026-12-22",
  ...d,
});

export const DRINKS: Drink[] = [
  drink({ id: "a1", brandId: "a", name: "아이스 연유 라떼", sizeMl: 591, temp: "ice", sugarG: 32, caffeineMg: 150, allergens: ["우유"], signature: true }),
  drink({ id: "a2", brandId: "a", name: "따뜻한 카페라떼", sizeMl: 355, temp: "hot", sugarG: 13, caffeineMg: 150, allergens: ["우유"] }),
  drink({ id: "a3", brandId: "a", name: "아이스 자몽 티", sizeMl: 473, temp: "ice", sugarG: 28, caffeineMg: 30, allergens: [] }),
  drink({ id: "b1", brandId: "b", name: "아이스 바닐라 콜드브루", sizeMl: 473, temp: "ice", sugarG: 30, caffeineMg: 150, allergens: [], signature: true }),
  drink({ id: "b2", brandId: "b", name: "디카페인 아메리카노", sizeMl: 355, temp: "hot", sugarG: 0, caffeineMg: 10, allergens: [] }),
  drink({ id: "b3", brandId: "b", name: "말차 라떼", sizeMl: 355, temp: "hot", sugarG: 26, caffeineMg: 70, allergens: ["우유"] }),
  drink({ id: "c1", brandId: "c", name: "아이스 아메리카노", sizeMl: 591, temp: "ice", sugarG: 0, caffeineMg: 200, allergens: [], signature: true }),
  drink({ id: "c2", brandId: "c", name: "유자차", sizeMl: 355, temp: "hot", sugarG: 34, caffeineMg: 0, allergens: [] }),
  drink({ id: "c3", brandId: "c", name: "캐모마일 티", sizeMl: 414, temp: "hot", sugarG: 0, caffeineMg: 0, allergens: [] }),
  drink({ id: "d1", brandId: "d", name: "흑당 밀크티", sizeMl: 473, temp: "ice", sugarG: 45, caffeineMg: 80, allergens: ["우유", "대두"], signature: true }),
  drink({ id: "d2", brandId: "d", name: "오트 디카페인 라떼", sizeMl: 355, temp: "hot", sugarG: 9, caffeineMg: 12, allergens: ["밀"], mayContain: ["우유"] }),
  drink({ id: "e1", brandId: "e", name: "레몬 콤부차", sizeMl: 355, temp: "ice", sugarG: 6, caffeineMg: 15, allergens: null, signature: true }),
  drink({ id: "e2", brandId: "e", name: "보리차", sizeMl: 355, temp: "hot", sugarG: 0, caffeineMg: 0, allergens: [], checkedAt: "2026-12-05" }),
];
