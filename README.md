# 아까 마신 거까지 (프론트엔드)

아까 마신 음료까지 세어서 다음 카페 음료를 골라 주는 서비스의 화면입니다.
React, TypeScript, Tailwind CSS, Vite를 씁니다. AI 추천 데이터 출처: [GenRank.com](https://www.genrank.com)

## 실행

Node.js 20.19 이상 또는 22.12 이상이 필요합니다.

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:5173 을 엽니다. `npm run typecheck`는 타입 검사, `npm run build`는 배포용 파일을 `dist`에 만드는 명령입니다.

## 폴더

```
src/
├─ api/          서버 통신 (지금은 브라우저에 저장하는 임시 구현)
├─ components/   여러 화면이 함께 쓰는 틀과 부품
├─ features/
│  ├─ auth/      로그인, 회원가입
│  ├─ profile/   건강 정보, 목표, 설정, 탈퇴
│  ├─ recommend/ 추천 화면과 계산 규칙
│  └─ site/      홈, 소개, 추천 기준, Q&A, 문의, 약관
└─ lib/          서비스 이름, 메뉴 같은 공통 값
```

## 아직 임시인 것

- 로그인과 저장: `src/api/account.ts`. 백엔드를 연결할 때 이 파일의 함수 안쪽을 바꿉니다.
- 음료 자료: `src/features/recommend/sampleCatalog.ts`. 모두 가상의 브랜드와 수치입니다.
- 문의 접수: 보내는 기능이 없습니다. 메일 주소는 `src/lib/site.ts`에 넣습니다.
- 이용약관과 개인정보 처리방침: 초안입니다. 공개하기 전에 검토가 필요합니다.
