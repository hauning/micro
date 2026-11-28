import type { ReactNode } from 'react'
import { CalendarCheck, Check, EyeOff, Gift, MessageSquareText, ShieldCheck, UserCheck } from 'lucide-react'
import { useRouter } from '../router'
import { PublicNav } from '../shells'
import { Faq, MobileCTA, SiteFooter } from '../sections'
import { WaitlistForm } from '../forms'
import { SITE, TEAM } from '../config'
import { Badge, Button } from '../ui'
import { track } from '../analytics'

/* ───────── 인터뷰 참여자 모집 ───────── */
const P_FAQ: [string, ReactNode][] = [
  ['누가 참여할 수 있나요?', '창업팀이 찾는 고객 조건(사는 동네, 나이대, 최근 구매 경험 등)에 맞으면 누구나 참여할 수 있어요. 특별한 지식은 필요 없고, 평소 생활 이야기를 들려주면 돼요.'],
  ['보상은 얼마인가요?', '보상은 인터뷰마다 공고에 미리 적혀 있어요. 인터뷰가 끝나고 창업팀이 정리를 마치면 지급돼요.'],
  ['시간은 얼마나 걸리나요?', '보통 20~30분이에요. 질문은 미리 받아 볼 수 있고, 가능한 시간을 내가 골라요.'],
  ['얼굴을 꼭 보여야 하나요?', '아니요. 화상 인터뷰는 카메라를 끄고 목소리로만 참여할 수 있어요.'],
  ['불편한 질문이 나오면요?', '언제든 건너뛰기를 요청할 수 있고, 이유를 말하지 않아도 돼요.'],
]

