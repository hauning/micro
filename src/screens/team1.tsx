import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Check, CircleDashed, Download, Link2, Loader2, Lock, MapPin, Pencil, Plus, Sparkles } from 'lucide-react'
import { useRouter } from '../router'
import { TeamShell } from '../shells'
import { AreaMap, DotGrid, MapLegend, PriceAxis } from '../visuals'
import { Avatar, Badge, Button, Card, CardHead, Chip, EvidenceBar, ExampleBadge, Footnote, Modal, PageHead, SourceTag, cx, inputCls, toast, won } from '../ui'
import { HYPS, MARKET, PEOPLE, PROJECT, STAGES, calc, krw } from '../data'
import { downloadReport } from '../report-export'

/* ───────── CV-03 프로젝트 목록 ───────── */
export function Projects() {
  const { go } = useRouter()
  const [todo, setTodo] = useState([true, false, false])
  return (
    <TeamShell tab={null} home>
      <PageHead eyebrow={`${PROJECT.team} · ${PROJECT.today}`} title="오늘은 인터뷰가 하나 있어요" right={<Button onClick={() => go('new-project')}><Plus size={16} />새 프로젝트</Button>} />
      <div className="grid lg:grid-cols-[1fr_340px] gap-4">
        <section className="rounded-2xl bg-brand-600 text-white p-5 sm:p-7">
          <div className="flex items-center gap-2 text-[13px] text-brand-100"><ExampleBadge light /> 진행 중 · {PROJECT.started} 시작</div>
          <h2 className="text-[30px] sm:text-[36px] font-extrabold mt-2 tracking-tight">{PROJECT.name}</h2>
          <p className="text-brand-100">{PROJECT.oneLiner}</p>
          <ol className="mt-7 grid grid-cols-5 gap-1 relative">
            <span className="absolute left-[10%] right-[10%] top-[13px] h-0.5 bg-white/25" />
            <span className="absolute left-[10%] w-[40%] top-[13px] h-0.5 bg-white" />
            {STAGES.map((s, i) => {
              const sub = ['SOM 9,504만 원', '11/17 받음', '4/6 완료', '가설 3개', '신청 전'][i]
              const r = (['market', 'report', 'recruit', 'results', 'expert'] as const)[i]
              const state = i < 2 ? 'done' : i === 2 ? 'now' : 'todo'
              return (
                <li key={s} className="relative flex flex-col items-center text-center">
                  <button type="button" onClick={() => go(r)} aria-label={s} className={cx('w-7 h-7 rounded-full flex items-center justify-center', state === 'done' ? 'bg-white text-brand-700' : state === 'now' ? 'bg-white ring-4 ring-white/30' : 'bg-brand-700 border-2 border-white/40')}>
                    {state === 'done' ? <Check size={15} strokeWidth={3} /> : state === 'now' ? <span className="w-2.5 h-2.5 rounded-full bg-brand-600" /> : null}
                  </button>
                  <span className="mt-2 text-[12px] sm:text-[13px] font-bold">{s}</span>
                  <span className="text-[11px] sm:text-[12px] text-brand-100">{sub}</span>
                </li>
              )
            })}
          </ol>
          <div className="mt-7 rounded-xl bg-white text-ink p-4 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <Badge tone="brand">오늘</Badge>
              <span className="text-[28px] font-extrabold num">14:00</span>
            </div>
            <div className="flex-1 min-w-[180px]">
              <p className="font-bold">참여자 E · 22세 대학생 기숙사</p>
              <p className="text-[13px] text-ink-3">화상 인터뷰 · 질문 4개 준비됨</p>
            </div>
            <Button onClick={() => go('interview')}>인터뷰 들어가기 <ArrowRight size={16} /></Button>
          </div>
          <div className="mt-5 grid sm:grid-cols-3 gap-4">
            {HYPS.map((h) => (
              <button type="button" key={h.id} onClick={() => go('results')} className="text-left">
                <div className="flex justify-between text-[12px] mb-1.5"><span className="text-brand-100">가설 {h.id} · {h.short}</span><b className="num">{h.pro} : {h.con}</b></div>
                <div className="flex gap-[3px]">{Array.from({ length: 6 }, (_, i) => <span key={i} className={cx('flex-1 h-2 rounded-full', i < h.pro ? 'bg-white' : i < h.pro + h.con ? 'bg-coral-400' : 'bg-white/25')} />)}</div>
              </button>
            ))}
          </div>
        </section>

        <div className="space-y-4">
          <Card className="p-5">
            <CardHead title="이번 주 할 일" right="3개" />
            {[
              ['참여자 D 인터뷰 기록 정리', '11/24 완료', '끝남', 'gray', 'review'],
              ['참여자 E 인터뷰', '오늘 14:00 · 화상', '오늘', 'brand', 'interview'],
              ['참여자 F 고르기', '후보 3명 · 12/1(화) 희망', '대기', 'amber', 'recruit'],
            ].map(([t, s, b, tone, r], i) => (
              <div key={t} className="flex items-start gap-3 py-2.5 border-b border-line last:border-0">
                <button type="button" aria-label={`${t} 완료 표시`} onClick={() => setTodo((v) => v.map((x, j) => (j === i ? !x : x)))}
                  className={cx('mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0', todo[i] ? 'bg-brand-600 border-brand-600' : 'border-line-2')}>
                  {todo[i] && <Check size={13} strokeWidth={3} className="text-white" />}
                </button>
                <button type="button" onClick={() => go(r as 'review')} className="flex-1 text-left">
                  <p className={cx('text-[14px] font-semibold', todo[i] && 'line-through text-ink-4')}>{t}</p>
                  <p className="text-[12px] text-ink-3">{s}</p>
                </button>
                <Badge tone={tone as 'gray'}>{b}</Badge>
              </div>
            ))}
          </Card>
          <Card className="p-5">
            <p className="text-[13px] text-ink-3">이 프로젝트에 쓴 돈</p>
            <p className="text-[30px] font-extrabold num mt-1">169,300<span className="text-[16px]">원</span></p>
            <div className="flex h-2.5 rounded-full overflow-hidden mt-3"><span className="bg-brand-800" style={{ width: '12%' }} /><span className="bg-brand-400 flex-1" /></div>
            <div className="mt-3 space-y-1.5 text-[13px]">
              <p className="flex justify-between"><span className="flex items-center gap-2"><i className="w-2 h-2 rounded-full bg-brand-800" />AI 분석 보고서 1건</span><span className="num">19,900원</span></p>
              <p className="flex justify-between"><span className="flex items-center gap-2"><i className="w-2 h-2 rounded-full bg-brand-400" />고객 인터뷰 3회 × 2</span><span className="num">149,400원</span></p>
            </div>
          </Card>
        </div>
      </div>

      <div className="flex items-end justify-between mt-10 mb-4">
        <h2 className="text-[20px] font-bold">다른 프로젝트</h2>
        <p className="text-[13px] text-ink-3">보류한 프로젝트도 기록이 남아 있어요</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="flex justify-between"><Badge tone="brand">시장 정의 작성 중</Badge><ExampleBadge /></div>
          <p className="text-[18px] font-bold mt-3">정왕동 반찬 정기배송</p>
          <p className="text-[14px] text-ink-3 mt-1">주 2회 반찬 세 가지를 문 앞에 두는 구독. 지역과 고객 유형까지 적었어요.</p>
          <p className="flex justify-between text-[12px] text-ink-3 mt-5 pt-3 border-t border-line"><span>시장 정의 2/4</span><span>11/26 수정</span></p>
        </Card>
        <Card className="p-5">
          <div className="flex justify-between"><Badge tone="amber">보류</Badge><ExampleBadge /></div>
          <p className="text-[18px] font-bold mt-3">미나리 페스토 선물 세트</p>
          <p className="text-[14px] text-ink-3 mt-1">인터뷰 6명 중 가설 2개가 반대 쪽으로 기울어 10/30에 멈췄어요. 근거는 그대로 남아 있어요.</p>
          <p className="flex justify-between text-[12px] text-ink-3 mt-5 pt-3 border-t border-line"><span>가설 3개 · 반대 우세 2</span><span>10/30 보류</span></p>
        </Card>
        <button type="button" onClick={() => go('new-project')} className="rounded-2xl border-2 border-dashed border-line-2 hover:border-brand-400 hover:bg-brand-50/40 p-5 flex flex-col items-center justify-center text-center min-h-[170px] transition-colors">
          <span className="w-11 h-11 rounded-full bg-brand-600 text-white flex items-center justify-center"><Plus size={22} /></span>
          <span className="mt-3 font-bold">새 프로젝트</span>
          <span className="text-[13px] text-ink-3">아이디어 한 줄이면 시작돼요</span>
        </button>
      </div>
      <Footnote />
    </TeamShell>
  )
}

