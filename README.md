# 마이크로 — 창업 고객검증 플랫폼 프론트엔드

시장 분석 → 고객 인터뷰 → 검증 결과 → 전문가 자문을 한 프로젝트에서 잇는 웹 서비스의 프론트 화면입니다.
화면설계서 v1.0(16화면)을 밝은 블루 톤으로 구현하고, 아래 화면을 추가했습니다.

- 추가(3차): 인터뷰 질문지(`#questions` — AI 추천 질문, 질문 점검, 가설 추가, 참여자에게 보이는 모습), 새 프로젝트 분야별 시작 예시 4가지, 보고서 내려받기·링크 복사, 계정 메뉴(계정 설정·로그아웃), 참여자 보상 내역·받는 방법
- 추가(2차): 사전 신청 폼, 문의 폼, 자주 묻는 질문, 팀 소개(설정 시 표시), 인터뷰 참여자 모집 페이지(`#participants`), 개인정보처리방침(`#privacy`)·이용약관(`#terms`), 링크 공유 미리보기·파비콘, Google Analytics, 모바일 하단 고정 버튼
- 추가: 새 프로젝트 만들기(3단계), 프로젝트가 없을 때, 알림(드롭다운·모바일 전체 화면), 결제 완료, 기관 예산·정산 / 프로젝트 템플릿 / 계약 탭, 전체 모바일 대응
- 합침: CV-05 'AI 분석 진행 중'은 보고서 화면의 진행 상태(`#report-generating`)로 합침
- 뺌: 랜딩 첫 화면 아래 가격 줄

## 설정 파일 하나로 켜는 기능 — `src/config.ts`

| 값 | 넣으면 켜지는 것 |
|---|---|
| `sheetEndpoint` | 사전 신청·문의가 구글 스프레드시트에 쌓여요 (아래 연결 방법) |
| `gaId` | Google Analytics 방문자 분석 (예: `G-ABC123XYZ`) |
| `contactEmail` | 푸터·문의·개인정보처리방침에 연락처가 표시돼요 |
| `kakaoUrl` | 문의하기에 카카오톡 채널 버튼이 나타나요 |
| `TEAM.story`, `TEAM.members` | 랜딩에 '팀 소개' 섹션이 나타나요 (비어 있으면 숨김) |

### 구글 스프레드시트 연결하기
1. 새 구글 스프레드시트를 만들고 **확장 프로그램 → Apps Script**를 열어요.
2. 기본 코드를 지우고 `docs/apps-script.gs` 내용을 붙여넣은 뒤 저장해요.
3. **배포 → 새 배포 → 유형 선택(톱니) → 웹 앱**, 실행 사용자: **나**, 액세스 권한: **모든 사용자** → 배포 → 권한 허용.
4. 나온 웹 앱 URL을 `src/config.ts`의 `sheetEndpoint`에 붙여넣고 커밋해요.

### Google Analytics 연결하기
1. analytics.google.com에서 속성을 만들고 **웹 데이터 스트림**에 사이트 주소를 넣어요.
2. 나온 측정 ID(`G-…`)를 `src/config.ts`의 `gaId`에 넣고 커밋해요.
3. 화면 이동(page_view)과 함께 `cta_click`, `waitlist_submit`, `contact_submit`, `faq_open` 이벤트가 기록돼요.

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
  account.tsx       오른쪽 위 계정 메뉴 (계정 설정·결제 내역·로그아웃)
  report-export.ts  보고서를 한 파일 HTML로 내려받기 (열어서 인쇄하면 PDF)
  screens/
    public.tsx      CV-01 서비스 소개, CV-02 로그인·회원가입
    team1.tsx       CV-03 프로젝트 목록(+빈 상태, 새 프로젝트·분야별 예시), CV-04 시장 가설, CV-05·06 보고서, CV-07 모집·예약
    questions.tsx   인터뷰 질문지 (AI 추천 질문·질문 점검·가설 추가)
    team2.tsx       CV-08 인터뷰(창업팀), CV-10 정리 확인, CV-11 검증 결과, CV-12 자문, CV-13 결제(+완료), 알림
    participant.tsx CV-15 참여 신청, CV-16 내 인터뷰·보상, CV-09 인터뷰(참여자)
    org.tsx         CV-14 참여 팀 + 예산·정산 / 템플릿 / 계약
```

## 화면 주소

| 주소 | 화면 |
|---|---|
| `#landing` `#signup` `#login` | 서비스 소개, 가입, 로그인 |
| `#projects` `#projects-empty` `#new-project` | 프로젝트 목록, 빈 상태, 새 프로젝트 |
| `#market` `#report-generating` `#report` `#questions` `#recruit` | 시장 가설, AI 분석 중, 보고서, 인터뷰 질문지, 모집·예약 |
| `#interview` `#review` `#results` `#expert` | 인터뷰, 정리 확인, 검증 결과, 전문가 자문 |
| `#checkout` `#paid` `#notifications` | 결제, 결제 완료, 알림 |
| `#p-apply` `#p-home` `#p-call` | 참여자: 신청, 내 인터뷰, 인터뷰 중 |
| `#org-teams` `#org-budget` `#org-templates` `#org-contract` | 기관 담당자 4탭 |

## 실제 서비스로 옮길 때

- 데이터: `src/data.ts`의 예시 값을 API 응답으로 바꾸면 됩니다. 시장 규모 계산은 `calc()` 한 곳에 있습니다.
- 화상 인터뷰·받아쓰기·결제·로그인은 화면(UI)만 있고 실제 연동은 없습니다. (WebRTC/화상 SDK, STT, PG사, 인증 서버 연동 필요)
- 왼쪽 아래 '화면 목록' 버튼은 시연용입니다. `App.tsx`에서 `<DemoNav />`를 지우면 사라집니다.
- '예시' 배지와 바닥글 문구는 시연용 표시입니다.
