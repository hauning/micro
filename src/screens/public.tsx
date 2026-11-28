import { useState } from 'react'
import { ArrowRight, Check, Eye, EyeOff } from 'lucide-react'
import { useRouter } from '../router'
import { PublicNav } from '../shells'
import { AreaMap, MapLegend, Scale } from '../visuals'
import { Avatar, Badge, Button, Check2, EvidenceBar, ExampleBadge, Field, Logo, LogoMark, Segmented, SourceTag, cx, inputCls, won } from '../ui'
import { PRICES } from '../data'

/* ───────── CV-01 서비스 소개 ───────── */
export function Landing() {
  const { go } = useRouter()
  return (
    <div className="bg-white">
      <PublicNav />

      {/* 첫 화면 */}
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="max-w-[1200px] mx-auto px-5 pt-12 pb-16 lg:pt-20 lg:pb-24 grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14 items-center">
          <div>
            <Badge tone="brand" className="mb-5">고객 검증을 미세하게</Badge>
            <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-extrabold leading-[1.12] tracking-[-0.03em] text-balance">
              1,610억 원짜리 시장보다<br />고객 네 명의 대답이<br />먼저입니다
            </h1>
            <p className="mt-6 text-[16px] sm:text-[17px] leading-relaxed text-ink-2 max-w-[520px]">
              AI가 시장 규모를 출처와 계산식까지 보여 주며 계산하고, 조건에 맞는 동네 고객을 모아 인터뷰를 잡아 드려요.
              분석 결과와 고객의 대답은 한 프로젝트에 쌓여 다음 실험으로 이어집니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              <Button size="lg" onClick={() => go('signup')}>프로젝트 만들기 <ArrowRight size={17} /></Button>
              <Button size="lg" variant="secondary" onClick={() => go('landing', 'pricing')}>가격 보기</Button>
            </div>
            <p className="mt-4 text-[13px] text-ink-3">월 구독 없이, 필요한 서비스만 그때그때 결제해요.</p>
          </div>

          {/* 참여자 지도 + 가설 카드 + 인터뷰 기록 카드 */}
          <div className="relative">
            <div className="flex items-center justify-between mb-2.5 px-1">
              <p className="text-[13px] font-semibold text-ink-2">정왕동 인터뷰 참여자 6명 <ExampleBadge /></p>
              <MapLegend />
            </div>
            <AreaMap className="aspect-[4/3.3] border border-brand-100" highlight="B" />
            <div className="absolute right-[-6px] sm:right-[-14px] top-12 w-[230px] sm:w-[250px] bg-white rounded-2xl shadow-pop border border-line p-4 rise">
              <p className="text-[12px] text-ink-3">미나리 한 끼 · 가설 1</p>
              <p className="text-[15px] font-bold mt-0.5 mb-3">한 끼 11,000원이면 산다</p>
              <EvidenceBar pro={2} con={2} />
              <div className="flex justify-between text-[12px] mt-2"><span className="text-brand-700 font-semibold">지지 2</span><span className="text-coral-600 font-semibold">반대 2</span><span className="text-ink-3">남은 인터뷰 2</span></div>
            </div>
            <div className="absolute left-[-6px] sm:left-[-18px] bottom-[-26px] w-[290px] sm:w-[330px] bg-white rounded-2xl shadow-pop border border-line p-4 rise" style={{ animationDelay: '.15s' }}>
              <div className="flex items-center gap-2 text-[12px]">
                <Avatar label="B" tone="coral" size={24} /><span className="text-ink-2 font-semibold">참여자 B · 27세 직장인 · 배곧동</span>
                <Badge tone="coral" className="ml-auto">반대 · 가설 3</Badge>
              </div>
              <p className="text-[15px] font-bold mt-3 leading-snug">“미나리라서가 아니라 그냥 든든한 한 끼라서요.”</p>
              <p className="text-[12px] text-ink-3 mt-2"><span className="px-1.5 py-0.5 rounded bg-[#EEF2F7] mr-1">11/20(금) 인터뷰</span> 가설 3에 반대 근거로 기록됨</p>
            </div>
          </div>
        </div>
      </section>

      {/* 검증 4단계 */}
      <section id="flow" className="max-w-[1200px] mx-auto px-5 py-20 scroll-mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <h2 className="text-[30px] sm:text-[36px] font-extrabold leading-tight tracking-tight">한 프로젝트 안에서<br />한 바퀴 돌아요</h2>
          <p className="text-[15px] text-ink-3 max-w-[380px]">시장 분석, 고객 모집, 인터뷰, 결과 기록이 따로 놀지 않도록 같은 가설에 묶어 둡니다.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StepCard n={1} title="가설과 시장 정의" desc="누가, 어디서, 어떤 용도로 사는지 문장으로 정하고 가격과 구매 빈도를 가정해요.">
            <p className="text-[13px] leading-[2] text-ink-2"><Fill>정왕동 대학가</Fill>에 사는 <Fill>1인 가구</Fill>가 <Fill>혼자 먹는 끼니</Fill>로 사 먹는 미나리 도시락</p>
            <div className="flex gap-1.5 mt-2"><Badge tone="amber">내 가정 · 11,000원</Badge><Badge tone="amber">월 2회</Badge></div>
          </StepCard>
          <StepCard n={2} title="AI 시장·고객 분석" desc="TAM·SAM·SOM을 출처, 조사 기간, 계산식, 내가 넣은 가정과 나눠서 보여 줘요.">
            {[['TAM', '1,610억', 100], ['SAM', '89.8억', 46], ['SOM', '9,504만', 14]].map(([k, v, w]) => (
              <div key={k as string} className="flex items-center gap-2 text-[12px] mb-2">
                <span className="w-9 font-semibold text-ink-3">{k}</span>
                <span className="flex-1 h-2 rounded-full bg-[#EEF2F7]"><span className="block h-2 rounded-full bg-brand-500" style={{ width: w + '%' }} /></span>
                <span className="w-14 text-right font-bold num">{v}</span>
              </div>
            ))}
            <div className="flex gap-1.5 mt-2"><SourceTag kind="data" /><SourceTag kind="ai" /><SourceTag kind="mine" /></div>
          </StepCard>
          <StepCard n={3} title="고객 모집과 인터뷰" desc="지역, 구매 경험, 이용 장소 조건으로 참여자를 모으고 예약·보상까지 관리해요.">
            {[['D', '31세 교대 근무', '완료', 'brand'], ['E', '22세 대학생 기숙사', '예약', 'gray'], ['F', '후보 3명 중 선택', '모집 중', 'amber']].map(([a, t, s, tone]) => (
              <div key={a} className="flex items-center gap-2 mb-2 text-[12px]">
                <Avatar label={a} tone={a === 'D' ? 'solid' : 'gray'} size={22} /><span className="flex-1 text-ink-2 truncate">{t}</span>
                <Badge tone={tone as 'brand'}>{s}</Badge>
              </div>
            ))}
          </StepCard>
          <StepCard n={4} title="검증 결과와 다음 실험" desc="가설별로 지지·반대 근거를 나눠 기록하고, 다음에 확인할 실험을 정해요.">
            {[['가설 1 · 가격', 2, 2], ['가설 2 · 빈도', 3, 1], ['가설 3 · 이유', 1, 3]].map(([l, p, c]) => (
              <div key={l as string} className="mb-2.5">
                <div className="flex justify-between text-[12px] mb-1"><span className="text-ink-2">{l}</span><span className="font-semibold num">{p}:{c}</span></div>
                <EvidenceBar pro={p as number} con={c as number} total={4} thin />
              </div>
            ))}
          </StepCard>
        </div>
        <div className="mt-4 rounded-2xl bg-brand-50 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[15px]"><b>원가나 제조 공정에서 막히면</b> <span className="text-ink-2">현업 전문가에게 직접 검토받으세요</span></p>
          <p className="text-[15px] font-bold text-brand-800 num">30분 99,000원 · 60분 199,000원</p>
        </div>
      </section>

      {/* 가설 저울 */}
      <section className="bg-canvas">
        <div className="max-w-[1200px] mx-auto px-5 py-20 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-center">
          <div>
            <ExampleBadge />
            <h2 className="mt-3 text-[30px] sm:text-[36px] font-extrabold leading-tight tracking-tight">가설은 고객의<br />대답으로 기울어요</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-2 max-w-[400px]">인터뷰에서 나온 말은 가설마다 지지와 반대로 나뉘어 쌓입니다. 네 명의 대답은 시장 전체의 구매율이 아니라, 다음에 무엇을 확인할지 알려 주는 신호예요.</p>
          </div>
          <div>
            <p className="text-[13px] text-ink-3">미나리 한 끼 · 가설 3</p>
            <p className="text-[19px] font-bold mb-2">편의점 도시락 대신 고르는 이유는 ‘미나리 향’이다</p>
            <Scale pro={1} con={3} />
            <div className="grid sm:grid-cols-2 gap-3 -mt-2">
              <div className="rounded-2xl bg-brand-50 border border-brand-100 p-4 self-start">
                <p className="flex items-baseline gap-2 text-brand-700 font-bold"><span className="text-[32px] leading-none">1</span>지지</p>
                <Quote who="C" meta="25세 대학원생 · 정왕동" text="미나리 향 좋아해요. 삼겹살집 가면 꼭 따로 시켜요." />
              </div>
              <div className="rounded-2xl bg-coral-50 border border-coral-100 p-4 sm:mt-8">
                <p className="flex items-baseline gap-2 text-coral-600 font-bold"><span className="text-[32px] leading-none">3</span>반대</p>
                <Quote who="A" meta="23세 대학생 자취 · 정왕동" text="향은 잘 모르겠고, 채소가 많아서 좋은 거예요." con />
                <Quote who="B" meta="27세 직장인 · 배곧동" text="미나리라서가 아니라 그냥 든든한 한 끼라서요." con />
                <Quote who="D" meta="31세 교대 근무 · 정왕동" text="향이 세면 오히려 손이 덜 갈 것 같아요." con />
              </div>
            </div>
            <div className="mt-4 rounded-2xl bg-brand-600 text-white p-5 flex gap-4">
              <span className="text-[13px] font-bold text-brand-100 shrink-0 pt-0.5">다음 실험</span>
              <p className="text-[15px] leading-relaxed">고른 이유는 향보다 채소 양이었어요. ‘채소 두 배’ 문구로 사전 예약을 받아 보고, 인터뷰 3회로 다시 확인합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 가격 */}
      <section id="pricing" className="max-w-[1200px] mx-auto px-5 py-20 scroll-mt-16">
        <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-tight mb-2">필요한 것만 골라서 결제해요</h2>
        <p className="text-[15px] text-ink-3 mb-10">월 구독이 아니에요. 결제한 서비스는 프로젝트 기록에 남아요.</p>
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-5">
          <div className="rounded-2xl border border-line p-6 sm:p-8">
            {[
              ['AI 시장·고객 분석 보고서', '출처·계산식·가정을 나눠 보여 주는 보고서, 인터뷰 질문과 검증 가설 포함', PRICES.report],
              ['고객 인터뷰 1회', '조건에 맞는 잠재고객 1명, 예약과 결과 기록', PRICES.interview1],
              ['고객 인터뷰 3회', '같은 조건으로 세 명', PRICES.interview3],
              ['현업자 단기 자문 30분', '원가, 제조 공정, 운영 방식 중 한 가지 문제', PRICES.expert30],
              ['현업자 심층 자문 60분', '시제품 제작 단계의 문제를 실무 관점으로 깊게', PRICES.expert60],
            ].map(([t, d, p]) => (
              <div key={t as string} className="flex items-center justify-between gap-4 py-4 border-b border-line last:border-0">
                <div><p className="text-[16px] font-bold">{t}</p><p className="text-[13px] text-ink-3 mt-0.5">{d}</p></div>
                <p className="text-[22px] font-extrabold num whitespace-nowrap">{won(p as number)}<span className="text-[14px] font-semibold">원</span></p>
              </div>
            ))}
            <Button className="mt-6" onClick={() => go('signup')}>창업팀으로 시작하기</Button>
          </div>
          <div id="org" className="rounded-2xl bg-brand-600 text-white p-6 sm:p-8 scroll-mt-20">
            <p className="text-[20px] font-bold">대학·창업지원기관</p>
            <p className="text-[14px] text-brand-100 mt-1.5">여러 창업팀의 이용 권한, 예산, 진행 상황, 정산을 한곳에서 관리해요.</p>
            {[['4주 파일럿', '최대 12팀', PRICES.orgPilot], ['8주 운영 계약', '최대 20팀', PRICES.orgRun]].map(([t, s, p]) => (
              <div key={t as string} className="mt-4 rounded-xl bg-white/10 border border-white/20 p-4 flex items-center justify-between">
                <div><p className="font-bold">{t}</p><p className="text-[13px] text-brand-100">{s}</p></div>
                <p className="text-[24px] font-extrabold num">{won(p as number)}<span className="text-[14px]">원</span></p>
              </div>
            ))}
            <ul className="mt-5 space-y-2 text-[14px]">
              {['프로젝트 템플릿과 팀별 진행 관리', '팀별 예산 한도와 정산 내역', '고객 인터뷰는 완료한 건수만큼 따로 정산'].map((t) => (
                <li key={t} className="flex gap-2"><Check size={17} className="text-brand-200 shrink-0 mt-0.5" />{t}</li>
              ))}
            </ul>
            <Button variant="white" className="mt-6" onClick={() => go('signup')}>기관 담당자로 시작하기</Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="max-w-[1200px] mx-auto px-5 py-10 flex flex-wrap items-center justify-between gap-4 text-[13px] text-ink-3">
          <Logo />
          <div className="flex flex-wrap gap-5"><span>이용약관</span><span>개인정보처리방침</span><span>문의 hello@micro.example</span></div>
          <p className="w-full text-ink-4">화면 속 프로젝트·인물·숫자·지도는 시연용 예시입니다.</p>
        </div>
      </footer>
    </div>
  )
}