/* ───────── 추가: 프로젝트가 없을 때 ───────── */
export function ProjectsEmpty() {
  const { go } = useRouter()
  return (
    <TeamShell tab={null} home>
      <div className="max-w-[560px] mx-auto text-center py-10 sm:py-16">
        <div className="relative w-40 h-40 mx-auto">
          <span className="absolute inset-0 rounded-full bg-brand-50" />
          <span className="absolute inset-6 rounded-full border-2 border-dashed border-brand-300" />
          <span className="absolute inset-[52px] rounded-full bg-brand-600 flex items-center justify-center text-white"><Sparkles size={24} /></span>
        </div>
        <h1 className="text-[26px] font-extrabold mt-8">아직 프로젝트가 없어요</h1>
        <p className="text-[15px] text-ink-3 mt-2">아이디어 한 줄이면 시작돼요. 시장 정의, 가정, 검증 가설은 차례대로 같이 채워 가요.</p>
        <Button size="lg" className="mt-7" onClick={() => go('new-project')}>첫 프로젝트 만들기</Button>
        <div className="grid sm:grid-cols-3 gap-3 mt-12 text-left">
          {[['1', '시장을 문장으로', '누가·어디서·왜 사는지'], ['2', 'AI가 숫자로', '출처와 계산식까지'], ['3', '고객이 대답으로', '지지·반대 근거로 기록']].map(([n, t, s]) => (
            <div key={n} className="rounded-xl bg-white border border-line p-4">
              <span className="text-brand-600 font-extrabold">{n}</span>
              <p className="font-bold mt-1">{t}</p><p className="text-[13px] text-ink-3">{s}</p>
            </div>
          ))}
        </div>
      </div>
    </TeamShell>
  )
}

/* ───────── 추가: 새 프로젝트 만들기 ───────── */
export function NewProject() {
  const { go } = useRouter()
  const [step, setStep] = useState(0)
  const [idea, setIdea] = useState('')
  const [def, setDef] = useState({ region: '', who: '', use: '', buyer: '직접' })
  const [price, setPrice] = useState(11000)
  const [freq, setFreq] = useState(2)
  const [share, setShare] = useState(4)
  const [err, setErr] = useState('')
  const [tpl, setTpl] = useState<number | null>(null)
  const steps = ['아이디어', '시장 정의', '가정']
  const next = () => {
    if (step === 0 && idea.trim().length < 4) return setErr('아이디어를 한 줄로 적어 주세요')
    if (step === 1 && (!def.region || !def.who || !def.use)) return setErr('빈칸을 모두 채워 주세요')
    setErr('')
    if (step < 2) setStep(step + 1)
    else { toast(tpl === null ? '프로젝트를 만들었어요. AI 분석을 시작할게요' : `‘${TEMPLATES[tpl].field}’ 가설 3개를 넣어 프로젝트를 만들었어요. AI 분석을 시작할게요`); go('market') }
  }
  const applyTemplate = (i: number) => { const t = TEMPLATES[i]; setTpl(i); setIdea(t.idea); setDef(t.def); setPrice(t.price); setErr('') }
  const priceLabel = tpl === null ? '한 끼 가격' : TEMPLATES[tpl].priceLabel
  return (
    <TeamShell tab={null} home>
      <div className="max-w-[720px] mx-auto">
        <button type="button" onClick={() => go('projects')} className="text-[14px] text-ink-3 hover:text-ink">← 프로젝트 목록</button>
        <h1 className="text-[26px] sm:text-[30px] font-extrabold mt-3">새 프로젝트 만들기</h1>
        <ol className="flex gap-2 mt-5 mb-6">
          {steps.map((s, i) => (
            <li key={s} className="flex-1">
              <span className={cx('block h-1.5 rounded-full', i <= step ? 'bg-brand-600' : 'bg-line')} />
              <span className={cx('block text-[13px] mt-2 font-semibold', i === step ? 'text-brand-700' : 'text-ink-4')}>{i + 1}. {s}</span>
            </li>
          ))}
        </ol>
        <Card className="p-6 sm:p-8 rise" key={step}>
          {step === 0 && (
            <>
              <h2 className="text-[20px] font-bold">아이디어를 한 줄로 적어 주세요</h2>
              <p className="text-[14px] text-ink-3 mt-1 mb-5">누구를 위한 무엇인지만 적으면 돼요. 나머지는 다음 단계에서 같이 다듬어요.</p>
              <input className={inputCls} value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="예: 정왕동 대학가 1인 가구를 위한 미나리 도시락" autoFocus />
              <div className="mt-6">
                <p className="text-[13px] font-semibold text-ink-2 mb-2">분야별 예시로 시작하기 <span className="font-normal text-ink-4">· 가설과 인터뷰 질문이 함께 채워져요</span></p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {TEMPLATES.map((t, i) => (
                    <button key={t.field} type="button" onClick={() => applyTemplate(i)} aria-pressed={tpl === i}
                      className={cx('text-left rounded-xl border p-3.5 transition', tpl === i ? 'border-brand-500 bg-brand-50' : 'border-line hover:border-brand-200 hover:bg-canvas')}>
                      <span className="block text-[14px] font-bold">{t.field}</span>
                      <span className="block text-[13px] text-ink-3 mt-0.5">{t.idea}</span>
                    </button>
                  ))}
                </div>
                {tpl !== null && (
                  <div className="mt-3 rounded-xl bg-brand-50 p-4 text-[13px] text-brand-900 rise">
                    <p className="font-bold mb-1.5">같이 채워지는 가설</p>
                    <ol className="space-y-1">{TEMPLATES[tpl].hyps.map((h, i) => <li key={h}>가설 {i + 1} · {h}</li>)}</ol>
                  </div>
                )}
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <h2 className="text-[20px] font-bold">시장을 문장으로 정해요</h2>
              <p className="text-[14px] text-ink-3 mt-1 mb-5">네 칸이 TAM·SAM·SOM 계산과 인터뷰 모집 조건에 그대로 쓰여요.</p>
              <p className="text-[17px] sm:text-[19px] font-bold leading-[2.4]">
                <Slot label="지역" value={def.region} onChange={(v) => setDef({ ...def, region: v })} ph="시흥시 정왕동 대학가" />에 사는{' '}
                <Slot label="고객 유형" value={def.who} onChange={(v) => setDef({ ...def, who: v })} ph="20~39세 1인 가구" />가{' '}
                <Slot label="제품 용도" value={def.use} onChange={(v) => setDef({ ...def, use: v })} ph="혼자 먹는 끼니" />로{' '}
                <Slot label="구매 주체" value={def.buyer} onChange={(v) => setDef({ ...def, buyer: v })} ph="직접" /> 사 먹는 {idea.split(' ').slice(-2).join(' ') || '제품'}
              </p>
            </>
          )}
          {step === 2 && (
            <>
              <h2 className="text-[20px] font-bold">가정을 넣어요</h2>
              <p className="text-[14px] text-ink-3 mt-1 mb-6">세 값은 모두 <SourceTag kind="mine" /> 으로 표시되고, AI가 바꾸지 않아요. 인터뷰로 확인해요.</p>
              <div className="space-y-6">
                <Range label={priceLabel} value={price} min={6000} max={15000} step={500} onChange={setPrice} fmt={(v) => won(v) + '원'} />
                <div>
                  <p className="text-[14px] font-semibold mb-2">한 달 구매 횟수</p>
                  <div className="flex gap-2">{[1, 2, 3, 4].map((n) => <Chip key={n} active={freq === n} onClick={() => setFreq(n)}>월 {n}회</Chip>)}</div>
                </div>
                <Range label="1년 차 점유" value={share} min={1} max={10} step={1} onChange={setShare} fmt={(v) => v + '%'} />
              </div>
              <div className="mt-6 rounded-xl bg-brand-50 p-4 text-[14px] text-brand-900">
                {tpl === null || tpl === 0 ? '정왕동 대학가 9,000가구' : '대상 9,000명(예시)'} 기준 1년 차 SOM 미리 보기 <b className="num text-[18px] ml-1">{krw(calc(9000, freq, price, share)).v}{krw(calc(9000, freq, price, share)).u}원</b>
              </div>
            </>
          )}
          {err && <p className="mt-4 text-[13px] text-coral-600">{err}</p>}
          <div className="flex justify-between mt-8">
            <Button variant="ghost" onClick={() => (step ? setStep(step - 1) : go('projects'))}>{step ? '이전' : '취소'}</Button>
            <Button onClick={next}>{step < 2 ? '다음' : '시장 계산하기'} <ArrowRight size={16} /></Button>
          </div>
        </Card>
      </div>
    </TeamShell>
  )
}

