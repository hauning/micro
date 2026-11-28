import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, AudioLines, Check, CheckCircle2, Mic, MicOff, Plus, Sparkles, Video, VideoOff } from 'lucide-react'
import { useRouter } from '../router'
import { NotifList, TeamShell } from '../shells'
import { PriceAxis, TugBar } from '../visuals'
import { Avatar, Badge, Button, Card, CardHead, Check2, Chip, ExampleBadge, Footnote, LogoMark, Modal, PageHead, Segmented, cx, inputCls, toast, won } from '../ui'
import { HYPS, PRICES, QUOTES } from '../data'

/* ───────── CV-08 인터뷰 화면 · 창업팀 ───────── */
const TRANSCRIPT = [
  { t: '14:03', who: '나', text: '지난주 평일 저녁에 한 끼로 쓴 돈은 얼마였나요?', q: 1 },
  { t: '14:04', who: 'E', text: '학식이 5,500원이라 보통 학식 먹고, 편의점 가면 7천 원쯤 써요. ', mark: { text: '11,000원이면 학식 두 번이라 부담돼요.', h: 1, side: 'con' as const } },
  { t: '14:07', who: '나', text: '같은 도시락을 다시 산 적이 있다면, 그 이유는 무엇이었나요?', q: 2 },
  { t: '14:08', who: 'E', text: '', mark: { text: '시험 기간엔 일주일에 두 번도 먹어요.', h: 2, side: 'pro' as const }, after: ' 고민 안 하고 고를 수 있어서요.' },
  { t: '14:11', who: '나', text: '마지막으로 도시락을 고를 때 무엇을 보고 골랐나요?', q: 3 },
  { t: '14:12', who: 'E', text: '미나리 향은 잘 모르겠어요. 채소 많은 게 제일 좋아요.', live: true },
]
export function InterviewTeam() {
  const { go } = useRouter()
  const [sec, setSec] = useState(12 * 60 + 8)
  const [mic, setMic] = useState(true)
  const [cam, setCam] = useState(true)
  const [ai, setAi] = useState<'open' | 'con' | 'pro' | 'none'>('open')
  const [askFollow, setAskFollow] = useState(false)
  const [memo, setMemo] = useState('학식 가격(5,500원)과 비교하는 사람이 많음. 가격 실험에서 9,900원 두 가지 비교해 보기.')
  const [end, setEnd] = useState(false)
  useEffect(() => { const t = setInterval(() => setSec((s) => s + 1), 1000); return () => clearInterval(t) }, [])
  const mm = String(Math.floor(sec / 60)).padStart(2, '0'), ss = String(sec % 60).padStart(2, '0')
  const h3 = { pro: 1, con: ai === 'con' ? 4 : 3 }
  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-40 bg-white border-b border-line">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">
          <LogoMark />
          <p className="text-[14px] font-bold truncate min-w-0"><span className="hidden md:inline">미나리 한 끼 · </span>참여자 E 인터뷰 <span className="hidden sm:inline"><ExampleBadge /></span></p>
          <span className="flex items-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-full bg-coral-50 text-coral-600 text-[13px] font-bold num shrink-0"><span className="w-2 h-2 rounded-full bg-coral-500 animate-pulse" /><span className="hidden sm:inline">진행</span> {mm}:{ss}</span>
          <span className="hidden lg:block text-[13px] text-ink-3">받아쓰기 켜짐 · 참여자 동의 14:00</span>
          <div className="ml-auto flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button type="button" aria-label={mic ? '마이크 끄기' : '마이크 켜기'} onClick={() => setMic(!mic)} className={cx('w-10 h-10 rounded-xl flex items-center justify-center', mic ? 'hover:bg-canvas' : 'bg-coral-50 text-coral-600')}>{mic ? <Mic size={18} /> : <MicOff size={18} />}</button>
            <button type="button" aria-label={cam ? '카메라 끄기' : '카메라 켜기'} onClick={() => setCam(!cam)} className={cx('w-10 h-10 rounded-xl flex items-center justify-center', cam ? 'hover:bg-canvas' : 'bg-coral-50 text-coral-600')}>{cam ? <Video size={18} /> : <VideoOff size={18} />}</button>
            <Button variant="coral" className="max-sm:h-10 max-sm:px-3" onClick={() => setEnd(true)}><span className="hidden sm:inline">인터뷰&nbsp;</span>마치기</Button>
          </div>
        </div>
      </header>
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5 grid xl:grid-cols-[1fr_380px] gap-4">
        <div className="space-y-4">
          <section className="relative rounded-2xl bg-gradient-to-br from-brand-800 to-brand-600 h-[300px] sm:h-auto sm:aspect-[16/8] overflow-hidden">
            <p className="absolute left-4 top-4 text-[12px] text-brand-100">참여자가 카메라를 끄고 목소리로 참여 중</p>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="relative">
                <span className="absolute inset-[-18px] rounded-full bg-white/25 pulse-ring" />
                <span className="absolute inset-[-8px] rounded-full bg-white/15" />
                <span className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white text-brand-700 text-[40px] font-extrabold flex items-center justify-center">E</span>
              </span>
            </div>
            <div className="absolute right-4 top-4 w-28 sm:w-40 aspect-video rounded-xl bg-brand-900/60 border border-white/20 flex flex-col items-center justify-center">
              {cam ? <Avatar label="한" tone="white" size={36} /> : <VideoOff size={20} className="text-white/60" />}
              <span className="text-[11px] text-white/80 mt-1">나 · 미나리 한 끼</span>
            </div>
            <div className="absolute inset-x-4 bottom-4 flex flex-col items-center gap-2">
              <p className="bg-ink/60 text-white text-[15px] sm:text-[17px] font-semibold px-4 py-2 rounded-xl text-center">“미나리 향은 잘 모르겠어요. 채소 많은 게 제일 좋아요.”</p>
              <p className="flex items-center gap-1.5 text-[12px] text-white/80"><AudioLines size={14} />참여자 E · 22세 대학생 · 정왕동 · 말하는 중</p>
            </div>
          </section>

          <Card className="p-0 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-line">
              <p className="font-bold shrink-0">받아쓰기</p><p className="hidden sm:block text-[12px] text-ink-3">말이 끝나면 AI가 가설과 연결해 보여 줘요 · 자동 저장</p>
            </div>
            <ul className="px-5 py-2 divide-y divide-line">
              {TRANSCRIPT.map((r, i) => (
                <li key={i} className="grid grid-cols-[44px_28px_1fr] gap-2 py-3 text-[14px] leading-relaxed">
                  <span className="text-ink-4 num text-[13px] pt-px">{r.t}</span>
                  <span className={cx('font-bold', r.who === 'E' ? 'text-brand-700' : 'text-ink-3')}>{r.who}</span>
                  <p>
                    {r.text}
                    {r.mark && <><span className={cx('underline decoration-2 underline-offset-4', r.mark.side === 'con' ? 'decoration-coral-400 bg-coral-50' : 'decoration-brand-400 bg-brand-50')}>{r.mark.text}</span>{r.after}<Badge tone={r.mark.side === 'con' ? 'coral' : 'brand'} className="ml-1.5">가설 {r.mark.h} {r.mark.side === 'con' ? '반대' : '지지'} · 기록됨</Badge></>}
                    {r.q && <Badge tone="gray" className="ml-1.5">질문 {r.q}</Badge>}
                    {r.live && ai === 'con' && <Badge tone="coral" className="ml-1.5">가설 3 반대 · 기록됨</Badge>}
                    {r.live && ai === 'open' && <span className="inline-block w-0.5 h-4 bg-brand-600 align-middle ml-0.5 animate-pulse" />}
                  </p>
                </li>
              ))}
              {askFollow && <li className="grid grid-cols-[44px_28px_1fr] gap-2 py-3 text-[14px] rise"><span className="text-ink-4 num text-[13px]">14:13</span><span className="font-bold text-ink-3">나</span><p>학식 대신 도시락을 사는 날은 언제예요? <Badge tone="brand" className="ml-1">AI 꼬리 질문</Badge></p></li>}
            </ul>
            {ai === 'open' && (
              <div className="mx-4 mb-4 rounded-xl bg-ink text-white p-3.5 flex flex-wrap items-center gap-3 rise">
                <Badge tone="white"><Sparkles size={12} />AI 제안</Badge>
                <div className="flex-1 min-w-[200px]">
                  <p className="text-[14px] font-semibold">가설 3 ‘고르는 이유는 미나리 향’에 반대하는 말 같아요</p>
                  <p className="text-[12px] text-white/60">고른 이유로 향 대신 채소 양을 말했어요</p>
                </div>
                <div className="flex gap-1.5">
                  <Button size="sm" variant="coral" onClick={() => { setAi('con'); toast('가설 3 반대 근거로 기록했어요') }}>반대로 기록</Button>
                  <Button size="sm" variant="outlineWhite" onClick={() => setAi('pro')}>지지</Button>
                  <Button size="sm" variant="outlineWhite" onClick={() => setAi('none')}>근거 아님</Button>
                </div>
              </div>
            )}
          </Card>
        </div>

        <aside className="space-y-4">
          <Card className="p-5">
            <CardHead title="질문 순서" right="3 / 4" />
            <ol className="space-y-2">
              {[...HYPS.map((h) => h.q), '이 도시락 사진을 보면 얼마면 사겠어요?'].map((q, i) => (
                <li key={i} className={cx('flex gap-2.5 text-[14px] rounded-xl', i === 2 ? 'bg-brand-50 p-3' : 'px-3 py-1.5', i < 2 && 'text-ink-4')}>
                  <span className={cx('w-6 h-6 rounded-md flex items-center justify-center text-[12px] font-bold shrink-0', i < 2 ? 'bg-[#EEF2F7]' : i === 2 ? 'bg-brand-600 text-white' : 'border border-line-2')}>{i < 2 ? <Check size={13} /> : i + 1}</span>
                  <div className="flex-1">
                    <p className={cx(i === 2 && 'font-bold')}>{q}</p>
                    {i === 2 && (
                      <div className="mt-3 rounded-lg bg-white p-3 border border-brand-100">
                        <p className="text-[12px] text-brand-700 font-semibold flex items-center gap-1"><Sparkles size={12} />AI 꼬리 질문 · ‘학식’이 두 번 나왔어요</p>
                        <p className="text-[14px] font-semibold mt-1">“학식 대신 도시락을 사는 날은 언제예요?”</p>
                        <Button size="sm" className="mt-2" disabled={askFollow} onClick={() => setAskFollow(true)}>{askFollow ? '질문했어요' : '이 질문 바로 하기'}</Button>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Card>
          <Card className="p-5">
            <CardHead title="가설 저울" right="이번 인터뷰 반영 중" />
            {[{ ...HYPS[0], pro: 2, con: 3, d: '반대 +1' }, { ...HYPS[1], pro: 4, con: 1, d: '지지 +1' }, { ...HYPS[2], ...h3, d: ai === 'con' ? '반대 +1' : '기록 대기' }].map((h) => (
              <div key={h.id} className="py-2.5">
                <div className="flex justify-between text-[13px] mb-1"><span className="font-semibold truncate pr-2">{h.id} · {h.text}</span><span className={cx('shrink-0 font-semibold text-[12px]', h.d.startsWith('반대') ? 'text-coral-600' : h.d.startsWith('지지') ? 'text-brand-700' : 'text-ink-4')}>{h.d}</span></div>
                <TugBar pro={h.pro} con={h.con} />
                <p className="text-[12px] text-ink-3">지지 {h.pro} · 반대 {h.con}</p>
              </div>
            ))}
          </Card>
          <Card className="p-5">
            <CardHead title="내 메모" right="참여자에게 보이지 않아요" />
            <textarea aria-label="내 메모" value={memo} onChange={(e) => setMemo(e.target.value)} rows={3} className="w-full rounded-xl border border-line-2 p-3 text-[15px] focus:outline-none focus:border-brand-500 resize-none" />
          </Card>
        </aside>
      </main>
      <p className="max-w-[1400px] mx-auto px-6 pb-8 text-[12px] text-ink-4">화면 속 프로젝트·참여자·대화는 시연용 예시입니다. 받아쓰기는 참여자가 동의한 경우에만 켜져요.</p>
      <Modal open={end} onClose={() => setEnd(false)} title="인터뷰를 마칠까요?">
        <p className="text-[14px] text-ink-2">받아쓰기 {mm}분 분량이 저장돼요. AI가 근거를 찾아 정리 확인 화면으로 넘겨 드려요.</p>
        <div className="flex justify-end gap-2 mt-6"><Button variant="secondary" onClick={() => setEnd(false)}>계속하기</Button><Button variant="coral" onClick={() => go('review')}>마치고 정리하기</Button></div>
      </Modal>
    </div>
  )
}

/* ───────── CV-10 인터뷰 정리 확인 ───────── */
type Ev = { n: number; t: string; h: number; hl: string; text: string; ai: 'pro' | 'con' | 'none'; by: string; state: 'ok' | 'edited' | 'wait'; note?: string }
const EVS: Ev[] = [
  { n: 1, t: '14:04', h: 1, hl: '가격', text: '11,000원이면 학식 두 번이라 부담돼요.', ai: 'con', by: 'AI 확신 높음', state: 'ok' },
  { n: 2, t: '14:04', h: 1, hl: '가격', text: '9,900원이면 시험 기간엔 살 것 같아요.', ai: 'con', by: 'AI는 지지로 제안', state: 'edited', note: '고친 이유 · 11,000원이 아니라 9,900원 이야기라 가설 1의 근거가 아니에요. 다음 실험 ‘가격 나눠 보기’ 메모로 옮겼어요.' },
  { n: 3, t: '14:08', h: 2, hl: '빈도', text: '시험 기간엔 일주일에 두 번도 먹어요.', ai: 'pro', by: 'AI 확신 높음', state: 'ok' },
  { n: 4, t: '14:12', h: 3, hl: '고르는 이유', text: '미나리 향은 잘 모르겠어요. 채소 많은 게 제일 좋아요.', ai: 'con', by: '인터뷰 중 기록', state: 'ok' },
  { n: 5, t: '14:20', h: 1, hl: '가격', text: '양이 많아 보이면 10,000원까지는 낼 것 같아요.', ai: 'pro', by: 'AI 확신 낮음', state: 'wait', note: '같은 참여자의 근거는 가설마다 한 번만 세요. E는 이미 가설 1에 반대로 기록돼 있어 숫자는 바뀌지 않아요.' },
]
export function Review() {
  const { go } = useRouter()
  const [evs, setEvs] = useState(EVS.map((e) => ({ ...e, pick: e.state === 'edited' ? 'none' as const : e.ai })))
  const [active, setActive] = useState(2)
  const [fullOpen, setFullOpen] = useState(false)
  const [pickOpen, setPickOpen] = useState(false)
  const waiting = evs.filter((e) => e.state === 'wait').length
  const set = (n: number, pick: 'pro' | 'con' | 'none') => setEvs((v) => v.map((e) => (e.n === n ? { ...e, pick, state: e.state === 'wait' ? 'ok' : e.ai === pick ? e.state : 'edited' } : e)))
  const lines = [
    ['14:03', '나', '지난주 평일 저녁에 한 끼로 쓴 돈은 얼마였나요?'],
    ['14:04', 'E', '학식이 5,500원이라 보통 학식 먹고, 편의점 가면 7천 원쯤 써요. ', 1, ' ', 2],
    ['14:07', '나', '같은 도시락을 다시 산 적이 있다면, 그 이유는 무엇이었나요?'],
    ['14:08', 'E', '', 3, ' 고민 안 하고 고를 수 있어서요.'],
    ['14:11', '나', '마지막으로 도시락을 고를 때 무엇을 보고 골랐나요?'],
    ['14:12', 'E', '', 4, ' 편의점 건 고기만 많아서요.'],
    ['14:15', '나', '학식 대신 도시락을 사는 날은 언제예요?'],
    ['14:16', 'E', '시험 기간이요. 학식 줄이 너무 길어서 그냥 사서 도서관 가요.'],
    ['14:19', '나', '이 도시락 사진을 보면 얼마면 사겠어요?'],
    ['14:20', 'E', '', 5],
  ] as (string | number)[][]
  const addEvidence = (t: string, text: string, h: number, side: 'pro' | 'con') => {
    const n = evs.length + 1
    setEvs((v) => [...v, { n, t, h, hl: HYPS[h - 1].short, text, ai: side, by: '내가 추가', state: 'ok' as const, pick: side }])
    setActive(n); setPickOpen(false); toast(`가설 ${h} ${side === 'pro' ? '지지' : '반대'} 근거로 추가했어요`)
  }
  const plain = (l: (string | number)[]) => l.slice(2).map((p) => (typeof p === 'string' ? p : evs.find((x) => x.n === p)?.text ?? '')).join('')
  return (
    <TeamShell tab="recruit">
      <PageHead eyebrow="11/28(토) 14:00~14:26 · 화상 · 받아쓰기 3,412자" title="참여자 E 인터뷰 정리" right={<Button variant="secondary" onClick={() => setFullOpen(true)}>받아쓰기 전체 보기</Button>} />
      <section className="rounded-2xl bg-brand-600 text-white p-5 sm:p-6 grid lg:grid-cols-[1fr_auto] gap-5 items-center">
        <div><p className="text-[13px] text-brand-100">AI가 받아쓰기에서 근거 5개를 찾았어요{evs.length > 5 && ` · 직접 추가 ${evs.length - 5}개`}</p><p className="text-[20px] sm:text-[22px] font-extrabold mt-1">{waiting ? '3개는 맞고, 1개는 고쳤고, 1개는 확인을 기다려요' : `근거 ${evs.length}개를 모두 확인했어요`}</p></div>
        <div className="grid grid-cols-3 gap-2 sm:gap-6">
          {[['가설 1 · 가격', '2 : 2', '2 : 3', '반대 +1'], ['가설 2 · 빈도', '3 : 1', '4 : 1', '지지 +1'], ['가설 3 · 이유', '1 : 3', '1 : 4', '반대 +1']].map(([l, a, b, d]) => (
            <div key={l} className="sm:border-l sm:border-white/20 sm:pl-5"><p className="text-[12px] text-brand-100">{l}</p><p className="font-extrabold num text-[15px] sm:text-[20px] whitespace-nowrap">{a} <span className="text-brand-200">→</span> {b}</p><p className={cx('text-[12px] font-semibold', d.startsWith('반대') ? 'text-coral-100' : 'text-brand-100')}>{d}</p></div>
          ))}
        </div>
      </section>

      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-4 mt-4 pb-28">
        <Card className="p-0 overflow-hidden self-start">
          <div className="flex justify-between px-5 py-3.5 border-b border-line"><p className="font-bold">받아쓰기</p><p className="text-[12px] text-ink-3">표시된 말이 오른쪽 근거와 이어져요</p></div>
          <ul className="px-5 py-1 divide-y divide-line">
            {lines.map((l, i) => (
              <li key={i} className="grid grid-cols-[44px_24px_1fr] gap-2 py-3 text-[14px] leading-relaxed">
                <span className="text-ink-4 num text-[13px]">{l[0]}</span><span className={cx('font-bold', l[1] === 'E' ? 'text-brand-700' : 'text-ink-3')}>{l[1]}</span>
                <p>{l.slice(2).map((p, j) => {
                  if (typeof p === 'string') return <span key={j}>{p}</span>
                  const e = evs.find((x) => x.n === p)!
                  return (
                    <button key={j} type="button" onClick={() => setActive(p)} className={cx('text-left rounded px-0.5 underline decoration-2 underline-offset-4', e.pick === 'con' ? 'bg-coral-50 decoration-coral-400' : e.pick === 'pro' ? 'bg-brand-50 decoration-brand-400' : 'bg-[#EEF2F7] decoration-ink-4', e.state === 'wait' && 'bg-amber2-50 decoration-amber2-500', active === p && 'ring-2 ring-brand-600')}>
                      {e.text}<sup className="ml-0.5 text-[10px] font-bold">{p}</sup>
                    </button>
                  )
                })}</p>
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-3">
          <div className="flex justify-between items-end"><p className="font-bold">AI가 찾은 근거</p><p className="text-[12px] text-ink-3">맞는지 확인해 주세요</p></div>
          {evs.map((e) => (
            <div key={e.n} onClick={() => setActive(e.n)} className={cx('rounded-2xl bg-white border p-4 cursor-pointer transition-shadow', e.state === 'wait' ? 'border-amber2-500 ring-1 ring-amber2-500' : active === e.n ? 'border-brand-600 ring-1 ring-brand-600' : 'border-line shadow-card')}>
              <div className="flex items-center justify-between text-[12px] text-ink-3">
                <span className="flex items-center gap-2"><span className="w-5 h-5 rounded bg-ink text-white text-[11px] font-bold flex items-center justify-center">{e.n}</span>{e.t} · 가설 {e.h} · {e.hl}</span>
                <span>{e.state === 'edited' ? '내가 고침' : e.by}</span>
              </div>
              <p className="font-bold text-[15px] mt-2">“{e.text}”</p>
              <div className="flex items-center gap-1.5 mt-3">
                {(['pro', 'con', 'none'] as const).map((k) => (
                  <button key={k} type="button" onClick={(ev) => { ev.stopPropagation(); set(e.n, k) }}
                    className={cx('h-8 px-3 rounded-lg text-[13px] font-semibold border', e.pick === k ? (k === 'pro' ? 'bg-brand-600 text-white border-brand-600' : k === 'con' ? 'bg-coral-500 text-white border-coral-500' : 'bg-ink text-white border-ink') : 'border-line-2 text-ink-2')}>
                    {k === 'pro' ? '지지' : k === 'con' ? '반대' : '근거 아님'}
                  </button>
                ))}
                <span className={cx('ml-auto text-[12px] font-semibold', e.state === 'wait' ? 'text-amber2-700' : 'text-brand-700')}>{e.state === 'wait' ? '확인 대기' : e.state === 'edited' ? '내가 고침' : '확인함'}</span>
              </div>
              {e.note && <p className="mt-3 rounded-lg bg-canvas p-3 text-[12px] text-ink-2 leading-relaxed">{e.note}</p>}
            </div>
          ))}
          <div className="rounded-2xl border border-dashed border-line-2 p-4 flex items-center justify-between gap-3">
            <p className="text-[14px] text-ink-3">AI가 놓친 말이 있나요?</p>
            <Button size="sm" variant="secondary" onClick={() => setPickOpen(true)}><Plus size={14} />받아쓰기에서 직접 고르기</Button>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 inset-x-0 z-30 bg-white border-t border-line">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-3">
          <p className="text-[13px] sm:text-[14px] flex-1 min-w-[220px]"><b>{waiting ? `확인 대기 ${waiting}개가 남았어요.` : `근거 ${evs.length}개를 확인했어요.`}</b> <span className="text-ink-3">끝내면 검증 결과에 반영되고, 참여자 E에게 보상이 지급돼요.</span></p>
          <Button variant="secondary" onClick={() => go('projects')}>나중에 하기</Button>
          <Button disabled={waiting > 0} onClick={() => { toast('검증 결과에 반영하고 보상을 지급했어요'); go('results') }}>정리 끝내고 반영하기</Button>
        </div>
      </div>

      <Modal open={fullOpen} onClose={() => setFullOpen(false)} title="받아쓰기 전체">
        <p className="text-[13px] text-ink-3 mb-3">11/28(토) 14:00~14:26 · 참여자 E · 받아쓰기 동의 14:00</p>
        <ul className="divide-y divide-line">
          {[...lines, ['14:23', '나', '마지막으로 하고 싶은 말이 있나요?'], ['14:24', 'E', '채소 많은 도시락이 학교 앞에 있으면 진짜 자주 살 것 같아요.'], ['14:26', '나', '오늘 이야기 정말 고마워요. 보상은 정리가 끝나면 바로 보내 드릴게요.']].map((l, i) => (
            <li key={i} className="grid grid-cols-[44px_24px_1fr] gap-2 py-2.5 text-[14px] leading-relaxed">
              <span className="text-ink-4 num text-[13px]">{l[0]}</span><span className={cx('font-bold', l[1] === 'E' ? 'text-brand-700' : 'text-ink-3')}>{l[1]}</span><p>{plain(l)}</p>
            </li>
          ))}
        </ul>
        <p className="text-[12px] text-ink-4 mt-4">시연용 예시 대화예요.</p>
      </Modal>
      <PickModal open={pickOpen} onClose={() => setPickOpen(false)} onAdd={addEvidence} />
    </TeamShell>
  )
}

/* ───────── CV-11 검증 결과 및 후속 실험 ───────── */
export function Results() {
  const { go } = useRouter()
  const [filter, setFilter] = useState<'all' | '1' | '3'>('all')
  const [exps, setExps] = useState<Exp[]>(INIT_EXPS)
  const [adding, setAdding] = useState(false)
  const qs = QUOTES.filter((q) => filter === 'all' || String(q.h) === filter)
  return (
    <TeamShell tab="results">
      <PageHead eyebrow="시장 분석과 인터뷰 대답을 같은 가설에 모았어요 · 인터뷰 4명 기준" title="검증 결과"
        right={<><Button variant="secondary" onClick={() => setAdding(true)}><Plus size={15} />다음 실험 추가</Button><Button onClick={() => go('expert')}>전문가 자문 신청</Button></>} />
      <section className="rounded-2xl bg-white border border-line shadow-card p-5 sm:p-7">
        <div className="flex justify-between items-end mb-2"><h2 className="text-[18px] font-bold">가설 3개, 어느 쪽으로 기울었나</h2><p className="text-[12px] text-ink-3 hidden sm:block">지지는 왼쪽, 반대는 오른쪽으로 당겨요</p></div>
        {HYPS.map((h) => (
          <div key={h.id} className="grid md:grid-cols-[240px_1fr_220px] gap-3 md:gap-8 items-center py-5 border-t border-line first-of-type:border-0">
            <div><p className="text-[12px] text-ink-3">가설 {h.id} · {h.short}</p><p className="font-bold">{h.text}</p></div>
            <div>
              <div className="flex justify-between text-[12px] font-semibold mb-0.5"><span className="text-brand-700">지지 {h.pro}</span><span className="text-coral-600">반대 {h.con}</span></div>
              <TugBar pro={h.pro} con={h.con} />
            </div>
            <div><p className={cx('font-bold', h.pro > h.con ? 'text-brand-700' : h.con > h.pro ? 'text-coral-600' : 'text-ink')}>{h.lean}</p><p className="text-[13px] text-ink-3">{h.leanNote}</p></div>
          </div>
        ))}
      </section>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-4 mt-4">
        <Card className="p-5 sm:p-6 self-start">
          <CardHead title="인터뷰에서 나온 말" right={<Segmented size="sm" value={filter} onChange={setFilter} options={[{ v: 'all', label: '전체' }, { v: '1', label: '가설 1' }, { v: '3', label: '가설 3' }]} />} />
          {[1, 3].filter((h) => filter === 'all' || String(h) === filter).map((h) => (
            <div key={h} className="mb-3">
              <p className="text-[13px] font-semibold text-ink-3 mb-1">가설 {h} · {h === 1 ? '가격' : '고르는 이유'}</p>
              {qs.filter((q) => q.h === h).map((q, i) => (
                <div key={i} className="flex gap-3 py-3 border-b border-line last:border-0">
                  <Avatar label={q.who} tone={q.side === 'con' ? 'coral' : 'brand'} size={30} />
                  <div className="flex-1"><p className="text-[14px] font-semibold">“{q.text}”</p><p className="text-[12px] text-ink-3 mt-0.5">{q.meta} · {q.when}</p></div>
                  <Badge tone={q.side === 'con' ? 'coral' : 'brand'}>{q.side === 'con' ? '반대' : '지지'}</Badge>
                </div>
              ))}
            </div>
          ))}
        </Card>
        <div className="space-y-4">
          <Card className="p-5 sm:p-6">
            <CardHead title="내 가정과 인터뷰 비교" right="한 끼 가격" />
            <PriceAxis min={4000} max={14000} mine={11000} ranges={[]} marks={[{ at: 7000, label: 'B' }, { at: 8500, label: 'D' }, { at: 9500, label: 'A' }, { at: 12000, label: 'C' }]} />
            <p className="text-[14px] text-ink-2 mt-2">네 명이 지난주에 한 끼로 쓴 돈은 6,500~12,500원 사이였어요. 11,000원보다 많이 쓴 사람은 한 명이에요.</p>
            <p className="mt-4 rounded-xl bg-amber2-50 text-amber2-700 text-[13px] p-3.5 leading-relaxed">보고서의 시장 규모는 통계와 가정으로 계산했고, 인터뷰는 네 사람의 대답이에요. 둘을 같은 숫자로 비교하지 않아요.</p>
          </Card>
          <Card className="p-5 sm:p-6">
            <CardHead title={`다음 실험 ${exps.length}개`} right="11/28 정함" />
            {exps.map((x, i) => (
              <div key={x.t + i} className="flex gap-3 py-3.5 border-b border-line last:border-0">
                <button type="button" aria-label={`${x.t} 완료 표시`} onClick={() => setExps((v) => v.map((y, j) => (j === i ? { ...y, done: !y.done } : y)))} className={cx('w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-[13px] font-bold', x.done ? 'bg-brand-600 text-white' : 'bg-ink text-white')}>{x.done ? <Check size={14} /> : i + 1}</button>
                <div className="flex-1">
                  <p className={cx('font-bold', x.done && 'line-through text-ink-4')}>{x.t}</p><p className="text-[13px] text-ink-3 mt-0.5">{x.d}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2"><Badge>가설 {x.h}</Badge>{x.r ? <button type="button" onClick={() => go(x.r!)}><Badge tone="amber">{x.b} →</Badge></button> : x.b && <Badge tone="brand">{x.b}</Badge>}</div>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>
      <Footnote>화면 속 프로젝트·참여자·대화·숫자는 시연용 예시입니다. 인터뷰 몇 명의 대답을 시장 전체의 구매율로 넓혀 읽지 않아요.</Footnote>
      <ExpModal open={adding} onClose={() => setAdding(false)} onAdd={(x) => { setExps((v) => [...v, x]); setAdding(false); toast('다음 실험을 추가했어요') }} />
    </TeamShell>
  )
}

type Exp = { t: string; d: string; h: number; b: string; r: 'checkout' | 'expert' | null; done: boolean }
const INIT_EXPS: Exp[] = [
  { t: '가격 나눠 보기', d: '다음 인터뷰 3명에게 9,900원과 11,000원 두 가격을 보여 주고 고르게 해요.', h: 1, b: '인터뷰 3회 74,700원 · 결제 전', r: 'checkout', done: false },
  { t: '‘채소 두 배’ 문구로 사전 예약', d: '미나리 향 대신 채소 양을 앞세운 문구로 정왕동 공유주방 앞에서 1주일 사전 예약을 받아요.', h: 3, b: '12/2~12/9', r: null, done: true },
  { t: '9,900원에도 남는지 원가 확인', d: '미나리 소량 구매와 하루 40개 생산에서 원가가 맞는지 현업자에게 물어요.', h: 1, b: '단기 자문 30분 99,000원 · 결제 전', r: 'expert', done: false },
]

function ExpModal({ open, onClose, onAdd }: { open: boolean; onClose: () => void; onAdd: (x: Exp) => void }) {
  const [t, setT] = useState('')
  const [d, setD] = useState('')
  const [h, setH] = useState(1)
  const [how, setHow] = useState<'self' | 'interview' | 'expert'>('self')
  const [when, setWhen] = useState('')
  const [tried, setTried] = useState(false)
  useEffect(() => { if (open) { setT(''); setD(''); setH(1); setHow('self'); setWhen(''); setTried(false) } }, [open])
  const submit = () => {
    setTried(true)
    if (t.trim().length < 2) return
    const b = how === 'interview' ? '인터뷰 3회 74,700원 · 결제 전' : how === 'expert' ? '단기 자문 30분 99,000원 · 결제 전' : when.trim()
    onAdd({ t: t.trim(), d: d.trim(), h, b, r: how === 'interview' ? 'checkout' : how === 'expert' ? 'expert' : null, done: false })
  }
  return (
    <Modal open={open} onClose={onClose} title="다음 실험 추가">
      <div className="space-y-4">
        <label className="block"><span className="block text-[13px] font-semibold text-ink-2 mb-1.5">실험 이름</span>
          <input className={inputCls} value={t} onChange={(e) => setT(e.target.value)} placeholder="예: 학교 앞 시식 행사로 재구매 의향 보기" maxLength={60} />
          {tried && t.trim().length < 2 && <span className="block text-[12px] text-coral-600 mt-1">실험 이름을 적어 주세요</span>}
        </label>
        <label className="block"><span className="block text-[13px] font-semibold text-ink-2 mb-1.5">무엇을 어떻게 확인하나요? (선택)</span>
          <textarea rows={3} className={inputCls + ' h-auto py-3 resize-y'} value={d} onChange={(e) => setD(e.target.value)} maxLength={300} />
        </label>
        <div>
          <p className="text-[13px] font-semibold text-ink-2 mb-1.5">연결할 가설</p>
          <div className="grid gap-2">{HYPS.map((x) => (
            <button key={x.id} type="button" onClick={() => setH(x.id)} className={cx('text-left rounded-xl border px-4 py-3 text-[14px]', h === x.id ? 'border-brand-600 bg-brand-50 font-semibold' : 'border-line-2')}>가설 {x.id} · {x.text}</button>
          ))}</div>
        </div>
        <div>
          <p className="text-[13px] font-semibold text-ink-2 mb-1.5">진행 방법</p>
          <Segmented value={how} onChange={setHow} options={[{ v: 'self', label: '직접 진행' }, { v: 'interview', label: '고객 인터뷰' }, { v: 'expert', label: '전문가 자문' }]} />
          {how === 'self' && <input className={inputCls + ' mt-2'} value={when} onChange={(e) => setWhen(e.target.value)} placeholder="기간 (예: 12/10~12/17)" maxLength={30} />}
          {how !== 'self' && <p className="text-[12px] text-ink-3 mt-2">추가하면 결제가 필요한 실험으로 표시돼요. 결제는 나중에 해도 돼요.</p>}
        </div>
        <div className="flex justify-end gap-2 pt-2"><Button variant="secondary" onClick={onClose}>취소</Button><Button onClick={submit}>실험 추가</Button></div>
      </div>
    </Modal>
  )
}

const MISSED = [
  { t: '14:04', text: '학식이 5,500원이라 보통 학식 먹고, 편의점 가면 7천 원쯤 써요.' },
  { t: '14:08', text: '고민 안 하고 고를 수 있어서요.' },
  { t: '14:12', text: '편의점 건 고기만 많아서요.' },
  { t: '14:16', text: '시험 기간이요. 학식 줄이 너무 길어서 그냥 사서 도서관 가요.' },
  { t: '14:24', text: '채소 많은 도시락이 학교 앞에 있으면 진짜 자주 살 것 같아요.' },
]
function PickModal({ open, onClose, onAdd }: { open: boolean; onClose: () => void; onAdd: (t: string, text: string, h: number, side: 'pro' | 'con') => void }) {
  const [sel, setSel] = useState<number | null>(null)
  const [h, setH] = useState(2)
  const [side, setSide] = useState<'pro' | 'con'>('pro')
  useEffect(() => { if (open) { setSel(null); setH(2); setSide('pro') } }, [open])
  return (
    <Modal open={open} onClose={onClose} title="받아쓰기에서 근거 고르기">
      <p className="text-[13px] text-ink-3 mb-3">참여자 E가 한 말 중 아직 근거로 기록되지 않은 말이에요.</p>
      <div className="space-y-2">{MISSED.map((m, i) => (
        <button key={m.t + i} type="button" onClick={() => setSel(i)} className={cx('w-full text-left rounded-xl border px-4 py-3', sel === i ? 'border-brand-600 bg-brand-50' : 'border-line-2 hover:border-brand-300')}>
          <span className="text-[12px] text-ink-4 num mr-2">{m.t}</span><span className="text-[14px] font-semibold">“{m.text}”</span>
        </button>
      ))}</div>
      {sel !== null && (
        <div className="mt-5 space-y-3 rise">
          <div>
            <p className="text-[13px] font-semibold text-ink-2 mb-1.5">어느 가설의 근거인가요?</p>
            <div className="flex flex-wrap gap-2">{HYPS.map((x) => <Chip key={x.id} active={h === x.id} onClick={() => setH(x.id)}>가설 {x.id} · {x.short}</Chip>)}</div>
          </div>
          <div>
            <p className="text-[13px] font-semibold text-ink-2 mb-1.5">지지인가요, 반대인가요?</p>
            <Segmented value={side} onChange={setSide} options={[{ v: 'pro', label: '지지' }, { v: 'con', label: '반대' }]} />
          </div>
          <p className="text-[12px] text-ink-3">같은 참여자의 근거는 가설마다 한 번만 세요.</p>
        </div>
      )}
      <div className="flex justify-end gap-2 mt-6"><Button variant="secondary" onClick={onClose}>취소</Button><Button disabled={sel === null} onClick={() => sel !== null && onAdd(MISSED[sel].t, MISSED[sel].text, h, side)}>근거로 추가</Button></div>
    </Modal>
  )
}

/* ───────── CV-12 현업 전문가 자문 신청 ───────── */
const EXPERTS = [
  { n: '정하윤', i: '정', d: '도시락 제조 공정 생산관리 11년', tags: ['원가 계산', '유통기한', '소량 생산'] },
  { n: '박도현', i: '박', d: '대학가 외식 매장 운영 7년', tags: ['매장 운영', '가격 정하기'] },
  { n: '이서진', i: '이', d: '지역 농산물 유통 MD 9년', tags: ['농산물 매입', '산지 거래'] },
]
const SLOTS: Record<string, (string | null)[]> = { '12/1(화)': [null, '15:00', '16:00'], '12/2(수)': ['10:00', '15:00', '16:00'], '12/3(목)': [null, null, '16:00'], '12/4(금)': ['11:00', '15:00', null] }
export function Expert() {
  const { go } = useRouter()
  const [kind, setKind] = useState<30 | 60>(30)
  const [ex, setEx] = useState(0)
  const [slot, setSlot] = useState<[string, string]>(['12/2(수)', '15:00'])
  const price = kind === 30 ? PRICES.expert30 : PRICES.expert60
  return (
    <TeamShell tab="expert">
      <PageHead eyebrow="원가, 제조 공정, 운영 방식처럼 인터뷰로는 답이 안 나오는 문제를 현업자에게 물어요" title="전문가 자문" />
      <div className="grid lg:grid-cols-[1fr_340px] gap-4">
        <div className="space-y-4">
          <section className="rounded-2xl bg-brand-600 text-white p-5 sm:p-7">
            <p className="text-[12px] text-brand-100 font-semibold">물어볼 문제 · 검증 결과의 다음 실험 3에서 가져왔어요</p>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold mt-2 leading-snug">미나리를 소량으로 사서 9,900원 도시락을 만들어도 남을까요? 유통기한은 며칠까지 잡을 수 있을까요?</h2>
            <div className="grid sm:grid-cols-3 gap-2 mt-5">
              {[['하루 40개', '첫 달 목표 생산량 (내 가정)'], ['9,900원 / 11,000원', '가격 후보 두 가지'], ['정왕동 공유주방', '조리 장소 후보']].map(([v, s]) => (
                <div key={v} className="rounded-xl bg-white/10 p-3.5"><p className="font-bold">{v}</p><p className="text-[12px] text-brand-100">{s}</p></div>
              ))}
            </div>
          </section>
          <div className="grid sm:grid-cols-2 gap-3">
            {([30, 60] as const).map((k) => (
              <button key={k} type="button" onClick={() => setKind(k)} className={cx('text-left rounded-2xl bg-white border p-5 transition', kind === k ? 'border-brand-600 ring-2 ring-brand-600' : 'border-line shadow-card')}>
                <div className="flex justify-between"><p className="text-[14px] font-semibold text-ink-3">{k === 30 ? '단기 자문 30분' : '심층 자문 60분'}</p><span className={cx('w-5 h-5 rounded-full border-2', kind === k ? 'border-brand-600 bg-[radial-gradient(circle,#2563EB_45%,transparent_50%)]' : 'border-line-2')} /></div>
                <p className="text-[28px] font-extrabold num mt-1">{won(k === 30 ? PRICES.expert30 : PRICES.expert60)}<span className="text-[15px]">원</span></p>
                <p className="text-[13px] text-ink-3 mt-1">{k === 30 ? '질문 한 가지를 정해서 바로 답을 들어요. 원가 계산이나 유통기한 같은 문제에 맞아요.' : '시제품이나 공정 전체를 함께 보고 실무 관점에서 고칠 점을 짚어요.'}</p>
              </button>
            ))}
          </div>
          <Card className="p-0 overflow-hidden">
            <div className="flex justify-between px-5 py-4"><p className="font-bold">이 문제에 맞는 현업자 3명</p><p className="text-[12px] text-ink-3">이름은 시연용 예시예요</p></div>
            {EXPERTS.map((e, i) => (
              <div key={e.n} className={cx('flex flex-wrap items-center gap-3 px-5 py-4 border-t border-line', ex === i && 'bg-brand-50')}>
                <Avatar label={e.i} tone={ex === i ? 'solid' : 'brand'} size={42} />
                <div className="flex-1 min-w-[160px]"><p className="font-bold">{e.n}</p><p className="text-[13px] text-ink-3">{e.d}</p></div>
                <div className="flex flex-wrap gap-1">{e.tags.map((t) => <Badge key={t} tone={ex === i ? 'brand' : 'gray'}>{t}</Badge>)}</div>
                <Button size="sm" variant={ex === i ? 'primary' : 'secondary'} onClick={() => setEx(i)}>{ex === i ? <><Check size={14} />선택됨</> : '고르기'}</Button>
              </div>
            ))}
          </Card>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24 self-start">
          <Card className="p-5">
            <CardHead title="신청 내용" />
            <p className="text-[13px] text-ink-3 mb-2">{EXPERTS[ex].n} 님이 열어 둔 시간</p>
            <div className="grid grid-cols-4 gap-1.5">
              {Object.entries(SLOTS).map(([d, ts]) => (
                <div key={d} className="space-y-1.5">
                  <p className="text-[11px] text-center text-ink-3">{d}</p>
                  {ts.map((t, i) => t ? (
                    <button key={i} type="button" onClick={() => setSlot([d, t])} className={cx('w-full h-9 rounded-lg text-[12px] font-semibold border', slot[0] === d && slot[1] === t ? 'bg-ink text-white border-ink' : 'border-line-2 hover:border-brand-400')}>{t}</button>
                  ) : <span key={i} className="block h-9 rounded-lg bg-[#F1F4F8] text-[11px] text-ink-4 text-center leading-9 line-through">마감</span>)}
                </div>
              ))}
            </div>
            <dl className="mt-5 space-y-2.5 text-[14px]">
              {[['방식', `${kind === 30 ? '단기' : '심층'} 자문 ${kind}분 · 화상`], ['일정', `${slot[0]} ${slot[1]}`], ['미리 보낼 자료', '보고서 · 인터뷰 결과']].map(([k, v]) => <div key={k} className="flex justify-between gap-3"><dt className="text-ink-3">{k}</dt><dd className="font-semibold text-right">{v}</dd></div>)}
            </dl>
            <div className="flex justify-between items-end mt-5 pt-4 border-t border-line"><span className="text-[14px] font-semibold">결제 금액</span><span className="text-[26px] font-extrabold num">{won(price)}<span className="text-[14px]">원</span></span></div>
            <Button full size="lg" className="mt-4" onClick={() => go('checkout')}>결제하고 신청하기</Button>
            <p className="text-[12px] text-ink-3 mt-3">전문가가 시간을 확정하면 알려 드려요. 확정 전에 취소하면 전액 돌려 드려요.</p>
          </Card>
          <Card className="p-5">
            <p className="font-bold">자문 뒤에 남는 것</p>
            <p className="text-[13px] text-ink-3 mt-1.5 leading-relaxed">전문가의 개선 권고를 메모로 남기고, 원가가 맞지 않으면 가격 가설을 바로 고칠 수 있어요.</p>
          </Card>
        </aside>
      </div>
      <Footnote>화면 속 프로젝트·전문가·숫자는 시연용 예시입니다.</Footnote>
    </TeamShell>
  )
}

/* ───────── CV-13 서비스 선택 및 결제 ───────── */
const MENU = [
  { g: '분석', k: 'report', t: 'AI 시장·고객 분석 보고서', d: '출처·계산식·가정을 나눠 보여 주는 보고서, 인터뷰 질문과 검증 가설 포함', u: '1건', p: PRICES.report, owned: '11/17 이미 받음' },
  { g: '고객 인터뷰', k: 'i1', t: '고객 인터뷰 1회', d: '조건에 맞는 잠재고객 1명, 예약·보상과 결과 기록', u: '1회', p: PRICES.interview1 },
  { g: '고객 인터뷰', k: 'i3', t: '고객 인터뷰 3회', d: '같은 조건으로 세 명', u: '3회', p: PRICES.interview3, use: '다음 실험 1 · 가격 나눠 보기에 써요' },
  { g: '현업 전문가 자문', k: 'e30', t: '단기 자문 30분', d: '원가, 제조 공정, 운영 방식 중 한 가지 문제', u: '30분', p: PRICES.expert30, use: '정하윤 · 12/2(수) 15:00 예정' },
  { g: '현업 전문가 자문', k: 'e60', t: '심층 자문 60분', d: '시제품 제작 단계의 문제를 실무 관점으로 깊게', u: '60분', p: PRICES.expert60 },
]
export function Checkout() {
  const { go } = useRouter()
  const [sel, setSel] = useState<string[]>(['i3', 'e30'])
  const [method, setMethod] = useState<'card' | 'easy'>('card')
  const [agree, setAgree] = useState([true, true])
  const items = MENU.filter((m) => sel.includes(m.k))
  const total = items.reduce((a, m) => a + m.p, 0)
  const toggle = (k: string) => setSel((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]))
  const groups = useMemo(() => [...new Set(MENU.map((m) => m.g))], [])
  return (
    <TeamShell tab={null}>
      <PageHead eyebrow="월 구독이 아니에요 · 지금 필요한 것만 골라서 한 번에 결제해요" title="서비스 고르기" />
      <div className="grid lg:grid-cols-[1fr_380px] gap-4">
        <div>
          <Card className="p-2 sm:p-3">
            {groups.map((g) => (
              <div key={g} className="mb-1">
                <p className="text-[12px] font-semibold text-ink-4 px-3 pt-3 pb-1">{g}</p>
                {MENU.filter((m) => m.g === g).map((m) => {
                  const on = sel.includes(m.k)
                  return (
                    <label key={m.k} className={cx('flex items-start gap-3 rounded-xl p-3 sm:p-4 cursor-pointer transition-colors', on ? 'bg-brand-50' : 'hover:bg-canvas')}>
                      <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(m.k)} />
                      <span className={cx('mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0', on ? 'bg-brand-600 border-brand-600' : 'border-line-2 bg-white')}>{on && <Check size={14} strokeWidth={3} className="text-white" />}</span>
                      <span className="flex-1">
                        <span className="block font-bold">{m.t}</span>
                        <span className="block text-[13px] text-ink-3">{m.d}</span>
                        {on && m.use && <span className="block text-[12px] text-brand-700 font-semibold mt-1">{m.use}</span>}
                      </span>
                      <span className="hidden sm:block text-[12px] text-ink-3 w-24 text-right mt-1">{m.owned ?? m.u}</span>
                      <span className="font-extrabold num text-[17px] w-24 text-right">{won(m.p)}<span className="text-[13px]">원</span></span>
                    </label>
                  )
                })}
              </div>
            ))}
          </Card>
          <p className="text-[13px] text-ink-3 mt-3">결제한 서비스는 이 프로젝트 기록에 남아요. 인터뷰는 참여자를 확정하기 전까지, 자문은 시간 확정 전까지 전액 환불돼요.</p>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24 self-start">
          <section className="rounded-2xl bg-white border-2 border-brand-600 p-5 shadow-pop">
            <p className="text-[13px] text-brand-700 font-semibold">결제할 서비스 {items.length}개</p>
            <div className="mt-3 space-y-2 text-[14px]">
              {items.length ? items.map((m) => <p key={m.k} className="flex justify-between"><span>{m.t}</span><span className="num">{won(m.p)}원</span></p>) : <p className="text-ink-3">왼쪽에서 서비스를 골라 주세요</p>}
            </div>
            <div className="flex justify-between items-end mt-4 pt-4 border-t border-line"><span className="font-semibold">합계</span><span className="text-[32px] font-extrabold num">{won(total)}<span className="text-[16px]">원</span></span></div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {([['card', '신용·체크카드'], ['easy', '간편결제']] as const).map(([k, l]) => (
                <button key={k} type="button" onClick={() => setMethod(k)} className={cx('h-11 rounded-xl text-[14px] font-semibold border', method === k ? 'border-ink bg-ink text-white' : 'border-line-2')}>{l}</button>
              ))}
            </div>
            <div className="mt-4">
              <Check2 checked={agree[0]} onChange={(v) => setAgree([v, agree[1]])} label={<span className="text-[13px]">결제 조건과 환불 규정을 확인했어요</span>} />
              <Check2 checked={agree[1]} onChange={(v) => setAgree([agree[0], v])} label={<span className="text-[13px]">인터뷰 참여자 정보는 이 프로젝트에서만 쓰여요</span>} />
            </div>
            <Button full size="lg" className="mt-4" disabled={!total || !agree.every(Boolean)} onClick={() => go('paid')}>{won(total)}원 결제하기</Button>
          </section>
          <Card className="p-5">
            <CardHead title="이 프로젝트 결제 내역" right="누적 169,300원" />
            {[['11/17', 'AI 분석 보고서 + 인터뷰 3회', '94,600'], ['11/23', '고객 인터뷰 3회', '74,700']].map(([d, t, p]) => (
              <p key={d} className="flex gap-3 text-[13px] py-2 border-b border-line last:border-0"><span className="text-ink-3 w-11">{d}</span><span className="flex-1">{t}</span><b className="num">{p}원</b></p>
            ))}
          </Card>
        </aside>
      </div>
      <Footnote>화면 속 프로젝트·결제 내역은 시연용 예시입니다.</Footnote>
    </TeamShell>
  )
}

/* ───────── 추가: 결제 완료 ───────── */
export function Paid() {
  const { go } = useRouter()
  return (
    <TeamShell tab={null}>
      <div className="max-w-[560px] mx-auto py-4 sm:py-8">
        <div className="text-center">
          <span className="relative inline-flex"><span className="absolute inset-0 rounded-full bg-brand-300 pulse-ring" /><CheckCircle2 size={64} className="relative text-brand-600" strokeWidth={1.6} /></span>
          <h1 className="text-[26px] font-extrabold mt-4">결제가 완료됐어요</h1>
          <p className="text-[14px] text-ink-3 mt-1 num">173,700원 · 신용카드 · 11/28 15:02</p>
        </div>
        <Card className="p-5 mt-7">
          <CardHead title="영수증" right="주문번호 MC-2611-0428" />
          {[['고객 인터뷰 3회', '74,700'], ['단기 자문 30분 · 정하윤', '99,000']].map(([t, p]) => <p key={t} className="flex justify-between text-[14px] py-2.5 border-b border-line"><span>{t}</span><span className="num">{p}원</span></p>)}
          <p className="flex justify-between pt-3 font-bold"><span>합계</span><span className="num text-[18px]">173,700원</span></p>
        </Card>
        <Card className="p-5 mt-4">
          <CardHead title="이제 이렇게 진행돼요" />
          <ol className="space-y-4">
            {[['참여자 모집이 시작돼요', '같은 조건으로 3명을 모아요. 후보가 오면 알려 드려요.'], ['12/2(수) 15:00 정하윤 님과 자문', '보고서와 인터뷰 결과를 미리 보내 둘게요.'], ['결과는 검증 결과에 쌓여요', '인터뷰 근거와 자문 메모가 같은 가설에 모여요.']].map(([t, s], i) => (
              <li key={t} className="flex gap-3"><span className="w-7 h-7 rounded-full bg-brand-50 text-brand-700 font-bold flex items-center justify-center shrink-0 text-[13px]">{i + 1}</span><div><p className="font-bold text-[14px]">{t}</p><p className="text-[13px] text-ink-3">{s}</p></div></li>
            ))}
          </ol>
        </Card>
        <div className="grid sm:grid-cols-2 gap-2 mt-6">
          <Button variant="secondary" size="lg" onClick={() => go('recruit')}>인터뷰 모집 보기</Button>
          <Button size="lg" onClick={() => go('projects')}>프로젝트로 돌아가기 <ArrowRight size={16} /></Button>
        </div>
      </div>
    </TeamShell>
  )
}

/* ───────── 추가: 알림 (모바일 전체 화면) ───────── */
export function Notifications() {
  return (
    <TeamShell tab={null} home>
      <div className="max-w-[640px] mx-auto">
        <h1 className="text-[24px] font-extrabold mb-4">알림</h1>
        <Card className="overflow-hidden"><NotifList /></Card>
      </div>
    </TeamShell>
  )
}

