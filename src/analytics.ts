import { SITE } from './config'

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: Gtag }
}

/** config.ts에 gaId가 있으면 Google Analytics를 불러와요. */
export function initAnalytics() {
  if (!SITE.gaId || typeof window === 'undefined' || window.gtag) return
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(SITE.gaId)}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer!.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', SITE.gaId, { send_page_view: false })
  trackPage()
  window.addEventListener('hashchange', trackPage)
}

/** 화면(#landing, #signup …)이 바뀔 때마다 페이지 조회로 기록 */
function trackPage() {
  const name = window.location.hash.replace('#', '') || 'landing'
  window.gtag?.('event', 'page_view', { page_title: name, page_location: window.location.href, page_path: '/' + name })
}

/** 버튼 클릭·신청 같은 행동 기록. 예: track('waitlist_submit', { role: 'team' }) */
export function track(event: string, params: Record<string, string | number> = {}) {
  window.gtag?.('event', event, params)
}
