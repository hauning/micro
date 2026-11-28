// 시연용 예시 데이터 — 가상 프로젝트 「미나리 한 끼」(정왕동 대학가 1인 가구 도시락)

export const PRICES = {
  report: 19900,
  interview1: 24900,
  interview3: 74700,
  expert30: 99000,
  expert60: 199000,
  orgPilot: 990000,
  orgRun: 1650000,
}

export const PROJECT = {
  name: '미나리 한 끼',
  team: '미나리 한 끼 팀',
  oneLiner: '정왕동 대학가 1인 가구를 위한 미나리 도시락',
  started: '11/16',
  today: '11/28(토)',
}

/** 시장 규모 = 대상 가구 수 × 연 구매 횟수 × 한 끼 가격 */
export const MARKET = {
  tamHouseholds: 610000, // 경기도 20~39세 1인 가구
  samHouseholds: 34000, // 시흥시
  somHouseholds: 9000, // 정왕동 대학가 반경 2km
  price: 11000,
  perMonth: 2,
  share: 4,
}

export const calc = (households: number, perMonth: number, price: number, sharePct = 100) =>
  households * (sharePct / 100) * perMonth * 12 * price

/** 금액을 '1,610억' '9,504만' 처럼 읽기 좋게 */
export function krw(n: number): { v: string; u: string } {
  if (n >= 1e8) {
    const e = n / 1e8
    return { v: e >= 100 ? Math.round(e).toLocaleString('ko-KR') : e.toFixed(1).replace(/\.0$/, ''), u: '억' }
  }
  if (n >= 1e4) return { v: Math.round(n / 1e4).toLocaleString('ko-KR'), u: '만' }
  return { v: n.toLocaleString('ko-KR'), u: '' }
}

export type Hyp = { id: number; short: string; text: string; source: string; q: string; pro: number; con: number; lean: string; leanNote: string }
export const HYPS: Hyp[] = [
  { id: 1, short: '가격', text: '한 끼 11,000원이면 산다', source: '한 끼 가격 가정에서', q: '지난주 평일 저녁에 한 끼로 쓴 돈은 얼마였나요?', pro: 2, con: 2, lean: '팽팽해요', leanNote: '9,900원과 나눠서 다시 봐야 해요' },
  { id: 2, short: '빈도', text: '한 달에 두 번 이상 다시 산다', source: '구매 횟수 가정에서', q: '같은 도시락을 다시 산 적이 있다면, 그 이유는 무엇이었나요?', pro: 3, con: 1, lean: '지지 쪽', leanNote: '월 2회 가정은 유지해요' },
  { id: 3, short: '이유', text: "편의점 도시락 대신 고르는 이유는 '미나리 향'이다", source: '제품 용도 정의에서', q: '마지막으로 도시락을 고를 때 무엇을 보고 골랐나요?', pro: 1, con: 3, lean: '반대 쪽', leanNote: '이유는 향보다 채소 양이에요' },
]

export type Person = { id: string; age: string; job: string; town: string; date: string; mode: string; status: 'paid' | 'due' | 'booked' | 'recruiting'; x: number; y: number }
export const PEOPLE: Person[] = [
  { id: 'A', age: '23세', job: '대학생 자취', town: '정왕동', date: '11/19(목)', mode: '대면', status: 'paid', x: 44, y: 32 },
  { id: 'B', age: '27세', job: '직장인', town: '배곧동', date: '11/20(금)', mode: '화상', status: 'paid', x: 84, y: 84 },
  { id: 'C', age: '25세', job: '대학원생', town: '정왕동', date: '11/21(토)', mode: '화상', status: 'paid', x: 30, y: 62 },
  { id: 'D', age: '31세', job: '교대 근무', town: '정왕동', date: '11/24(화)', mode: '화상', status: 'due', x: 70, y: 26 },
  { id: 'E', age: '22세', job: '대학생 기숙사', town: '정왕동', date: '오늘 14:00', mode: '화상', status: 'booked', x: 60, y: 58 },
  { id: 'F', age: '', job: '후보 3명 중', town: '', date: '12/1(화) 희망', mode: '', status: 'recruiting', x: 22, y: 40 },
]

