import type { Account } from "../profile/types";

// 로그인하지 않고 둘러볼 때 쓰는 체험 프로필
export const GUEST: Account = {
  nickname: "체험 사용자",
  guest: true,
  profile: {
    birthYear: 2000,
    weightKg: null,
    healthConsent: true,
    health: { diabetes: "no_answer", conditions: [], pregnancy: "no_answer", allergies: ["우유"] },
    sugarGoalG: 50,
    caffeineGoalMg: 200,
    temp: "hot",
    maxSizeMl: 355,
  },
};
