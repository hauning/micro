import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Bell, CalendarCheck, CreditCard, FileText, LayoutGrid, MessageSquareText, UserPlus, X } from 'lucide-react'
import { useRouter, type Route } from './router'
import { Badge, Button, ExampleBadge, Logo, cx } from './ui'
import { AccountMenu } from './account'
import { NOTIFS, PROJECT } from './data'

/* ───────── 공개 상단 막대 ───────── */
export function PublicNav() {
  const { route, go } = useRouter()
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-line">
      <div className="max-w-[1200px] mx-auto h-16 px-5 flex items-center gap-6">
        <Logo onClick={() => go('landing')} />
        <nav className="hidden md:flex gap-1 text-[14px] text-ink-2">
          {[['검증 흐름', 'flow'], ['가격', 'pricing'], ['기관 도입', 'org'], ['자주 묻는 질문', 'faq']].map(([l, a]) => (
            <button key={a} type="button" onClick={() => go('landing', a)} className="h-9 px-3 rounded-lg hover:bg-canvas">{l}</button>
          ))}
          <button type="button" onClick={() => go('participants', route === 'participants' ? 'join' : undefined)} className="h-9 px-3 rounded-lg hover:bg-canvas">인터뷰 참여하기</button>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="sm" className="max-sm:hidden" onClick={() => go('signup')}>데모 둘러보기</Button>
          <Button size="sm" onClick={() => go('landing', 'waitlist')}>출시 알림 받기</Button>
        </div>
      </div>
    </header>
  )
}

/* ───────── 알림 ───────── */
const notifIcon: Record<string, ReactNode> = {
  interview: <CalendarCheck size={16} />, candidate: <UserPlus size={16} />, review: <MessageSquareText size={16} />, pay: <CreditCard size={16} />, report: <FileText size={16} />,
}
const notifRoute: Record<string, Route> = { interview: 'interview', candidate: 'recruit', review: 'review', pay: 'checkout', report: 'report' }

