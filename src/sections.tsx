import { useState, type ReactNode } from 'react'
import { ArrowRight, ChevronDown, Mail, MessageCircle, ShieldCheck, Users } from 'lucide-react'
import { SITE, TEAM } from './config'
import { ContactForm, WaitlistForm } from './forms'
import { track } from './analytics'
import { useRouter } from './router'
import { Avatar, Button, Logo, cx } from './ui'

/* ───────── 자주 묻는 질문 ───────── */
export const FAQ_TEAM: [string, ReactNode][] = [
  ['정말 월 구독이 아닌가요?', '네. AI 분석 보고서, 고객 인터뷰, 전문가 자문을 필요할 때 하나씩 골라 결제해요. 결제한 서비스만 쓰고, 매달 빠져나가는 돈은 없어요.'],
  ['환불은 어떻게 되나요?', '고객 인터뷰는 참여자가 확정되기 전, 전문가 자문은 시간이 확정되기 전에 취소하면 전액 돌려 드릴 예정이에요. 인터뷰나 자문이 이미 진행된 뒤에는 환불이 어려워요. 자세한 기준은 출시 때 이용약관에 함께 안내해요.'],
  ['AI 시장 분석은 얼마나 정확한가요?', 'AI 분석은 출발점이에요. 그래서 숫자마다 통계에서 가져온 값(자료), AI가 추정한 값(AI 추정), 내가 넣은 값(내 가정)을 나눠 보여 주고, 출처와 계산식을 함께 적어요. 틀렸다고 생각하는 가정은 직접 바꿔 다시 계산할 수 있어요.'],
  ['인터뷰 참여자는 어떻게 모으나요?', '마이크로에 가입한 인터뷰 참여자 중에서 지역, 구매 경험, 자주 이용하는 곳 같은 조건이 맞는 분께 공고를 보내요. 참여자가 사전 질문에 답하고 가능한 시간을 고르면, 창업팀이 답을 보고 인터뷰할 분을 골라요.'],
  ['참여자 개인정보는 어떻게 보호되나요?', '창업팀에는 이름 대신 참여자 번호와 나이대, 사는 동네, 사전 답변만 보여요. 받아쓰기는 참여자가 동의한 경우에만 켜지고, 대답은 그 프로젝트의 검증에만 쓰여요.'],
  ['인터뷰 몇 명이면 충분한가요?', '인터뷰는 시장 전체의 구매율을 재는 도구가 아니라, 가설이 맞는지 틀린지 신호를 찾는 도구예요. 보통 가설 하나에 3~6명의 대답이면 다음에 무엇을 확인할지 정하기에 충분하고, 마이크로는 몇 명의 대답을 시장 전체 숫자로 넓혀 읽지 않도록 따로 보여 줘요.'],
  ['대학이나 창업지원기관도 쓸 수 있나요?', '네. 기관은 4주 파일럿(최대 12팀) 또는 8주 운영 계약(최대 20팀)으로 여러 팀의 진행 상황, 예산, 정산을 한곳에서 관리할 수 있어요. 아래 문의하기로 연락 주세요.'],
  ['지금 바로 쓸 수 있나요?', '지금은 출시 준비 중이고, 이 사이트의 화면은 시연용 예시예요. 사전 신청을 남겨 주시면 서비스가 열릴 때 가장 먼저 알려 드릴게요.'],
]

