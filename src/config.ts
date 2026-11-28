// ─────────────────────────────────────────────────────────────
//  사이트 설정 — 이 파일 하나만 고치면 아래 기능이 켜져요.
//  값이 비어 있으면 그 기능은 사이트에 나타나지 않거나 꺼진 상태로 있어요.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  /** 사이트 주소 (링크 공유 미리보기에 쓰여요) */
  url: 'https://hauning.github.io/micro/',

  /**
   * 사전 신청·문의를 받을 구글 스프레드시트 주소 (Apps Script 웹 앱 URL)
   * 예: 'https://script.google.com/macros/s/XXXXXXXX/exec'
   * README의 "구글 스프레드시트 연결하기"를 따라 만든 주소를 붙여넣으세요.
   */
  sheetEndpoint: 'https://script.google.com/macros/s/AKfycbzqyYylI-qHrdEM0BwjtlN8f663tSrJhA0QrQ008a7AUmby8Pej5IM7n9CiZw0bPFmZXQ/exec',

  /**
   * Google Analytics 측정 ID (예: 'G-ABC123XYZ')
   * 비워 두면 방문자 분석이 꺼져 있어요.
   */
  gaId: '',

  /** 문의 이메일 (푸터·문의·개인정보처리방침에 쓰여요) */
  contactEmail: '',

  /** 카카오톡 채널 주소 (예: 'https://pf.kakao.com/_xxxxx'). 비워 두면 버튼이 숨겨져요. */
  kakaoUrl: '',

  /** 개인정보처리방침·이용약관 시행일 */
  policyDate: '2026년 11월 28일',
}

/**
 * 팀 소개 — story와 members를 채우면 랜딩페이지에 '팀 소개' 섹션이 나타나요.
 * 채우기 전에는 섹션이 보이지 않아요.
 */
export const TEAM: {
  name: string
  story: string
  members: { name: string; role: string; line: string }[]
} = {
  name: '팀 마이크로',
  story: '', // 예: '창업동아리에서 지역 특산물로 창업을 준비하며 … 그래서 마이크로를 만들고 있어요.'
  members: [
    // { name: '홍길동', role: '대표 · 서비스 기획', line: '경영학과 4학년, 창업동아리 운영' },
  ],
}