export function NotifList({ onPick, compact = false }: { onPick?: () => void; compact?: boolean }) {
  const { go } = useRouter()
  const [read, setRead] = useState<number[]>([])
  return (
    <div>
      <div className="flex items-center justify-between px-4 py-3 border-b border-line">
        <p className="font-bold text-[15px]">알림</p>
        <button type="button" className="text-[13px] text-brand-700 font-semibold" onClick={() => setRead(NOTIFS.map((n) => n.id))}>모두 읽음</button>
      </div>
      <ul className={cx(compact && 'max-h-[420px] overflow-y-auto')}>
        {NOTIFS.map((n) => {
          const unread = n.unread && !read.includes(n.id)
          return (
            <li key={n.id}>
              <button type="button" onClick={() => { setRead((r) => [...r, n.id]); onPick?.(); go(notifRoute[n.kind]) }}
                className={cx('w-full text-left flex gap-3 px-4 py-3.5 hover:bg-canvas border-b border-line last:border-0', unread && 'bg-brand-50/60')}>
                <span className={cx('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', unread ? 'bg-brand-600 text-white' : 'bg-[#EEF2F7] text-ink-3')}>{notifIcon[n.kind]}</span>
                <span className="flex-1">
                  <span className="block text-[14px] font-semibold leading-snug">{n.title}</span>
                  <span className="block text-[13px] text-ink-3 mt-0.5">{n.body}</span>
                  <span className="block text-[12px] text-ink-4 mt-1">{n.time}</span>
                </span>
                {unread && <span className="w-2 h-2 rounded-full bg-brand-600 mt-2 shrink-0" />}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function NotifBell({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false)
  const { go } = useRouter()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const on = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', on)
    return () => document.removeEventListener('mousedown', on)
  }, [])
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-label="알림" onClick={() => (window.innerWidth < 640 ? go('notifications') : setOpen((o) => !o))}
        className={cx('relative w-10 h-10 rounded-xl flex items-center justify-center', dark ? 'hover:bg-white/10 text-white' : 'hover:bg-canvas text-ink-2')}>
        <Bell size={19} />
        <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-coral-500 ring-2 ring-white" />
      </button>
      {open && (
        <div className="absolute right-0 top-12 w-[380px] bg-white rounded-2xl shadow-pop border border-line overflow-hidden z-50 rise">
          <NotifList compact onPick={() => setOpen(false)} />
        </div>
      )}
    </div>
  )
}

/* ───────── 창업팀 ───────── */
export type TeamTab = 'market' | 'report' | 'questions' | 'recruit' | 'results' | 'expert' | null
const TEAM_TABS: { k: Exclude<TeamTab, null>; label: string; extra?: string }[] = [
  { k: 'market', label: '시장 가설' },
  { k: 'report', label: 'AI 보고서' },
  { k: 'questions', label: '질문지' },
  { k: 'recruit', label: '고객 인터뷰', extra: '4/6' },
  { k: 'results', label: '검증 결과' },
  { k: 'expert', label: '전문가 자문' },
]

export function TeamShell({ tab, children, home = false, wide = false }: { tab: TeamTab; children: ReactNode; home?: boolean; wide?: boolean }) {
  const { go } = useRouter()
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 bg-white border-b border-line">
        <div className={cx('mx-auto px-4 sm:px-6 h-16 flex items-center gap-3 sm:gap-5', wide ? 'max-w-[1400px]' : 'max-w-[1240px]')}>
          <Logo onClick={() => go('projects')} />
          {home ? (
            <nav className="hidden sm:flex gap-1 text-[14px]">
              <button type="button" onClick={() => go('projects')} className="h-9 px-3 rounded-lg font-semibold text-ink bg-canvas">프로젝트</button>
              <button type="button" onClick={() => go('checkout')} className="h-9 px-3 rounded-lg text-ink-3 hover:bg-canvas">결제 내역</button>
            </nav>
          ) : (
            <>
              <span className="hidden sm:block w-px h-6 bg-line" />
              <button type="button" onClick={() => go('projects')} className="hidden sm:flex items-center gap-2 text-[14px] font-bold hover:text-brand-700">{PROJECT.name} <ExampleBadge /></button>
              <nav className="hidden lg:flex h-16 ml-2">
                {TEAM_TABS.map((t) => (
                  <button key={t.k} type="button" onClick={() => go(t.k)}
                    className={cx('relative px-3.5 text-[14px] font-semibold flex items-center gap-1.5 transition-colors', tab === t.k ? 'text-brand-700' : 'text-ink-3 hover:text-ink')}>
                    {t.label}{t.extra && <span className="text-[11px] px-1.5 py-0.5 rounded bg-brand-50 text-brand-700">{t.extra}</span>}
                    {tab === t.k && <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t bg-brand-600" />}
                  </button>
                ))}
              </nav>
            </>
          )}
          <div className="ml-auto flex items-center gap-1">
            {!home && <button type="button" onClick={() => go('checkout')} className="hidden md:block h-9 px-3 text-[14px] text-ink-3 hover:text-ink rounded-lg">결제 내역</button>}
            <NotifBell />
            <AccountMenu who="team" />
          </div>
        </div>
        {!home && (
          <nav className="lg:hidden flex gap-1 overflow-x-auto no-scrollbar px-3 border-t border-line">
            {TEAM_TABS.map((t) => (
              <button key={t.k} type="button" onClick={() => go(t.k)}
                className={cx('relative shrink-0 h-11 px-3 text-[14px] font-semibold', tab === t.k ? 'text-brand-700' : 'text-ink-3')}>
                {t.label}{t.extra && <span className="ml-1 text-[11px] text-brand-700">{t.extra}</span>}
                {tab === t.k && <span className="absolute inset-x-2 bottom-0 h-[3px] rounded-t bg-brand-600" />}
              </button>
            ))}
          </nav>
        )}
      </header>
      <main className={cx('mx-auto px-4 sm:px-6 py-6 sm:py-8', wide ? 'max-w-[1400px]' : 'max-w-[1240px]')}>{children}</main>
    </div>
  )
}

/* ───────── 인터뷰 참여자 ───────── */
export function ParticipantShell({ tab, children }: { tab: 'apply' | 'home' | 'reward'; children: ReactNode }) {
  const { go } = useRouter()
  const tabs: { k: typeof tab; label: string; r: Route; anchor?: string }[] = [
    { k: 'apply', label: '참여할 인터뷰', r: 'p-apply' },
    { k: 'home', label: '내 인터뷰', r: 'p-home' },
    { k: 'reward', label: '보상', r: 'p-home', anchor: 'reward' },
  ]
  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <header className="sticky top-0 z-40 bg-white border-b border-line">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center gap-5">
          <Logo onClick={() => go('p-home')} />
          <nav className="hidden md:flex gap-1">
            {tabs.map((t) => (
              <button key={t.k} type="button" onClick={() => go(t.r, t.anchor)} className={cx('h-9 px-3 rounded-lg text-[14px] font-semibold', tab === t.k ? 'bg-brand-50 text-brand-700' : 'text-ink-3 hover:bg-canvas')}>{t.label}</button>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Badge tone="brand">예시 계정</Badge>
            <span className="hidden sm:block text-[14px] text-ink-2">김예린</span>
            <AccountMenu who="participant" />
          </div>
        </div>
      </header>
      <main className="max-w-[1160px] mx-auto px-4 sm:px-6 py-6 sm:py-8">{children}</main>
      {/* 모바일 하단 탭 */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-line grid grid-cols-3 pb-[env(safe-area-inset-bottom)]">
        {tabs.map((t) => (
          <button key={t.k} type="button" onClick={() => go(t.r, t.anchor)} className={cx('h-14 text-[13px] font-semibold', tab === t.k ? 'text-brand-700' : 'text-ink-3')}>{t.label}</button>
        ))}
      </nav>
    </div>
  )
}

/* ───────── 기관 담당자 ───────── */
export type OrgTab = 'org-teams' | 'org-budget' | 'org-templates' | 'org-contract'
export function OrgShell({ tab, children }: { tab: OrgTab; children: ReactNode }) {
  const { go } = useRouter()
  const tabs: { k: OrgTab; label: string }[] = [
    { k: 'org-teams', label: '참여 팀' }, { k: 'org-budget', label: '예산·정산' }, { k: 'org-templates', label: '프로젝트 템플릿' }, { k: 'org-contract', label: '계약' },
  ]
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 bg-white border-b border-line">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
          <Logo onClick={() => go('org-teams')} />
          <span className="hidden sm:block w-px h-6 bg-line" />
          <span className="hidden sm:flex items-center gap-2 text-[14px] font-bold">OO대학교 창업지원단 <Badge tone="brand">예시 기관</Badge></span>
          <nav className="hidden lg:flex h-16 ml-2">
            {tabs.map((t) => (
              <button key={t.k} type="button" onClick={() => go(t.k)} className={cx('relative px-3.5 text-[14px] font-semibold', tab === t.k ? 'text-brand-700' : 'text-ink-3 hover:text-ink')}>
                {t.label}{tab === t.k && <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t bg-brand-600" />}
              </button>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden sm:block text-[14px] text-ink-2">기관 담당자</span>
            <AccountMenu who="org" />
          </div>
        </div>
        <nav className="lg:hidden flex overflow-x-auto no-scrollbar px-3 border-t border-line">
          {tabs.map((t) => (
            <button key={t.k} type="button" onClick={() => go(t.k)} className={cx('relative shrink-0 h-11 px-3 text-[14px] font-semibold', tab === t.k ? 'text-brand-700' : 'text-ink-3')}>
              {t.label}{tab === t.k && <span className="absolute inset-x-2 bottom-0 h-[3px] rounded-t bg-brand-600" />}
            </button>
          ))}
        </nav>
      </header>
      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-6 sm:py-8">{children}</main>
    </div>
  )
}

/* ───────── 시연용 화면 목록 (발표할 때 화면 이동) ───────── */
const DEMO_GROUPS: { title: string; items: [Route, string][] }[] = [
  { title: '공개', items: [['landing', '서비스 소개'], ['participants', '인터뷰 참여자 모집'], ['signup', '회원가입'], ['login', '로그인'], ['privacy', '개인정보처리방침'], ['terms', '이용약관']] },
  { title: '창업팀', items: [['projects', '프로젝트 목록'], ['projects-empty', '프로젝트 없음'], ['new-project', '새 프로젝트 만들기'], ['market', '시장 가설'], ['report-generating', 'AI 분석 중'], ['report', 'AI 보고서'], ['questions', '인터뷰 질문지'], ['recruit', '참여자 모집·예약'], ['interview', '인터뷰 (창업팀)'], ['review', '인터뷰 정리 확인'], ['results', '검증 결과'], ['expert', '전문가 자문'], ['checkout', '서비스 결제'], ['paid', '결제 완료'], ['notifications', '알림']] },
  { title: '인터뷰 참여자', items: [['p-apply', '참여 신청'], ['p-home', '내 인터뷰·보상'], ['p-call', '인터뷰 (참여자)']] },
  { title: '기관 담당자', items: [['org-teams', '참여 팀'], ['org-budget', '예산·정산'], ['org-templates', '프로젝트 템플릿'], ['org-contract', '계약']] },
]
export function DemoNav() {
  const { route, go } = useRouter()
  const [open, setOpen] = useState(false)
  const hasBottomBar = route === 'p-apply' || route === 'p-home' || route === 'landing' || route === 'participants'
  const hasActionBar = route === 'review'
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="시연 화면 목록"
        className={cx('fixed left-4 z-50 h-11 pl-3 pr-4 rounded-full bg-ink text-white text-[13px] font-semibold shadow-pop flex items-center gap-2 hover:bg-ink-2', hasActionBar ? 'bottom-32 sm:bottom-24' : hasBottomBar ? 'bottom-20 md:bottom-4' : 'bottom-4')}>
        <LayoutGrid size={16} /> 화면 목록
      </button>
      {open && (
        <div className="fixed inset-0 z-[70] bg-ink/40" onClick={() => setOpen(false)}>
          <aside className="absolute left-0 top-0 bottom-0 w-[300px] max-w-[86vw] bg-white shadow-pop overflow-y-auto rise" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 h-16 border-b border-line sticky top-0 bg-white">
              <p className="font-bold">시연 화면 목록</p>
              <button type="button" aria-label="닫기" onClick={() => setOpen(false)} className="w-9 h-9 rounded-lg hover:bg-canvas flex items-center justify-center"><X size={18} /></button>
            </div>
            {DEMO_GROUPS.map((g) => (
              <div key={g.title} className="px-3 py-3 border-b border-line last:border-0">
                <p className="px-2 text-[12px] font-semibold text-ink-4 mb-1">{g.title}</p>
                {g.items.map(([r, l]) => (
                  <button key={r} type="button" onClick={() => { setOpen(false); go(r) }}
                    className={cx('w-full text-left h-10 px-3 rounded-lg text-[14px]', route === r ? 'bg-brand-50 text-brand-700 font-semibold' : 'hover:bg-canvas text-ink-2')}>{l}</button>
                ))}
              </div>
            ))}
          </aside>
        </div>
      )}
    </>
  )
}