/** 분야별 시작 예시: 아이디어·시장 정의·가격과 가설 3개를 한 번에 채워요 (시연용) */
const TEMPLATES: { field: string; idea: string; def: { region: string; who: string; use: string; buyer: string }; price: number; priceLabel: string; hyps: string[] }[] = [
  { field: '식음료 신메뉴', idea: '정왕동 대학가 1인 가구를 위한 미나리 도시락', def: { region: '시흥시 정왕동 대학가', who: '20~39세 1인 가구', use: '혼자 먹는 끼니', buyer: '직접' }, price: 11000, priceLabel: '한 끼 가격', hyps: ['한 끼 11,000원이면 산다', '한 달에 두 번 이상 다시 산다', "편의점 도시락 대신 고르는 이유는 '미나리 향'이다"] },
  { field: '로컬 상품', idea: '시흥 갯벌 소금으로 만든 명절 선물 세트', def: { region: '시흥시·안산시', who: '30~40대 직장인', use: '명절 선물', buyer: '직접' }, price: 15000, priceLabel: '한 세트 가격', hyps: ['15,000원이면 선물로 산다', '지역 특산물이라서 고른다', '회사 단체 주문이 개인 구매보다 많다'] },
  { field: '생활 서비스', idea: '대학가 자취생을 위한 세탁 픽업', def: { region: '시흥시 정왕동 대학가', who: '20대 자취생', use: '주 1회 빨래', buyer: '직접' }, price: 9000, priceLabel: '1회 이용 가격', hyps: ['한 번에 9,000원이면 맡긴다', '시험 기간에 이용이 늘어난다', '시간을 아끼려고 맡긴다'] },
  { field: '소상공인 신메뉴', idea: '동네 카페의 미나리 라떼 출시', def: { region: '시흥시 배곧동', who: '20~30대 카페 손님', use: '오후 음료', buyer: '직접' }, price: 6500, priceLabel: '한 잔 가격', hyps: ['6,500원이면 한 번은 마셔 본다', '두 번째 주문으로 이어진다', '사진을 찍어 올리고 싶은 메뉴다'] },
]

function Slot({ label, value, onChange, ph }: { label: string; value: string; onChange: (v: string) => void; ph: string }) {
  return (
    <span className="inline-flex flex-col align-top mx-0.5">
      <input aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} placeholder={ph}
        className="h-10 px-3 rounded-lg bg-brand-50 border border-brand-200 text-brand-900 font-bold text-[16px] placeholder:text-brand-300 focus:outline-none focus:border-brand-500"
        style={{ width: `${Math.max(5, (value || ph).length) * 15 + 26}px`, maxWidth: '100%' }} />
      <span className="text-[11px] font-medium text-ink-4 leading-4 mt-0.5">{label}</span>
    </span>
  )
}

function Range({ label, value, min, max, step, onChange, fmt }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; fmt: (v: number) => string }) {
  return (
    <div>
      <div className="flex justify-between mb-1"><span className="text-[14px] font-semibold">{label}</span><b className="num">{fmt(value)}</b></div>
      <input type="range" aria-label={label} className="w-full" value={value} min={min} max={max} step={step} onChange={(e) => onChange(+e.target.value)} />
      <div className="flex justify-between text-[12px] text-ink-4"><span>{fmt(min)}</span><span>{fmt(max)}</span></div>
    </div>
  )
}