export function Participants() {
  const { go } = useRouter()
  return (
    <div className="bg-white">
      <PublicNav />
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="max-w-[1200px] mx-auto px-5 pt-12 pb-16 lg:pt-20 grid lg:grid-cols-[1fr_480px] gap-10 items-center">
          <div>
            <Badge tone="brand" className="mb-5">인터뷰 참여자 모집</Badge>
            <h1 className="text-[34px] sm:text-[46px] font-extrabold leading-[1.12] tracking-[-0.03em]">내 생활 이야기로<br />창업팀을 도와주세요</h1>
            <p className="mt-6 text-[16px] sm:text-[17px] text-ink-2 leading-relaxed max-w-[500px]">새 도시락, 새 동네 서비스, 새 생활용품을 준비하는 창업팀이 진짜 고객의 이야기를 기다리고 있어요. 20~30분 이야기하고 보상을 받으세요.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              <Button size="lg" onClick={() => { track('cta_click', { at: 'participants_hero' }); go('participants', 'join') }}>참여자로 사전 신청하기</Button>
              <Button size="lg" variant="secondary" onClick={() => go('p-apply')}>참여 화면 미리 보기</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[[<EyeOff size={22} />, '이름은 공개 안 돼요', '창업팀엔 참여자 번호로만'], [<CalendarCheck size={22} />, '시간은 내가 골라요', '가능한 칸만 체크'], [<MessageSquareText size={22} />, '질문을 미리 받아요', '준비 없이 편하게'], [<Gift size={22} />, '끝나면 보상 지급', '금액은 공고에 미리 표시']].map(([i, t, s]) => (
              <div key={t as string} className="rounded-2xl bg-white border border-line shadow-card p-5">
                <span className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center">{i}</span>
                <p className="font-bold mt-3">{t}</p><p className="text-[13px] text-ink-3">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-5 py-16">
        <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight mb-8">이렇게 진행돼요</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[['조건 확인', '공고를 보고 사는 동네, 구매 경험 같은 조건이 맞는지 확인해요.'], ['사전 질문 답하기', '질문 3개에 답하고 가능한 시간을 골라요.'], ['인터뷰', '화상 또는 대면으로 20~30분 이야기해요. 카메라는 꺼도 돼요.'], ['보상 받기', '인터뷰가 정리되면 보상이 지급돼요.']].map(([t, d], i) => (
            <li key={t} className="rounded-2xl border border-line p-5">
              <span className="text-brand-600 font-extrabold text-[20px]">{i + 1}</span>
              <p className="font-bold mt-1 text-[17px]">{t}</p><p className="text-[14px] text-ink-3 mt-1.5">{d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-2xl bg-canvas p-5 sm:p-6 grid sm:grid-cols-3 gap-4">
          {[[<ShieldCheck size={18} />, '받아쓰기는 내가 동의한 경우에만 켜져요'], [<UserCheck size={18} />, '대답은 그 창업팀의 검증에만 쓰여요'], [<Check size={18} />, '원하면 언제든 내 정보를 지울 수 있어요']].map(([i, t]) => (
            <p key={t as string} className="flex gap-2 text-[14px] font-semibold"><span className="text-brand-600 mt-0.5">{i}</span>{t}</p>
          ))}
        </div>
      </section>

      <Faq items={P_FAQ} id="p-faq" title="참여자가 자주 묻는 질문" />

      <section id="join" className="bg-brand-600 scroll-mt-16">
        <div className="max-w-[1200px] mx-auto px-5 py-20 grid lg:grid-cols-[1fr_520px] gap-10 items-center">
          <div className="text-white">
            <p className="text-[14px] font-bold text-brand-100">참여자 사전 신청</p>
            <h2 className="text-[30px] sm:text-[40px] font-extrabold tracking-tight leading-tight mt-2">조건이 맞는 인터뷰가<br />열리면 알려 드릴게요</h2>
            <p className="mt-5 text-[16px] text-brand-50 max-w-[420px]">사는 동네와 나이대를 남겨 주시면 나에게 맞는 공고만 골라서 보내 드려요.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-pop"><WaitlistForm fixedRole="participant" /></div>
        </div>
      </section>
      <SiteFooter />
      <MobileCTA label="참여자로 사전 신청하기" target="join" />
    </div>
  )
}

/* ───────── 문서 페이지 공통 ───────── */
function DocPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-white min-h-screen">
      <PublicNav />
      <article className="max-w-[760px] mx-auto px-5 py-12 sm:py-16">
        <h1 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight">{title}</h1>
        <p className="text-[14px] text-ink-3 mt-2">시행일 {SITE.policyDate} · {TEAM.name}</p>
        <div className="mt-10 space-y-9 text-[15px] leading-[1.8] text-ink-2 [&_h2]:text-[18px] [&_h2]:font-bold [&_h2]:text-ink [&_h2]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_b]:text-ink">{children}</div>
      </article>
      <SiteFooter />
    </div>
  )
}
const contact = () => (SITE.contactEmail ? <b>{SITE.contactEmail}</b> : <>사이트 하단 <b>문의하기</b></>)

/* ───────── 개인정보처리방침 ───────── */
export function Privacy() {
  return (
    <DocPage title="개인정보처리방침">
      <p>{TEAM.name}(이하 ‘팀’)은 마이크로 사이트(이하 ‘사이트’)를 운영하면서 이용자의 개인정보를 「개인정보 보호법」에 따라 보호하고, 관련 고충을 빠르게 처리하기 위해 다음과 같이 개인정보처리방침을 둡니다.</p>
      <section>
        <h2>1. 수집하는 개인정보 항목과 수집 방법</h2>
        <ul>
          <li><b>사전 신청</b>: 이메일(필수), 이용자 유형, 창업 단계, 아이템 한 줄 소개, 사는 동네, 나이대, 기관 이름(선택)</li>
          <li><b>문의하기</b>: 이메일(필수), 문의 내용(필수), 이름 또는 소속(선택)</li>
          <li><b>자동 수집</b>: 방문 기록, 기기·브라우저 정보, 쿠키 (방문자 분석 도구를 쓰는 경우)</li>
        </ul>
        <p className="mt-2">사이트의 신청·문의 양식에 이용자가 직접 입력하는 방법으로 수집해요.</p>
      </section>
      <section>
        <h2>2. 이용 목적</h2>
        <ul>
          <li>서비스 출시 소식과 사전 신청자 안내 발송</li>
          <li>문의에 대한 답변</li>
          <li>사이트 이용 통계 분석과 서비스 개선 (개인을 알아볼 수 없는 형태로)</li>
        </ul>
      </section>
      <section>
        <h2>3. 보유·이용 기간</h2>
        <p>개인정보는 수집 목적을 이루면 바로 파기해요. 사전 신청 정보는 <b>출시 안내를 마친 날 또는 신청일로부터 1년</b> 중 먼저 오는 날까지, 문의 정보는 <b>답변을 마친 날로부터 1년</b>까지 보관한 뒤 파기해요. 이용자가 삭제를 요청하면 즉시 파기해요.</p>
      </section>
      <section>
        <h2>4. 제3자 제공</h2>
        <p>팀은 이용자의 개인정보를 제3자에게 제공하지 않아요. 다만 법령에 따라 요구되는 경우는 예외로 해요.</p>
      </section>
      <section>
        <h2>5. 처리 위탁과 국외 이전</h2>
        <p>팀은 원활한 운영을 위해 아래 서비스를 이용해요. 각 서비스의 서버는 국외에 있을 수 있어요.</p>
        <ul>
          <li><b>Google LLC</b> — Google 스프레드시트·Apps Script(신청·문의 정보 저장), Google Analytics(방문 통계)</li>
          <li><b>GitHub, Inc.</b> — 사이트 호스팅(GitHub Pages)</li>
        </ul>
      </section>
      <section>
        <h2>6. 파기 절차와 방법</h2>
        <p>보유 기간이 지나거나 목적을 이룬 정보는 스프레드시트에서 해당 행을 지우는 방식으로 복구할 수 없게 파기해요.</p>
      </section>
      <section>
        <h2>7. 이용자의 권리</h2>
        <p>이용자는 언제든 자신의 개인정보를 열람, 정정, 삭제하거나 처리 정지를 요청할 수 있어요. {contact()}로 요청하면 지체 없이 처리해요.</p>
      </section>
      <section>
        <h2>8. 쿠키와 방문자 분석</h2>
        <p>사이트는 방문 통계를 위해 Google Analytics 쿠키를 쓸 수 있어요. 브라우저 설정에서 쿠키 저장을 거부할 수 있고, 거부해도 사이트 이용에는 지장이 없어요.</p>
      </section>
      <section>
        <h2>9. 만 14세 미만 아동</h2>
        <p>사이트는 만 14세 미만 아동의 개인정보를 받지 않아요.</p>
      </section>
      <section>
        <h2>10. 개인정보 보호책임자</h2>
        <p>{TEAM.name} 개인정보 보호 담당 · 연락처 {contact()}</p>
        <p className="mt-2">개인정보 침해에 대한 상담은 개인정보침해신고센터(국번 없이 118), 개인정보분쟁조정위원회(1833-6972)에도 할 수 있어요.</p>
      </section>
      <section>
        <h2>11. 방침의 변경</h2>
        <p>이 방침이 바뀌면 시행 7일 전에 사이트에 알려요.</p>
      </section>
    </DocPage>
  )
}

/* ───────── 이용약관 ───────── */
export function Terms() {
  return (
    <DocPage title="이용약관">
      <section>
        <h2>제1조 (목적)</h2>
        <p>이 약관은 {TEAM.name}(이하 ‘팀’)이 운영하는 마이크로 사이트(이하 ‘사이트’)의 이용 조건과 절차, 팀과 이용자의 권리·의무를 정하는 것을 목적으로 해요.</p>
      </section>
      <section>
        <h2>제2조 (사이트의 현재 상태)</h2>
        <p>사이트는 현재 <b>출시 준비 중</b>이에요. 사이트에 보이는 프로젝트, 인물, 숫자, 지도, 결제 화면은 서비스를 설명하기 위한 <b>시연용 예시</b>이고, 실제 결제나 인터뷰는 이루어지지 않아요.</p>
      </section>
      <section>
        <h2>제3조 (사전 신청과 문의)</h2>
        <ul>
          <li>이용자는 사이트에서 출시 알림을 위한 사전 신청과 문의를 할 수 있어요.</li>
          <li>사전 신청은 서비스 이용 계약이 아니며, 이용자에게 어떤 비용도 생기지 않아요.</li>
          <li>이용자는 정확한 정보를 입력해야 하고, 다른 사람의 정보를 입력해서는 안 돼요.</li>
        </ul>
      </section>
      <section>
        <h2>제4조 (서비스 내용과 가격 안내)</h2>
        <p>사이트에 적힌 서비스 구성과 가격(예: AI 시장·고객 분석 보고서 19,900원, 고객 인터뷰 1회 24,900원)은 출시 계획을 안내하는 것이며, 출시 때 바뀔 수 있어요. 정식 서비스의 결제, 환불, 인터뷰 참여 조건은 출시 때 별도 약관으로 안내해요.</p>
      </section>
      <section>
        <h2>제5조 (금지 행위)</h2>
        <ul>
          <li>자동화된 방법으로 신청·문의를 대량으로 보내는 행위</li>
          <li>사이트의 운영을 방해하거나 다른 이용자에게 피해를 주는 행위</li>
        </ul>
      </section>
      <section>
        <h2>제6조 (책임의 한계)</h2>
        <p>사이트의 시연용 예시 숫자와 분석은 실제 시장 정보가 아니므로, 이용자는 이를 근거로 사업 판단을 해서는 안 돼요.</p>
      </section>
      <section>
        <h2>제7조 (개인정보 보호)</h2>
        <p>팀은 개인정보처리방침에 따라 이용자의 개인정보를 보호해요.</p>
      </section>
      <section>
        <h2>제8조 (문의)</h2>
        <p>약관에 대한 문의는 {contact()}로 보내 주세요.</p>
      </section>
    </DocPage>
  )
}