const Fill = ({ children }: { children: React.ReactNode }) => <span className="px-1.5 py-0.5 rounded-md bg-brand-50 text-brand-800 font-semibold">{children}</span>

function StepCard({ n, title, desc, children }: { n: number; title: string; desc: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="rounded-2xl border border-line bg-white shadow-card p-4 h-[176px] overflow-hidden">{children}</div>
      <p className="mt-4 text-[17px] font-bold"><span className="text-brand-600 mr-1.5">{n}</span>{title}</p>
      <p className="mt-1.5 text-[14px] text-ink-3 leading-relaxed">{desc}</p>
    </div>
  )
}

function Quote({ who, meta, text, con }: { who: string; meta: string; text: string; con?: boolean }) {
  return (
    <div className="flex gap-2.5 mt-3 pt-3 border-t border-black/5 first-of-type:border-0">
      <Avatar label={who} tone={con ? 'coral' : 'brand'} size={26} />
      <div><p className="text-[14px] font-semibold leading-snug">“{text}”</p><p className="text-[12px] text-ink-3 mt-1">{meta}</p></div>
    </div>
  )
}

/* ───────── CV-02 로그인·회원가입 ───────── */
type Role = 'team' | 'participant' | 'org'
export function Auth({ mode }: { mode: 'signup' | 'login' }) {
  const { go } = useRouter()
  const [role, setRole] = useState<Role>('team')
  const [name, setName] = useState('미나리 한 끼')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [agree, setAgree] = useState({ terms: false, privacy: false, news: false })
  const [tried, setTried] = useState(false)
  const dest = role === 'team' ? 'projects' : role === 'participant' ? 'p-apply' : 'org-teams'
  const emailOk = /\S+@\S+\.\S+/.test(email)
  const pwOk = pw.length >= 8 && /\d/.test(pw)
  const ok = mode === 'login' ? emailOk && pw.length > 0 : name.trim() && emailOk && pwOk && agree.terms && agree.privacy
  const info: Record<Role, string> = {
    team: '예비창업자, 초기 창업자, 대학생 창업팀, 소상공인이 함께 써요. 결제는 서비스마다 따로 해요.',
    participant: '조건이 맞는 인터뷰에 참여하고 보상을 받아요. 창업팀에는 이름 대신 참여자 번호로만 보여요.',
    org: '대학·창업지원기관 담당자용이에요. 참여 팀의 진행·예산·정산을 한곳에서 관리해요.',
  }
  const nameLabel = role === 'team' ? '팀 이름' : role === 'participant' ? '이름' : '기관 이름'
  const submit = () => { setTried(true); if (ok) go(dest) }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <aside className="relative bg-brand-600 text-white px-6 sm:px-12 py-10 lg:py-14 overflow-hidden">
        <Logo invert onClick={() => go('landing')} />
        <h1 className="mt-10 lg:mt-20 text-[34px] sm:text-[44px] font-extrabold leading-[1.15] tracking-tight">가설 하나만<br />들고 오세요</h1>
        <p className="mt-4 text-[16px] text-brand-100 max-w-[400px]">시장 분석부터 실제 고객 인터뷰까지, 한 프로젝트 안에서 차례대로 쌓아 갑니다.</p>
        <div className="hidden sm:block relative mt-12 h-[300px] max-w-[460px]">
          <div className="absolute left-0 top-0 w-[260px] bg-white text-ink rounded-2xl p-4 shadow-pop">
            <p className="text-[12px] text-brand-700 font-semibold">창업팀이 보는 화면</p>
            <p className="font-bold mt-1 flex items-center gap-2">미나리 한 끼 <ExampleBadge /></p>
            <div className="flex gap-1 mt-3">{[1, 1, 1, 0.4, 0, 0].map((v, i) => <span key={i} className={cx('flex-1 h-1.5 rounded-full', v === 1 ? 'bg-brand-600' : v ? 'bg-brand-300' : 'bg-[#E6ECF4]')} />)}</div>
            <div className="flex justify-between text-[12px] text-ink-3 mt-2"><span>고객 인터뷰 4/6</span><span>다음 인터뷰 오늘 14:00</span></div>
          </div>
          <div className="absolute left-[100px] top-[110px] w-[250px] bg-white text-ink rounded-2xl p-4 shadow-pop flex gap-3">
            <Avatar label="예" size={36} />
            <div><p className="text-[12px] text-brand-700 font-semibold">인터뷰 참여자가 받는 알림</p><p className="font-bold text-[14px] mt-0.5">인터뷰가 확정됐어요</p><p className="text-[12px] text-ink-3">11/28(토) 14:00 · 화상 인터뷰</p></div>
          </div>
          <div className="absolute left-[20px] top-[200px] w-[300px] bg-white text-ink rounded-2xl p-4 shadow-pop">
            <p className="text-[12px] text-brand-700 font-semibold">기관 담당자가 보는 화면</p>
            <div className="flex justify-between text-[13px] mt-1"><b>참여 9팀 인터뷰 완료</b><span className="num text-ink-3">31회 / 54회</span></div>
            <div className="flex items-end gap-1.5 h-10 mt-2">{[70, 90, 60, 30, 45, 95, 20, 55, 35].map((h, i) => <span key={i} className={cx('flex-1 rounded-sm', i === 6 ? 'bg-amber2-500' : 'bg-brand-500')} style={{ height: h + '%' }} />)}</div>
          </div>
        </div>
        <svg className="absolute -right-24 -bottom-24 w-[360px] opacity-15" viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="none" stroke="#fff" strokeWidth=".4" />
          {Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2; const r2 = i % 4 ? 13 : 12; return <line key={i} x1={16 + 14 * Math.cos(a)} y1={16 + 14 * Math.sin(a)} x2={16 + r2 * Math.cos(a)} y2={16 + r2 * Math.sin(a)} stroke="#fff" strokeWidth=".3" /> })}
        </svg>
      </aside>

      <main className="bg-white px-6 sm:px-12 py-10 lg:py-14 flex flex-col">
        <p className="text-right text-[14px] text-ink-3">
          {mode === 'signup' ? <>이미 계정이 있나요? <button type="button" className="text-brand-700 font-semibold" onClick={() => go('login')}>로그인</button></>
            : <>처음이신가요? <button type="button" className="text-brand-700 font-semibold" onClick={() => go('signup')}>계정 만들기</button></>}
        </p>
        <form className="w-full max-w-[440px] mx-auto my-auto pt-8" onSubmit={(e) => { e.preventDefault(); submit() }} noValidate>
          <h2 className="text-[26px] font-extrabold">{mode === 'signup' ? '계정 만들기' : '다시 오셨네요'}</h2>
          <p className="text-[14px] text-ink-3 mt-1 mb-6">어떤 일로 오셨는지 고르면 거기에 맞는 화면으로 시작해요.</p>
          <Segmented<Role> value={role} onChange={setRole} options={[{ v: 'team', label: '창업팀' }, { v: 'participant', label: '인터뷰 참여자' }, { v: 'org', label: '기관 담당자' }]} />
          <p className="mt-4 rounded-xl bg-brand-50 text-brand-800 text-[13px] leading-relaxed px-4 py-3">{info[role]}</p>
          <div className="mt-6 space-y-4">
            {mode === 'signup' && (
              <Field label={nameLabel} error={tried && !name.trim() ? `${nameLabel}을 적어 주세요` : undefined}>
                <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder={role === 'team' ? '미나리 한 끼' : ''} />
              </Field>
            )}
            <Field label="이메일" error={tried && !emailOk ? '이메일 주소를 확인해 주세요' : undefined}>
              <input type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="team@example.com" autoComplete="email" />
            </Field>
            <Field label="비밀번호" hint={mode === 'signup' ? '8자 이상, 숫자 포함' : undefined} error={tried && mode === 'signup' && !pwOk ? '8자 이상, 숫자를 포함해 주세요' : undefined}>
              <div className="relative">
                <input type={show ? 'text' : 'password'} className={inputCls + ' pr-12'} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} />
                <button type="button" aria-label={show ? '비밀번호 숨기기' : '비밀번호 보기'} onClick={() => setShow((s) => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-ink-3">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
              </div>
            </Field>
          </div>
          {mode === 'signup' && (
            <div className="mt-5 space-y-1">
              <Check2 checked={agree.terms && agree.privacy && agree.news} onChange={(v) => setAgree({ terms: v, privacy: v, news: v })} label={<b>모두 동의해요</b>} />
              <div className="h-px bg-line my-1" />
              <Check2 checked={agree.terms} onChange={(v) => setAgree((a) => ({ ...a, terms: v }))} label="이용약관에 동의해요 (필수)" />
              <Check2 checked={agree.privacy} onChange={(v) => setAgree((a) => ({ ...a, privacy: v }))} label="개인정보 수집·이용에 동의해요 (필수)" />
              <Check2 checked={agree.news} onChange={(v) => setAgree((a) => ({ ...a, news: v }))} label="새 기능 소식 받기 (선택)" />
              {tried && !(agree.terms && agree.privacy) && <p className="text-[12px] text-coral-600">필수 약관에 동의해 주세요</p>}
            </div>
          )}
          <Button type="submit" size="lg" full className="mt-6">
            {mode === 'login' ? '로그인' : role === 'team' ? '가입하고 첫 프로젝트 만들기' : role === 'participant' ? '가입하고 인터뷰 둘러보기' : '가입하고 참여 팀 관리하기'}
          </Button>
          <button type="button" onClick={() => go(dest)} className="w-full mt-3 h-11 text-[14px] text-ink-3 hover:text-ink">예시 계정으로 둘러보기</button>
          <p className="mt-4 text-center text-[13px] text-ink-3 flex items-center justify-center gap-1.5"><LogoMark size={16} /> 인터뷰 참여자로 가입하면 창업팀에는 이름 대신 참여자 번호로 보여요</p>
        </form>
      </main>
    </div>
  )
}