/* ───────── CV-04 시장 가설 및 분석 설정 ───────── */
export function Market() {
  const { go } = useRouter()
  const [price, setPrice] = useState(MARKET.price)
  const [freq, setFreq] = useState(MARKET.perMonth)
  const [share, setShare] = useState(MARKET.share)
  const tam = krw(calc(MARKET.tamHouseholds, freq, price))
  const sam = krw(calc(MARKET.samHouseholds, freq, price))
  const somN = calc(MARKET.somHouseholds, freq, price, share)
  const som = krw(somN)
  const scenarios = useMemo(() => {
    const rows = [
      { l: '월 3회', v: calc(9000, 3, price, share) },
      { l: '지금 가정', v: somN, me: true },
      { l: `한 끼 ${won(price - 1100)}원`, v: calc(9000, freq, price - 1100, share) },
      { l: '월 1회', v: calc(9000, 1, price, share) },
    ]
    const max = Math.max(...rows.map((r) => r.v))
    return rows.map((r) => ({ ...r, w: (r.v / max) * 100 }))
  }, [price, freq, share, somN])
  const changed = price !== MARKET.price || freq !== MARKET.perMonth || share !== MARKET.share
  return (
    <TeamShell tab="market">
      <PageHead eyebrow="가정을 바꾸면 TAM·SAM·SOM이 바로 다시 계산돼요 · 11/27 저장" title="시장 가설"
        right={<><span className="self-center text-[13px] text-ink-3">11/17 보고서 받음</span><Button variant="secondary" onClick={() => go('report')}>AI 분석 보고서 보기</Button></>} />

      <Card className="p-5 sm:p-6">
        <p className="text-[19px] sm:text-[24px] font-extrabold leading-[2.2]">
          {[['시흥시 정왕동 대학가', '지역'], '에 사는 ', ['20~39세 1인 가구', '고객 유형'], '가 ', ['혼자 먹는 끼니', '제품 용도'], '로 ', ['직접', '구매 주체'], ' 사 먹는 미나리 도시락'].map((p, i) =>
            typeof p === 'string' ? <span key={i}>{p}</span> : (
              <span key={i} className="inline-flex flex-col align-top"><span className="px-2.5 rounded-lg bg-brand-50 text-brand-800 leading-[1.7] mt-1">{p[0]}</span><span className="text-[11px] font-medium text-ink-4 leading-4">{p[1]}</span></span>
            ))}
        </p>
      </Card>

      <div className="grid lg:grid-cols-[1fr_1fr_1.25fr] gap-0 mt-4 rounded-2xl overflow-hidden border border-line bg-white shadow-card">
        <MarketCell k="TAM · 경기도" v={tam} sub="20~39세 1인 가구 61만" shape="big" />
        <MarketCell k="SAM · 시흥시" v={sam} sub="20~39세 1인 가구 3.4만" shape="mid" />
        <div className="bg-brand-600 text-white p-6">
          <p className="text-[13px] text-brand-100 font-semibold">SOM · 정왕동 대학가 1년 차</p>
          <p className="mt-1 font-extrabold num"><span className="text-[48px] sm:text-[56px] leading-none">{som.v}</span><span className="text-[22px] ml-1">{som.u}원</span></p>
          <p className="text-[13px] text-brand-100 mt-2 num">9,000가구 × 점유 {share}% × 연 {freq * 12}회 × {won(price)}원</p>
          <div className="mt-5 flex items-end gap-5">
            <DotGrid on={share} light />
            <p className="text-[12px] text-brand-100">1년 차 점유 {share}%<br /><b className="text-white">9,000가구 중 {won(Math.round(9000 * share / 100))}가구</b></p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-4 mt-4">
        <Card className="p-5 sm:p-6">
          <CardHead title="가정 바꿔 보기" right={changed ? <button type="button" className="text-brand-700 font-semibold" onClick={() => { setPrice(MARKET.price); setFreq(MARKET.perMonth); setShare(MARKET.share) }}>처음 값으로</button> : '세 값은 모두 내 가정이에요'} />
          <div className="grid sm:grid-cols-3 gap-6">
            <Range label="한 끼 가격" value={price} min={8000} max={14000} step={100} onChange={setPrice} fmt={(v) => won(v) + '원'} />
            <div>
              <div className="flex justify-between mb-1"><span className="text-[14px] font-semibold">한 달 구매 횟수</span><b>월 {freq}회</b></div>
              <div className="grid grid-cols-4 gap-1 mt-2">{[1, 2, 3, 4].map((n) => (
                <button key={n} type="button" onClick={() => setFreq(n)} className={cx('h-10 rounded-lg text-[14px] font-semibold border', freq === n ? 'bg-ink text-white border-ink' : 'border-line-2 text-ink-2')}>{n}회</button>
              ))}</div>
            </div>
            <Range label="1년 차 점유" value={share} min={1} max={10} step={1} onChange={setShare} fmt={(v) => v + '%'} />
          </div>
          <p className="text-[14px] font-semibold mt-7 mb-3">이렇게 바꾸면 SOM은</p>
          <div className="space-y-2.5">
            {scenarios.map((s) => (
              <div key={s.l} className="grid grid-cols-[96px_1fr_92px] items-center gap-3 text-[13px]">
                <span className={cx(s.me ? 'font-bold' : 'text-ink-3')}>{s.l}</span>
                <span className="h-5 rounded-md bg-[#EEF2F7]"><span className={cx('block h-5 rounded-md transition-all duration-500', s.me ? 'bg-brand-600' : 'bg-brand-200')} style={{ width: s.w + '%' }} /></span>
                <span className="text-right font-bold num">{krw(s.v).v}{krw(s.v).u}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5 sm:p-6">
          <CardHead title="출처와 가정" />
          {[
            ['data', '경기도 20~39세 1인 가구 수 · 시흥시 20~39세 1인 가구 수', '통계청 가구 통계, 2024년 기준 (예시 인용)'],
            ['ai', '정왕동 대학가 반경 2km 1인 가구 9,000', '행정동 1인 가구 수를 면적 비율로 나눔 · 조사 11/17'],
            ['mine', `한 끼 ${won(price)}원 · 월 ${freq}회 · 1년 차 점유 ${share}%`, '인터뷰로 확인할 값'],
          ].map(([k, t, s]) => (
            <div key={k} className="flex gap-3 py-3 border-b border-line last:border-0">
              <SourceTag kind={k as 'data'} />
              <div><p className="text-[14px] font-semibold">{t}</p><p className="text-[12px] text-ink-3 mt-0.5">{s}</p></div>
            </div>
          ))}
          <div className="mt-3 rounded-xl bg-canvas p-4">
            <p className="text-[12px] text-ink-3">계산식</p>
            <p className="text-[14px] font-bold mt-1">대상 가구 수 × 구매 빈도 × 평균 구매가격</p>
          </div>
        </Card>
      </div>

      <Card className="p-5 sm:p-6 mt-4">
        <CardHead title="이 가정에서 나온 검증 가설" right="인터뷰 4명 완료 · 2명 남음" />
        <div className="divide-y divide-line">
          {HYPS.map((h) => (
            <div key={h.id} className="grid md:grid-cols-[1.2fr_1fr_200px] gap-3 md:gap-6 py-4 items-center">
              <div className="flex gap-3">
                <span className="w-8 h-8 rounded-lg bg-brand-600 text-white font-bold flex items-center justify-center shrink-0">{h.id}</span>
                <div><p className="font-bold">{h.text}</p><p className="text-[12px] text-ink-3">{h.source}</p></div>
              </div>
              <div><p className="text-[12px] text-ink-3">인터뷰 질문</p><p className="text-[14px]">{h.q}</p></div>
              <div><EvidenceBar pro={h.pro} con={h.con} /><p className="text-[12px] mt-1.5"><span className="text-brand-700 font-semibold">지지 {h.pro}</span> · <span className="text-coral-600 font-semibold">반대 {h.con}</span> · <span className="text-ink-3">남음 {6 - h.pro - h.con}</span></p></div>
            </div>
          ))}
        </div>
      </Card>
      <Footnote>화면 속 프로젝트·인물·숫자·지도는 시연용 예시입니다. 인터뷰 몇 명의 대답을 시장 전체의 구매율로 넓혀 읽지 않아요.</Footnote>
    </TeamShell>
  )
}

function MarketCell({ k, v, sub, shape }: { k: string; v: { v: string; u: string }; sub: string; shape: 'big' | 'mid' }) {
  return (
    <div className="relative p-6 border-b lg:border-b-0 lg:border-r border-line min-h-[220px] overflow-hidden">
      <p className="text-[13px] text-ink-3 font-semibold">{k}</p>
      <p className="mt-1 font-extrabold num"><span className="text-[38px] leading-none">{v.v}</span><span className="text-[18px] ml-1">{v.u}원</span></p>
      <p className="text-[13px] text-ink-3 mt-1">{sub}</p>
      <svg viewBox="0 0 120 80" className="absolute right-3 bottom-2 w-[55%] max-w-[200px]" aria-hidden="true">
        {shape === 'big'
          ? <><path d="M8 40 C10 18 36 8 60 12 C88 8 112 22 110 46 C108 66 84 76 58 72 C30 76 6 62 8 40Z" fill="#EEF2F7" stroke="#CFD8E6" /><path d="M30 52 l10 -6 l8 8 l-6 10 l-12 -2Z" fill="#2563EB" /><text x="26" y="72" fontSize="7" fill="#6B7A90">시흥시</text></>
          : <><path d="M22 14 C40 6 70 10 80 22 C94 36 86 64 66 72 C44 78 20 66 16 46 C12 32 14 20 22 14Z" fill="#EEF2F7" stroke="#CFD8E6" /><path d="M48 46 l12 -4 l6 12 l-8 10 l-12 -4Z" fill="#2563EB" /><text x="40" y="76" fontSize="7" fill="#6B7A90">정왕동</text></>}
      </svg>
    </div>
  )
}

/* ───────── CV-06 AI 보고서 (+ CV-05 진행 중 상태 합침) ───────── */
const TOC = ['요약', '1 시장 규모', '2 고객층', '3 가격대', '4 출처와 가정', '5 인터뷰 질문과 가설']
export function Report({ generating = false }: { generating?: boolean }) {
  const { go } = useRouter()
  const [phase, setPhase] = useState(generating ? 2 : 5)
  useEffect(() => {
    if (!generating) { setPhase(5); return }
    setPhase(2)
    const t = setInterval(() => setPhase((p) => (p < 5 ? p + 1 : p)), 2200)
    return () => clearInterval(t)
  }, [generating])
  const done = phase >= 5
  const ready = (n: number) => phase > n
  return (
    <TeamShell tab="report" wide>
      {!done && (
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[13px] text-ink-3">11/17(화) 10:42 · 보고서 결제 19,900원 완료</p>
            <h1 className="text-[24px] sm:text-[28px] font-extrabold">AI가 시장을 계산하고 있어요</h1>
          </div>
          <p className="text-[13px] text-ink-3">창을 닫아도 계속 만들어요. 끝나면 알려 드려요.</p>
        </div>
      )}
      <div className={cx('grid gap-5', done ? 'lg:grid-cols-[180px_1fr_300px]' : 'lg:grid-cols-[360px_1fr]')}>
        {done ? (
          <nav className="hidden lg:block sticky top-24 self-start">
            <p className="text-[12px] text-ink-4 mb-2 px-3">보고서 차례</p>
            {TOC.map((t, i) => (
              <button key={t} type="button" onClick={() => document.getElementById('r' + i)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className={cx('block w-full text-left px-3 h-9 rounded-lg text-[14px]', i === 0 ? 'bg-white font-semibold shadow-card' : 'text-ink-3 hover:text-ink')}>{t}</button>
            ))}
          </nav>
        ) : (
          <Progress phase={phase} />
        )}

        <article className="bg-white rounded-2xl border border-line shadow-card overflow-hidden scroll-mt-24">
          <header id="r0" className="bg-brand-600 text-white p-6 sm:p-8 scroll-mt-28">
            <p className="flex items-center gap-2 text-[13px] text-brand-100"><ExampleBadge light /> AI 시장·고객 분석 보고서 · 11/17 생성 · 출처 3개 · 계산 4개</p>
            <h1 className="mt-3 text-[26px] sm:text-[32px] font-extrabold leading-tight">정왕동 대학가 1인 가구에게<br />11,000원짜리 미나리 도시락은 팔릴까</h1>
            <div className="grid sm:grid-cols-3 gap-4 mt-6 pt-5 border-t border-white/20">
              {[['9,504만 원', '1년 차에 닿을 수 있는 시장(SOM). 가정 3개에 기대고 있어요', ready(2)], ['5,000~7,000원', '고객이 지금 사 먹는 편의점 도시락 가격대예요', ready(3)], ['질문 4개', '가격과 다시 사는 이유를 인터뷰로 확인해요', ready(4)]].map(([v, s, ok]) => (
                <div key={v as string}>{ok ? <><p className="text-[22px] font-extrabold num">{v}</p><p className="text-[13px] text-brand-100 mt-1">{s}</p></> : <><div className="h-7 w-28 rounded bg-white/20" /><div className="h-3 w-40 rounded bg-white/15 mt-2" /></>}</div>
              ))}
            </div>
          </header>

          <RSection id="r1" n={1} title="시장 규모" desc="대상 가구 수 × 연 구매 횟수 × 한 끼 가격으로 계산했어요. 범위를 좁힐수록 숫자는 작아지지만 실제로 닿을 수 있는 고객에 가까워집니다.">
            {[['TAM · 경기도 20~39세 1인 가구 610,000 × 연 24회 × 11,000', '1,610', '억원', 100, 'bg-[#E6ECF4]'], ['SAM · 시흥시 34,000가구', '89.8', '억원', 70, 'bg-brand-100'], ['SOM · 대학가 9,000가구 × 4%', '9,504', '만원', 44, 'bg-brand-600 text-white']].map(([l, v, u, w, c], i) => (
              <div key={i} className="flex items-center gap-4 mb-2.5">
                {ready(i === 2 ? 2 : 1) ? <div className={cx('h-11 rounded-lg flex items-center px-3 text-[12px] font-semibold truncate', c as string)} style={{ width: w + '%' }}>{l}</div> : <div className="h-11 skeleton" style={{ width: w + '%' }} />}
                <p className="ml-auto shrink-0 font-extrabold num text-[20px]">{ready(i === 2 ? 2 : 1) ? <>{v}<span className="text-[13px]">{u}</span></> : <span className="text-[13px] text-ink-4 font-medium">계산 중</span>}</p>
              </div>
            ))}
          </RSection>

          <RSection id="r2" n={2} title="고객층" desc="시흥시 20~39세 1인 가구는 대학가와 산업단지 근처에 모여 있어요. 혼자 먹는 끼니는 편의점과 배달앱에서 해결하는 경우가 많다고 추정했어요." pending={!ready(2)}>
            <div className="grid sm:grid-cols-3 gap-3">
              {[['34,000가구', '시흥시 20~39세 1인 가구', 'data'], ['9,000가구', '정왕동 대학가 반경 2km', 'ai'], ['월 2회', '같은 도시락을 다시 사는 빈도', 'mine']].map(([v, s, k]) => (
                <div key={v} className="rounded-xl bg-canvas p-4"><p className="text-[22px] font-extrabold num">{v}</p><p className="text-[13px] text-ink-3 mb-3">{s}</p><SourceTag kind={k as 'data'} /></div>
              ))}
            </div>
          </RSection>

          <RSection id="r3" n={3} title="가격대" desc="11,000원은 편의점 도시락보다 비싸고 샐러드·건강식과 비슷해요. 고객이 이 도시락을 어느 쪽과 비교하는지가 가격 가정의 핵심이에요." pending={!ready(3)}>
            <PriceAxis min={4000} max={14000} mine={11000} ranges={[{ from: 5000, to: 7000, label: '편의점 도시락 5,000~7,000원', tone: 'gray' }, { from: 9000, to: 13000, label: '샐러드·건강식 9,000~13,000원', tone: 'brand' }]} />
          </RSection>

          <RSection id="r4" n={4} title="출처와 가정" pending={!ready(3)}>
            <div className="overflow-x-auto -mx-1">
              <table className="w-full text-[14px] min-w-[560px]">
                <thead><tr className="text-left text-[12px] text-ink-3 border-b border-line"><th className="py-2 px-1 font-medium w-20">구분</th><th className="font-medium">값</th><th className="font-medium">출처·근거</th><th className="font-medium w-24">조사 기간</th></tr></thead>
                <tbody className="divide-y divide-line">
                  {[['data', '경기도 20~39세 1인 가구 610,000 · 시흥시 34,000', '통계청 가구 통계 (예시 인용)', '2024년 기준'], ['ai', '정왕동 대학가 반경 2km 9,000가구', '행정동 가구 수를 면적 비율로 나눔 · 실제 분포와 다를 수 있음', '11/17 조사'], ['ai', '편의점 도시락 5,000~7,000원', '정왕동 편의점 4곳 판매가 비교 (예시)', '11/17 조사'], ['mine', '한 끼 11,000원 · 월 2회 · 1년 차 점유 4%', '시장 가설 화면에서 입력 · 바꾸면 보고서 숫자도 다시 계산', '11/16 입력']].map(([k, v, s, d], i) => (
                    <tr key={i}><td className="py-3 px-1"><SourceTag kind={k as 'data'} /></td><td className="font-semibold pr-3">{v}</td><td className="text-ink-3 pr-3">{s}</td><td className="text-ink-3 whitespace-nowrap">{d}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </RSection>

          <RSection id="r5" n={5} title="인터뷰 질문과 가설" pending={!ready(4)} last>
            <div className="flex flex-wrap items-center justify-between gap-2 -mt-1 mb-4">
              <p className="text-[14px] text-ink-2">가정마다 확인할 질문을 하나씩 뽑았어요. 질문지에서 고치고 순서를 바꿀 수 있어요.</p>
              <Button size="sm" variant="soft" onClick={() => go('questions')}><Pencil size={14} />질문지에서 고치기</Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {[...HYPS.map((h) => [h.q, `가설 ${h.id} · ${h.text}`]), ['이 도시락 사진을 보면 얼마면 사겠어요?', '가설 1 · 한 끼 11,000원이면 산다']].map(([q, h], i) => (
                <div key={i} className="rounded-xl border border-line p-4 flex gap-3">
                  <span className="w-7 h-7 rounded-lg bg-brand-50 text-brand-700 font-bold flex items-center justify-center shrink-0 text-[13px]">{i + 1}</span>
                  <div><p className="font-semibold text-[14px]">{q}</p><p className="text-[12px] text-ink-3 mt-1">{h}</p></div>
                </div>
              ))}
            </div>
          </RSection>
        </article>

        {done ? (
          <aside className="space-y-4 lg:sticky lg:top-24 self-start">
            <div className="rounded-2xl bg-brand-600 text-white p-5">
              <p className="text-[12px] text-brand-100 font-semibold">다음 단계</p>
              <p className="text-[18px] font-bold mt-1">이 질문으로 고객을 만나 보세요</p>
              <p className="text-[13px] text-brand-100 mt-1.5">질문 4개와 모집 조건이 인터뷰 화면에 그대로 넘어가요.</p>
              <Button variant="white" full className="mt-4" onClick={() => go('recruit')}>인터뷰 참여자 모으기</Button>
            </div>
            <Card className="p-5">
              <CardHead title="이 보고서" right="11/17" />
              {[['결제', '19,900원'], ['출처', '자료 1 · AI 추정 2'], ['내 가정', '3개'], ['마지막 재계산', '11/27']].map(([k, v]) => (
                <p key={k} className="flex justify-between text-[14px] py-2 border-b border-line last:border-0"><span className="text-ink-3">{k}</span><b>{v}</b></p>
              ))}
              <div className="grid grid-cols-2 gap-2 mt-4">
                <Button size="sm" variant="secondary" onClick={() => { downloadReport(); toast('보고서 파일을 내려받았어요. 열어서 인쇄하면 PDF로 저장돼요') }}><Download size={14} />내려받기</Button>
                <Button size="sm" variant="secondary" onClick={async () => { try { await navigator.clipboard.writeText(window.location.href.split('#')[0] + '#report'); toast('보고서 링크를 복사했어요. 팀원·멘토와 나눠 보세요') } catch { toast('복사가 안 돼요. 주소창의 링크를 복사해 주세요') } }}><Link2 size={14} />링크 복사</Button>
              </div>
            </Card>
            <p className="rounded-2xl border border-line bg-white p-4 text-[13px] text-ink-3 leading-relaxed">AI 분석은 출발점이에요. 인터뷰 몇 명의 대답을 시장 전체의 구매율로 넓혀 읽지 않아요. 보고서 숫자와 인터뷰 결과는 따로 보여 드려요.</p>
          </aside>
        ) : null}
      </div>
      {!done && <div className="lg:ml-[380px]"><Footnote /></div>}
      {done && <Footnote>화면 속 프로젝트·인물·숫자·출처는 시연용 예시입니다.</Footnote>}
    </TeamShell>
  )
}

function Progress({ phase }: { phase: number }) {
  const steps = [
    { t: '시장 정의 읽기', d: <>시흥시 정왕동 대학가 · <b>20~39세 1인 가구</b> · 혼자 먹는 끼니 · 직접 구매 · 미나리 도시락</> },
    { t: '통계 자료 찾기', d: <div className="space-y-1.5"><p className="flex justify-between gap-2"><span>경기도 20~39세 1인 가구 <SourceTag kind="data" /></span><b className="num">610,000가구</b></p><p className="flex justify-between gap-2"><span>시흥시 20~39세 1인 가구 <SourceTag kind="data" /></span><b className="num">34,000가구</b></p></div> },
    { t: '정왕동 대학가 가구 수 추정', d: <><p className="flex flex-wrap items-center gap-1.5"><span className="px-2 py-1 rounded bg-white/15">정왕동 1인 가구</span>×<span className="px-2 py-1 rounded bg-white/15">반경 2km 면적 비율</span>=<span className="px-2 py-1 rounded border border-white/60">약 9,000가구</span></p><p className="text-[12px] text-brand-100 mt-2">정확한 통계가 없어 면적 비율로 나눠요. 결과는 <b className="text-white">AI 추정</b>으로 표시돼요.</p></> },
    { t: '가격대 조사', d: '편의점 도시락·샐러드 가격 비교' },
    { t: '인터뷰 질문과 검증 가설 만들기', d: '가정마다 확인할 질문 하나씩' },
  ]
  const pct = Math.min(100, (phase / 5) * 100)
  return (
    <div className="space-y-4">
      <section className="rounded-2xl bg-brand-600 text-white p-5 sm:p-6">
        <div className="flex justify-between items-end"><p className="text-[20px] font-extrabold">5단계 중 {Math.min(5, phase + 1)}단계</p><p className="text-[12px] text-brand-100">찾은 출처 {phase >= 2 ? 2 : 0}개 · 끝난 계산 {Math.max(0, phase - 1)}개</p></div>
        <div className="h-1.5 rounded-full bg-white/20 mt-3"><div className="h-1.5 rounded-full bg-white transition-all duration-700" style={{ width: pct + '%' }} /></div>
        <ol className="mt-6 space-y-4">
          {steps.map((s, i) => {
            const st = i < phase ? 'done' : i === phase ? 'now' : 'todo'
            return (
              <li key={s.t} className="flex gap-3">
                <span className="mt-0.5 shrink-0">{st === 'done' ? <span className="w-6 h-6 rounded-full bg-white text-brand-700 flex items-center justify-center"><Check size={14} strokeWidth={3} /></span> : st === 'now' ? <Loader2 size={24} className="animate-spin" /> : <CircleDashed size={24} className="text-white/40" />}</span>
                <div className="flex-1">
                  <p className={cx('font-bold text-[15px]', st === 'todo' && 'text-white/50')}>{s.t} <span className="text-[12px] font-medium text-brand-100 ml-1">{st === 'done' ? '끝' : st === 'now' ? '지금 하는 중' : '다음'}</span></p>
                  {st !== 'todo' && <div className="mt-2 rounded-xl bg-white/10 p-3 text-[13px] leading-relaxed">{s.d}</div>}
                </div>
              </li>
            )
          })}
        </ol>
      </section>
      <Card className="p-5">
        <p className="font-bold flex items-center gap-2"><Lock size={15} className="text-brand-600" />AI가 바꾸지 않는 값</p>
        <div className="flex flex-wrap gap-1.5 mt-3"><Badge tone="amber">한 끼 11,000원</Badge><Badge tone="amber">월 2회</Badge><Badge tone="amber">1년 차 점유 4%</Badge></div>
        <p className="text-[13px] text-ink-3 mt-3">내가 넣은 가정은 그대로 쓰고, 보고서에서도 따로 표시해요. 시장 가설 화면에서 바꾸면 다시 계산돼요.</p>
      </Card>
    </div>
  )
}

function RSection({ id, n, title, desc, children, pending, last }: { id: string; n: number; title: string; desc?: string; children: React.ReactNode; pending?: boolean; last?: boolean }) {
  return (
    <section id={id} className={cx('p-6 sm:p-8 scroll-mt-28', !last && 'border-b border-line')}>
      <h2 className="text-[19px] font-bold"><span className="text-brand-600 mr-2">{n}</span>{title}</h2>
      {pending ? (
        <div className="mt-4 space-y-2.5"><div className="h-3 w-4/5 skeleton" /><div className="h-3 w-3/5 skeleton" /><div className="h-20 w-full skeleton mt-4" /></div>
      ) : (
        <div className="rise">
          {desc && <p className="text-[14px] text-ink-2 mt-2 mb-5 leading-relaxed max-w-[680px]">{desc}</p>}
          {!desc && <div className="h-4" />}
          {children}
        </div>
      )}
    </section>
  )
}

/* ───────── CV-07 인터뷰 참여자 모집 및 예약 ───────── */
const CANDS = [
  { n: 1, who: '26세 직장인', where: '정왕동 · 1인 가구 2년', a: ['도시락·간편식 6회', '편의점', '8,000원 안팎'], times: ['12/1(화) 19:00', '12/2(수) 12:00', '12/3(목) 19:00'] },
  { n: 2, who: '24세 대학생 자취', where: '정왕동 · 1인 가구 1년', a: ['도시락·간편식 5회', '배달앱', '12,000원 안팎'], times: ['12/1(화) 13:00', '12/4(금) 18:00'] },
  { n: 3, who: '33세 교대 근무', where: '배곧동 · 1인 가구 4년', a: ['도시락·간편식 8회', '편의점', '7,000원 안팎'], times: ['12/2(수) 10:00', '12/3(목) 10:00'] },
]
export function Recruit() {
  const { go } = useRouter()
  const [pick, setPick] = useState<{ c: number; t: string } | null>({ c: 1, t: '12/1(화) 19:00' })
  const [booked, setBooked] = useState<number | null>(null)
  const [cond, setCond] = useState<Cond>(DEFAULT_COND)
  const [editing, setEditing] = useState(false)
  const counts = condCounts(cond)
  const statusBadge: Record<string, [string, 'brand' | 'amber' | 'gray' | 'mint']> = { paid: ['보상 지급 완료', 'brand'], due: ['보상 지급 예정', 'amber'], booked: ['예약 확정', 'gray'], recruiting: ['모집 중', 'amber'] }
  return (
    <TeamShell tab="recruit">
      <PageHead eyebrow="조건에 맞는 동네 고객을 모으고, 예약과 보상까지 이어서 관리해요" title="고객 인터뷰"
        right={<><Button variant="secondary" onClick={() => setEditing(true)}>모집 조건 고치기</Button><Button onClick={() => go('checkout')}>인터뷰 1회 추가 · 24,900원</Button></>} />
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-4">
        <Card className="p-3">
          <div className="flex items-center justify-between px-2 py-1.5"><p className="text-[13px] font-semibold flex items-center gap-1.5"><MapPin size={15} className="text-brand-600" />모집 범위 · 정왕동 반경 2km와 배곧동 <ExampleBadge /></p></div>
          <AreaMap className="aspect-[4/3]" showCandidates />
          <div className="px-2 pt-3 pb-1 flex justify-between items-center"><MapLegend /><span className="text-[12px] text-ink-3 flex items-center gap-1.5"><i className="w-2 h-2 rounded-full bg-brand-400" />지원 후보</span></div>
        </Card>
        <Card className="p-5 sm:p-6">
          <CardHead title="모집 조건" right="보고서의 시장 정의에서 가져왔어요" />
          <div className="grid grid-cols-2 gap-2.5">
            {condRows(cond).map(([k, v]) => (
              <div key={k} className="rounded-xl bg-canvas p-3.5"><p className="text-[12px] text-ink-3">{k}</p><p className="text-[14px] font-bold mt-0.5">{v}</p></div>
            ))}
          </div>
          <div className="grid grid-cols-3 mt-4 rounded-xl border border-line overflow-hidden">
            <div className="p-4"><p className="text-[28px] font-extrabold num">23<span className="text-[15px]">명</span></p><p className="text-[12px] text-ink-3">지원</p></div>
            <div className="p-4 border-x border-line"><p className="text-[28px] font-extrabold num">{counts.match}<span className="text-[15px]">명</span></p><p className="text-[12px] text-ink-3">조건 4개 모두 충족</p></div>
            <div className="p-4 bg-brand-600 text-white"><p className="text-[28px] font-extrabold num">{counts.cand}<span className="text-[15px]">명</span></p><p className="text-[12px] text-brand-100">F 자리 후보</p></div>
          </div>
          <p className="flex justify-between items-center text-[13px] text-ink-3 mt-3">인터뷰 3회 상품 2개 · 6회 중 5회 예약 <Badge tone="brand">1회 남음</Badge></p>
        </Card>
      </div>

      <Card className="p-5 sm:p-6 mt-4">
        <CardHead title="인터뷰 6회" right="예약·완료·보상을 한 줄로 봐요" />
        <div className="overflow-x-auto no-scrollbar -mx-2 px-2">
          <ol className="relative grid grid-cols-6 min-w-[720px]">
            <span className="absolute left-[8%] right-[8%] top-5 h-0.5 bg-line-2" />
            {PEOPLE.map((p) => {
              const [label, tone] = statusBadge[p.status]
              const filled = p.status === 'paid' || p.status === 'due'
              const isF = p.id === 'F' && booked
              return (
                <li key={p.id} className="relative flex flex-col items-center text-center px-1">
                  <span className={cx('w-10 h-10 rounded-full flex items-center justify-center font-bold text-[15px] z-10', filled ? 'bg-brand-600 text-white' : p.status === 'booked' || isF ? 'bg-white border-2 border-brand-600 text-brand-700' : 'bg-white border-2 border-dashed border-ink-4 text-ink-3')}>{p.id}</span>
                  <p className="text-[14px] font-bold mt-2">{isF ? '12/1(화) 19:00' : p.date}</p>
                  <p className="text-[12px] text-ink-3">{isF ? '26세 직장인' : p.age} {isF ? '' : p.job}</p>
                  <p className="text-[12px] text-ink-3 mb-2">{isF ? '정왕동 · 화상' : [p.town, p.mode].filter(Boolean).join(' · ')}</p>
                  <Badge tone={isF ? 'gray' : tone}>{isF ? '예약 확정' : label}</Badge>
                </li>
              )
            })}
          </ol>
        </div>
      </Card>

      <div className="flex items-end justify-between mt-8 mb-3">
        <h2 className="text-[18px] font-bold">F 자리 후보 3명</h2>
        <p className="text-[13px] text-ink-3">사전 답변을 보고 가능한 시간을 골라 예약해요</p>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {CANDS.map((c) => {
          const sel = pick?.c === c.n
          return (
            <Card key={c.n} className={cx('p-5 transition-shadow', sel && 'ring-2 ring-brand-600 border-brand-600')}>
              <div className="flex items-start gap-3">
                <Avatar label={'후' + c.n} tone={sel ? 'solid' : 'gray'} size={36} />
                <div className="flex-1"><p className="font-bold">{c.who}</p><p className="text-[12px] text-ink-3">{c.where}</p></div>
                <div className="text-right"><p className="text-brand-700 font-extrabold">4/4</p><p className="text-[11px] text-ink-3">조건 충족</p></div>
              </div>
              <dl className="mt-4 space-y-1.5 text-[13px]">
                {['한 달 구매', '주로 사는 곳', '한 끼에 쓰는 돈'].map((k, i) => <div key={k} className="flex justify-between"><dt className="text-ink-3">{k}</dt><dd className="font-semibold">{c.a[i]}</dd></div>)}
              </dl>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {c.times.map((t) => (
                  <button key={t} type="button" onClick={() => setPick({ c: c.n, t })} className={cx('h-9 px-2.5 rounded-lg text-[12px] font-semibold border', sel && pick?.t === t ? 'bg-ink text-white border-ink' : 'border-line-2 text-ink-2 hover:border-brand-400')}>{t}</button>
                ))}
              </div>
              <Button full className="mt-4" variant={sel ? 'primary' : 'secondary'} disabled={booked !== null}
                onClick={() => { if (!sel) { setPick({ c: c.n, t: c.times[0] }); return } setBooked(c.n); toast(`참여자 F · ${pick!.t} 예약을 확정했어요`) }}>
                {booked === c.n ? <><Check size={16} />예약됨</> : sel ? `${pick!.t}으로 예약` : '이 후보로 예약'}
              </Button>
            </Card>
          )
        })}
      </div>
      <Footnote>화면 속 프로젝트·참여자·조건·숫자는 시연용 예시입니다. 창업팀에는 참여자 이름 대신 번호와 나이대·동네·사전 답변만 보여요.</Footnote>
      <CondModal open={editing} value={cond} onClose={() => setEditing(false)} onSave={(c) => { setCond(c); setEditing(false); toast(`모집 조건을 바꿨어요 · 조건을 모두 충족하는 지원자 ${condCounts(c).match}명`) }} />
    </TeamShell>
  )
}

/* ───────── 모집 조건 고치기 ───────── */
type Cond = { towns: string[]; ageFrom: number; ageTo: number; household: string; buys: number; places: string[] }
const DEFAULT_COND: Cond = { towns: ['정왕동', '배곧동'], ageFrom: 20, ageTo: 39, household: '1인 가구', buys: 4, places: ['편의점', '배달앱'] }
const TOWNS = ['정왕동', '배곧동', '월곶동', '능곡동', '은행동']
const PLACES = ['편의점', '배달앱', '학식', '마트', '반찬가게']

function condRows(c: Cond): [string, string][] {
  return [
    ['지역', `${c.towns.join('·') || '지역 무관'} 거주`],
    ['고객 유형', `${c.ageFrom}~${c.ageTo}세 ${c.household}`],
    ['구매 경험', `최근 한 달 도시락·간편식 ${c.buys}회 이상`],
    ['이용 장소', c.places.length ? `주로 ${c.places.join('·')}` : '장소 무관'],
  ]
}
/** 시연용: 조건이 넓어질수록 충족 인원이 늘어나는 단순 계산 */
function condCounts(c: Cond) {
  const town = c.towns.length ? Math.min(1, 0.55 + c.towns.length * 0.18) : 1
  const age = Math.min(1, (c.ageTo - c.ageFrom + 1) / 20)
  const hh = c.household === '가구 무관' ? 1 : c.household === '1인 가구' ? 0.75 : 0.6
  const buy = { 2: 1, 4: 0.75, 6: 0.5, 8: 0.3 }[c.buys] ?? 0.75
  const place = c.places.length ? Math.min(1, 0.45 + c.places.length * 0.2) : 1
  const match = Math.max(0, Math.round(23 * town * age * hh * buy * place * 0.9))
  return { match, cand: Math.min(match, Math.max(0, Math.round(match / 3))) }
}

function CondModal({ open, value, onClose, onSave }: { open: boolean; value: Cond; onClose: () => void; onSave: (c: Cond) => void }) {
  const [c, setC] = useState<Cond>(value)
  useEffect(() => { if (open) setC(value) }, [open, value])
  const toggle = (k: 'towns' | 'places', v: string) => setC((x) => ({ ...x, [k]: x[k].includes(v) ? x[k].filter((y) => y !== v) : [...x[k], v] }))
  const preview = condCounts(c)
  const ageBad = c.ageFrom > c.ageTo
  const sel = 'h-11 px-3 rounded-xl border border-line-2 bg-white text-[15px] focus:outline-none focus:border-brand-500'
  return (
    <Modal open={open} onClose={onClose} title="모집 조건 고치기">
      <div className="space-y-5">
        <div>
          <p className="text-[13px] font-semibold text-ink-2 mb-2">지역 <span className="font-normal text-ink-3">(여러 개 고를 수 있어요)</span></p>
          <div className="flex flex-wrap gap-2">{TOWNS.map((t) => <Chip key={t} active={c.towns.includes(t)} onClick={() => toggle('towns', t)}>{t}</Chip>)}</div>
        </div>
        <div>
          <p className="text-[13px] font-semibold text-ink-2 mb-2">고객 유형</p>
          <div className="flex flex-wrap items-center gap-2">
            <select aria-label="최소 나이" className={sel} value={c.ageFrom} onChange={(e) => setC({ ...c, ageFrom: +e.target.value })}>{[18, 20, 25, 30, 35, 40].map((n) => <option key={n} value={n}>{n}세</option>)}</select>
            <span className="text-ink-3">~</span>
            <select aria-label="최대 나이" className={sel} value={c.ageTo} onChange={(e) => setC({ ...c, ageTo: +e.target.value })}>{[24, 29, 34, 39, 44, 49, 59].map((n) => <option key={n} value={n}>{n}세</option>)}</select>
            <select aria-label="가구 형태" className={sel} value={c.household} onChange={(e) => setC({ ...c, household: e.target.value })}>{['1인 가구', '2인 가구', '가구 무관'].map((n) => <option key={n}>{n}</option>)}</select>
          </div>
          {ageBad && <p className="text-[12px] text-coral-600 mt-1">최소 나이가 최대 나이보다 클 수 없어요</p>}
        </div>
        <div>
          <p className="text-[13px] font-semibold text-ink-2 mb-2">구매 경험 · 최근 한 달 도시락·간편식</p>
          <div className="flex flex-wrap gap-2">{[2, 4, 6, 8].map((n) => <Chip key={n} active={c.buys === n} onClick={() => setC({ ...c, buys: n })}>{n}회 이상</Chip>)}</div>
        </div>
        <div>
          <p className="text-[13px] font-semibold text-ink-2 mb-2">이용 장소 <span className="font-normal text-ink-3">(여러 개 고를 수 있어요)</span></p>
          <div className="flex flex-wrap gap-2">{PLACES.map((t) => <Chip key={t} active={c.places.includes(t)} onClick={() => toggle('places', t)}>{t}</Chip>)}</div>
        </div>
        <div className="rounded-xl bg-brand-50 p-4 text-[14px] text-brand-900 flex justify-between items-center">
          <span>지금 지원자 23명 중 조건을 모두 충족</span><b className="text-[20px] num">{preview.match}명</b>
        </div>
        <p className="text-[12px] text-ink-3">조건을 너무 좁히면 모집이 늦어지고, 너무 넓히면 검증하려는 고객과 멀어져요. 이미 예약된 인터뷰는 바뀌지 않아요.</p>
        <div className="flex justify-between gap-2">
          <Button variant="ghost" onClick={() => setC(DEFAULT_COND)}>처음 조건으로</Button>
          <div className="flex gap-2"><Button variant="secondary" onClick={onClose}>취소</Button><Button disabled={ageBad} onClick={() => onSave(c)}>조건 저장</Button></div>
        </div>
      </div>
    </Modal>
  )
}
