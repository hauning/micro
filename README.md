# 마이크로 — 창업 고객검증 플랫폼 프론트엔드

시장 분석 → 고객 인터뷰 → 검증 결과 → 전문가 자문을 한 프로젝트에서 잇는 웹 서비스의 프론트 화면입니다.
화면설계서 v1.0(16화면)을 밝은 블루 톤으로 구현하고, 아래 화면을 추가했습니다.

- 추가: 새 프로젝트 만들기(3단계), 프로젝트가 없을 때, 알림(드롭다운·모바일 전체 화면), 결제 완료, 기관 예산·정산 / 프로젝트 템플릿 / 계약 탭, 전체 모바일 대응
- 합침: CV-05 'AI 분석 진행 중'은 보고서 화면의 진행 상태(`#report-generating`)로 합침
- 뺌: 랜딩 첫 화면 아래 가격 줄

## 실행

```bash
npm install
npm run dev            # 개발 서버
npm run build          # 배포용 빌드 (dist/)
npm run build:single   # 한 파일 HTML 빌드 (dist-single/index.html)
```

기술: React 19 + TypeScript + Vite + Tailwind CSS 3 + lucide-react 아이콘

## 구조

```
src/
  router.tsx        해시 라우터 (#landing, #market …)
  ui.tsx            버튼·카드·배지·입력·모달·토스트 등 공통 컴포넌트, 로고
  visuals.tsx       참여자 지도, 가설 줄다리기, 저울, 가격 축, 점 격자
  shells.tsx        역할별 상단 막대(공개·창업팀·참여자·기관), 알림, 시연용 화면 목록
  data.ts           시연용 예시 데이터 「미나리 한 끼」 + 시장 규모 계산식
  screens/
    public.tsx      CV-01 서비스 소개, CV-02 로그인·회원가입
    team1.tsx       CV-03 프로젝트 목록(+빈 상태, 새 프로젝트), CV-04 시장 가설, CV-05·06 보고서, CV-07 모집·예약
    team2.tsx       CV-08 인터뷰(창업팀), CV-10 정리 확인, CV-11 검증 결과, CV-12 자문, CV-13 결제(+완료), 알림
    participant.tsx CV-15 참여 신청, CV-16 내 인터뷰·보상, CV-09 인터뷰(참여자)
    org.tsx         CV-14 참여 팀 + 예산·정산 / 템플릿 / 계약
```

## 화면 주소

| 주소 | 화면 |
|---|---|
| `#landing` `#signup` `#login` | 서비스 소개, 가입, 로그인 |
| `#projects` `#projects-empty` `#new-project` | 프로젝트 목록, 빈 상태, 새 프로젝트 |
| `#market` `#report-generating` `#report` `#recruit` | 시장 가설, AI 분석 중, 보고서, 모집·예약 |
| `#interview` `#review` `#results` `#expert` | 인터뷰, 정리 확인, 검증 결과, 전문가 자문 |
| `#checkout` `#paid` `#notifications` | 결제, 결제 완료, 알림 |
| `#p-apply` `#p-home` `#p-call` | 참여자: 신청, 내 인터뷰, 인터뷰 중 |
| `#org-teams` `#org-budget` `#org-templates` `#org-contract` | 기관 담당자 4탭 |

## 실제 서비스로 옮길 때

- 데이터: `src/data.ts`의 예시 값을 API 응답으로 바꾸면 됩니다. 시장 규모 계산은 `calc()` 한 곳에 있습니다.
- 화상 인터뷰·받아쓰기·결제·로그인은 화면(UI)만 있고 실제 연동은 없습니다. (WebRTC/화상 SDK, STT, PG사, 인증 서버 연동 필요)
- 왼쪽 아래 '화면 목록' 버튼은 시연용입니다. `App.tsx`에서 `<DemoNav />`를 지우면 사라집니다.
- '예시' 배지와 바닥글 문구는 시연용 표시입니다.