export const QUOTES = [
  { who: 'A', meta: '23세 대학생 자취 · 정왕동', h: 1, side: 'con' as const, text: '만 원 넘어가면 학식 두 번 먹는 게 나아요. 그래도 채소 많으면 한 번은 사 볼 것 같아요.', when: '11/19' },
  { who: 'B', meta: '27세 직장인 · 배곧동', h: 1, side: 'con' as const, text: '퇴근길 편의점 도시락이 6~7천 원이라 그 이상은 손이 잘 안 가요.', when: '11/20' },
  { who: 'C', meta: '25세 대학원생 · 정왕동', h: 1, side: 'pro' as const, text: '샐러드 사 먹으면 어차피 만 원 넘어요.', when: '11/21' },
  { who: 'D', meta: '31세 교대 근무 · 정왕동', h: 1, side: 'pro' as const, text: '배달비 붙으면 오히려 비싸잖아요. 그냥 픽업하죠.', when: '11/24' },
  { who: 'C', meta: '25세 대학원생 · 정왕동', h: 3, side: 'pro' as const, text: '미나리 향 좋아해요. 삼겹살집 가면 꼭 따로 시켜요.', when: '11/21' },
  { who: 'A', meta: '23세 대학생 자취 · 정왕동', h: 3, side: 'con' as const, text: '향은 잘 모르겠고, 채소가 많아서 좋은 거예요.', when: '11/19' },
  { who: 'B', meta: '27세 직장인 · 배곧동', h: 3, side: 'con' as const, text: '미나리라서가 아니라 그냥 든든한 한 끼라서요.', when: '11/20' },
  { who: 'D', meta: '31세 교대 근무 · 정왕동', h: 3, side: 'con' as const, text: '향이 세면 오히려 손이 덜 갈 것 같아요.', when: '11/24' },
]

export const NOTIFS = [
  { id: 1, kind: 'interview', title: '참여자 E 인터뷰가 오늘 14:00에 있어요', body: '질문 4개가 준비됐어요. 10분 전부터 들어갈 수 있어요.', time: '9분 전', unread: true },
  { id: 2, kind: 'candidate', title: 'F 자리에 새 후보 3명이 지원했어요', body: '조건 4개를 모두 충족한 후보는 1명이에요.', time: '1시간 전', unread: true },
  { id: 3, kind: 'review', title: '참여자 D 인터뷰 정리를 기다리고 있어요', body: '확인 대기 근거 1개가 남았어요.', time: '어제', unread: false },
  { id: 4, kind: 'pay', title: '고객 인터뷰 3회 결제가 완료됐어요', body: '74,700원 · 신용카드', time: '11/23', unread: false },
  { id: 5, kind: 'report', title: 'AI 시장·고객 분석 보고서가 완성됐어요', body: '출처 3개 · 계산 4개 · 인터뷰 질문 4개', time: '11/17', unread: false },
]

export const TEAMS = [
  { name: '캠퍼스 중고 자전거', stage: 3, stageLabel: '고객 인터뷰', done: 4, booked: 1, report: '받음', expert: '신청 전', last: '오늘' },
  { name: '캠퍼스 세탁 픽업', stage: 4, stageLabel: '검증 결과', done: 6, booked: 0, report: '받음', expert: '단기 1회', last: '어제' },
  { name: '반려식물 병원', stage: 4, stageLabel: '검증 결과', done: 5, booked: 1, report: '받음', expert: '신청 전', last: '11/26' },
  { name: '중고 전공책 교환', stage: 4, stageLabel: '검증 결과', done: 6, booked: 0, report: '받음', expert: '신청 전', last: '11/27' },
  { name: '1인 가구 밀키트', stage: 3, stageLabel: '고객 인터뷰', done: 3, booked: 2, report: '받음', expert: '신청 전', last: '오늘' },
  { name: '시흥 갯벌 체험', stage: 5, stageLabel: '전문가 자문', done: 6, booked: 0, report: '받음', expert: '심층 1회', last: '11/25' },
  { name: '대학가 구독 도시락', stage: 1, stageLabel: '시장 가설', done: 0, booked: 0, report: '아직', expert: '신청 전', last: '11/12', stalled: true },
  { name: '비건 베이커리', stage: 3, stageLabel: '고객 인터뷰', done: 1, booked: 2, report: '받음', expert: '신청 전', last: '11/27' },
  { name: '자취방 수리 매칭', stage: 2, stageLabel: 'AI 보고서', done: 0, booked: 1, report: '받음', expert: '신청 전', last: '11/24' },
]

export const STAGES = ['시장 가설', 'AI 보고서', '고객 인터뷰', '검증 결과', '전문가 자문']