export function Faq({ items, id = 'faq', title = '자주 묻는 질문' }: { items: [string, ReactNode][]; id?: string; title?: string }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id={id} className="max-w-[860px] mx-auto px-5 py-20 scroll-mt-16">
      <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight mb-8">{title}</h2>
      <div className="border-t border-line">
        {items.map(([q, a], i) => (
          <div key={q} className="border-b border-line">
            <button type="button" aria-expanded={open === i} onClick={() => { setOpen(open === i ? null : i); if (open !== i) track('faq_open', { q }) }}
              className="w-full flex items-center justify-between gap-4 py-5 text-left">
              <span className="text-[16px] sm:text-[17px] font-bold">{q}</span>
              <ChevronDown size={20} className={cx('shrink-0 text-ink-3 transition-transform', open === i && 'rotate-180')} />
            </button>
            {open === i && <p className="pb-6 -mt-1 text-[15px] text-ink-2 leading-relaxed rise">{a}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}

/* ───────── 팀 소개 (config.ts의 TEAM을 채우면 나타나요) ───────── */
export function TeamSection() {
  if (!TEAM.story && TEAM.members.length === 0) return null
  return (
    <section id="team" className="bg-canvas scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 py-20 grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
        <div>
          <p className="text-[14px] font-bold text-brand-700">{TEAM.name}</p>
          <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight mt-2">왜 마이크로를<br />만드나요</h2>
          {TEAM.story && <p className="mt-5 text-[16px] text-ink-2 leading-relaxed whitespace-pre-line">{TEAM.story}</p>}
        </div>
        {TEAM.members.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-3 self-start">
            {TEAM.members.map((m) => (
              <div key={m.name} className="rounded-2xl bg-white border border-line p-5 flex gap-4">
                <Avatar label={m.name.slice(0, 1)} tone="solid" size={44} />
                <div><p className="font-bold">{m.name}</p><p className="text-[13px] text-brand-700 font-semibold">{m.role}</p>{m.line && <p className="text-[13px] text-ink-3 mt-1">{m.line}</p>}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/* ───────── 사전 신청 ───────── */
export function WaitlistSection() {
  return (
    <section id="waitlist" className="bg-brand-600 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 py-20 grid lg:grid-cols-[1fr_520px] gap-10 items-center">
        <div className="text-white">
          <p className="text-[14px] font-bold text-brand-100">사전 신청</p>
          <h2 className="text-[30px] sm:text-[40px] font-extrabold tracking-tight leading-tight mt-2">출시되면<br />가장 먼저 알려 드릴게요</h2>
          <p className="mt-5 text-[16px] text-brand-50 leading-relaxed max-w-[440px]">지금 준비하는 아이템을 한 줄 남겨 주시면, 서비스가 열릴 때 그 아이템에 맞는 검증 방법과 함께 안내해 드려요.</p>
          <ul className="mt-6 space-y-2 text-[15px]">
            {['신청은 30초면 끝나요', '알림 말고 다른 연락은 하지 않아요', '원하면 언제든 정보를 지워 드려요'].map((t) => <li key={t} className="flex gap-2"><ShieldCheck size={18} className="text-brand-200 shrink-0 mt-0.5" />{t}</li>)}
          </ul>
        </div>
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-pop"><WaitlistForm /></div>
      </div>
    </section>
  )
}

/* ───────── 문의 ───────── */
export function ContactSection() {
  return (
    <section id="contact" className="max-w-[1200px] mx-auto px-5 py-20 scroll-mt-16 grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
      <div>
        <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight">문의하기</h2>
        <p className="mt-4 text-[15px] text-ink-2 leading-relaxed">기관 도입, 제휴, 서비스에 대해 궁금한 점을 남겨 주세요.</p>
        <div className="mt-6 space-y-2">
          {SITE.contactEmail && <a href={`mailto:${SITE.contactEmail}`} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3 hover:border-brand-300"><Mail size={18} className="text-brand-600" /><span className="font-semibold">{SITE.contactEmail}</span></a>}
          {SITE.kakaoUrl && <a href={SITE.kakaoUrl} target="_blank" rel="noreferrer" onClick={() => track('kakao_click')} className="flex items-center gap-3 rounded-xl px-4 py-3 bg-[#FEE500] text-[#191919] font-semibold"><MessageCircle size={18} />카카오톡 채널로 문의하기</a>}
        </div>
      </div>
      <div className="rounded-2xl border border-line p-6 sm:p-8 bg-white shadow-card"><ContactForm /></div>
    </section>
  )
}

/* ───────── 인터뷰 참여자 모집 띠 ───────── */
export function ParticipantBand() {
  const { go } = useRouter()
  return (
    <section className="max-w-[1200px] mx-auto px-5 pb-4">
      <button type="button" onClick={() => { track('cta_click', { at: 'participant_band' }); go('participants') }}
        className="w-full text-left rounded-2xl bg-brand-50 border border-brand-100 hover:border-brand-300 p-6 sm:p-8 flex flex-wrap items-center gap-5 transition-colors">
        <span className="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center shrink-0"><Users size={24} /></span>
        <span className="flex-1 min-w-[220px]">
          <span className="block text-[19px] font-extrabold">창업팀의 고객이 되어 주세요</span>
          <span className="block text-[14px] text-ink-2 mt-1">내 생활 이야기를 들려주고 보상을 받는 인터뷰 참여자도 모집하고 있어요.</span>
        </span>
        <span className="flex items-center gap-1.5 font-bold text-brand-700">인터뷰 참여 알아보기 <ArrowRight size={17} /></span>
      </button>
    </section>
  )
}

/* ───────── 푸터 ───────── */
export function SiteFooter() {
  const { route, go } = useRouter()
  return (
    <footer className="border-t border-line bg-white">
      <div className="max-w-[1200px] mx-auto px-5 py-10 flex flex-wrap items-center justify-between gap-4 text-[13px] text-ink-3 pb-28 md:pb-10">
        <Logo onClick={() => go('landing')} />
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <button type="button" className="hover:text-ink" onClick={() => go('terms')}>이용약관</button>
          <button type="button" className="hover:text-ink font-bold text-ink-2" onClick={() => go('privacy')}>개인정보처리방침</button>
          <button type="button" className="hover:text-ink" onClick={() => go('participants', route === 'participants' ? 'join' : undefined)}>인터뷰 참여하기</button>
          <button type="button" className="hover:text-ink" onClick={() => go('landing', 'contact')}>문의하기</button>
          {SITE.contactEmail && <span>{SITE.contactEmail}</span>}
        </div>
        <p className="w-full text-ink-4">© {TEAM.name} · 화면 속 프로젝트·인물·숫자·지도는 시연용 예시입니다.</p>
      </div>
    </footer>
  )
}

/* ───────── 모바일 하단 고정 버튼 ───────── */
export function MobileCTA({ label = '출시 알림 받기', target = 'waitlist' }: { label?: string; target?: string }) {
  const { route, go } = useRouter()
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-line px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]">
      <Button full size="lg" onClick={() => { track('cta_click', { at: 'mobile_sticky' }); go(route, target) }}>{label}</Button>
    </div>
  )
}

export function LandingExtras() {
  return (
    <>
      <ParticipantBand />
      <Faq items={FAQ_TEAM} />
      <TeamSection />
      <WaitlistSection />
      <ContactSection />
      <SiteFooter />
      <MobileCTA />
    </>
  )
}
