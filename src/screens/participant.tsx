import { useEffect, useState } from 'react'
import { Check, Eye, Mic, MicOff, Pause, Play, ShieldCheck, Video, VideoOff } from 'lucide-react'
import { useRouter } from '../router'
import { ParticipantShell } from '../shells'
import { AreaMap } from '../visuals'
import { Avatar, Badge, Button, Card, CardHead, Chip, ExampleBadge, Footnote, LogoMark, Modal, cx, inputCls, toast } from '../ui'
import { HYPS } from '../data'

const QUESTIONS = [...HYPS.map((h) => h.q), '이 도시락 사진을 보면 얼마면 사겠어요?']

/* ───────── CV-15 인터뷰 참여 신청 ───────── */
const DAYS = ['11/26(목)', '11/27(금)', '11/28(토)', '11/30(월)', '12/1(화)']
const SLOTS = ['오전', '점심', '오후', '저녁']
export function ParticipantApply() {
  const { go } = useRouter()
  const [cond, setCond] = useState([true, true, true, true])
  const [q1, setQ1] = useState('4~7번')
  const [q2, setQ2] = useState<string[]>(['편의점', '배달앱'])
  const [q3, setQ3] = useState('6,000~8,000원')
  const [slots, setSlots] = useState<string[]>(['0-3', '1-1', '2-2', '3-3', '4-1'])
  const [tried, setTried] = useState(false)
  const toggleSlot = (k: string) => setSlots((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]))
  const okCond = cond.every(Boolean), okSlots = slots.length >= 3
  const submit = () => { setTried(true); if (okCond && okSlots && q2.length) { toast('참여 신청을 보냈어요. 팀이 고르면 알려 드려요'); go('p-home') } }
  return (
    <ParticipantShell tab="apply">
      <div className="grid lg:grid-cols-[1fr_340px] gap-4">
        <div className="space-y-4">
          <section className="relative rounded-2xl bg-brand-600 text-white overflow-hidden">
            <div className="relative z-10 p-5 sm:p-8 sm:pr-[42%]">
              <p className="flex items-center gap-2 text-[13px] text-brand-100"><ExampleBadge light />미나리 한 끼 팀이 찾고 있어요 · 11/24 등록</p>
              <h1 className="text-[28px] sm:text-[36px] font-extrabold leading-tight mt-3">혼자 먹는 끼니,<br />어떻게 고르세요?</h1>
              <p className="text-[15px] text-brand-50 mt-3 leading-relaxed">정왕동 대학가에서 1인 가구를 위한 도시락을 준비하는 팀이에요. 요즘 끼니를 어디서 얼마에 해결하는지 솔직한 이야기를 들려주세요.</p>
              <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-white/20">
                {[['질문 4개', '미리 보고 오세요'], ['화상 또는 대면', '정왕동 공유주방'], ['보상 지급', '인터뷰가 끝나면']].map(([t, s]) => <div key={t}><p className="font-bold text-[15px]">{t}</p><p className="text-[12px] text-brand-100">{s}</p></div>)}
              </div>
            </div>
            <div className="relative sm:absolute right-0 top-0 bottom-0 sm:w-[40%] h-52 sm:h-auto">
              <div className="absolute inset-0"><AreaMap className="h-full rounded-none" labels={false} /></div>
              <span className="absolute right-4 bottom-4 bg-white text-ink text-[12px] font-semibold px-3 py-2 rounded-lg shadow-pop">정왕동·배곧동에 사는 분<br /><span className="text-ink-3 font-normal">지금 사는 곳 기준으로 조건을 확인해요</span></span>
            </div>
          </section>

          <Card className="p-5 sm:p-6">
            <p className="text-[12px] text-brand-700 font-bold">1단계</p>
            <CardHead title="참여 조건 확인" sub="네 가지 모두 해당하면 신청할 수 있어요" />
            <div className="grid sm:grid-cols-2 gap-2">
              {['정왕동·배곧동 거주', '20~39세 1인 가구', '최근 한 달 도시락·간편식 4회 이상', '주로 편의점·배달앱에서 구매'].map((c, i) => (
                <button key={c} type="button" onClick={() => setCond((v) => v.map((x, j) => (j === i ? !x : x)))} className={cx('flex items-center gap-3 h-12 px-4 rounded-xl border text-left text-[14px] font-semibold', cond[i] ? 'border-brand-200 bg-brand-50' : 'border-line-2')}>
                  <span className={cx('w-5 h-5 rounded-md flex items-center justify-center shrink-0', cond[i] ? 'bg-brand-600' : 'border border-line-2')}>{cond[i] && <Check size={13} strokeWidth={3} className="text-white" />}</span>{c}
                </button>
              ))}
            </div>
            {tried && !okCond && <p className="text-[13px] text-coral-600 mt-2">조건 네 가지를 모두 확인해 주세요</p>}
          </Card>

          <Card className="p-5 sm:p-6">
            <p className="text-[12px] text-brand-700 font-bold">2단계</p>
            <CardHead title="사전 질문 3개" sub="창업팀은 이 답을 보고 인터뷰할 분을 골라요" />
            <div className="space-y-5">
              <div><p className="text-[14px] font-semibold mb-2">최근 한 달 도시락·간편식을 몇 번 사 먹었나요?</p><div className="flex flex-wrap gap-2">{['1~3번', '4~7번', '8번 이상'].map((o) => <Chip key={o} active={q1 === o} onClick={() => setQ1(o)}>{o}</Chip>)}</div></div>
              <div><p className="text-[14px] font-semibold mb-2">주로 어디서 사나요? <span className="text-ink-3 font-normal">(여러 개 고를 수 있어요)</span></p><div className="flex flex-wrap gap-2">{['편의점', '배달앱', '학식', '마트', '기타'].map((o) => <Chip key={o} active={q2.includes(o)} onClick={() => setQ2((v) => (v.includes(o) ? v.filter((x) => x !== o) : [...v, o]))}>{o}</Chip>)}</div></div>
              <div><p className="text-[14px] font-semibold mb-2">혼자 먹는 끼니에 보통 얼마를 쓰나요?</p><div className="flex flex-wrap gap-2">{['6,000원 미만', '6,000~8,000원', '8,000~11,000원', '11,000원 이상'].map((o) => <Chip key={o} active={q3 === o} onClick={() => setQ3(o)}>{o}</Chip>)}</div></div>
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <p className="text-[12px] text-brand-700 font-bold">3단계</p>
            <CardHead title="인터뷰 가능한 시간" sub="세 칸 이상 골라 주세요" right={<span className={cx('font-semibold', okSlots ? 'text-brand-700' : 'text-coral-600')}>{slots.length}칸 고름</span>} />
            <div className="overflow-x-auto no-scrollbar -mx-1 px-1">
              <div className="grid grid-cols-[44px_repeat(5,minmax(64px,1fr))] gap-1.5 min-w-[420px]">
                <span />{DAYS.map((d) => <span key={d} className="text-[12px] text-ink-3 text-center pb-1">{d}</span>)}
                {SLOTS.map((s, si) => (
                  <div key={s} className="contents">
                    <span className="text-[12px] text-ink-3 self-center">{s}</span>
                    {DAYS.map((_, di) => { const k = `${di}-${si}`; const on = slots.includes(k); return <button key={k} type="button" aria-label={`${DAYS[di]} ${s}`} aria-pressed={on} onClick={() => toggleSlot(k)} className={cx('h-11 rounded-lg border transition-colors', on ? 'bg-brand-500 border-brand-600' : 'bg-[#F1F4F8] border-transparent hover:border-brand-300')} /> })}
                  </div>
                ))}
              </div>
            </div>
            {tried && !okSlots && <p className="text-[13px] text-coral-600 mt-2">시간을 세 칸 이상 골라 주세요</p>}
          </Card>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 self-start">
          <Card className="p-5">
            <p className="font-bold flex items-center gap-2"><Eye size={16} className="text-brand-600" />내 정보는 이렇게 보여요</p>
            <ul className="mt-3 space-y-2.5 text-[14px]">
              <li className="flex gap-2"><Check size={16} className="text-brand-600 shrink-0 mt-0.5" /><span>창업팀에는 이름 대신 참여자 번호로 보여요<span className="block text-[12px] text-ink-3">나이대, 사는 동네, 사전 답변만 공유돼요</span></span></li>
              <li className="flex gap-2"><Check size={16} className="text-brand-600 shrink-0 mt-0.5" />대답은 이 프로젝트의 검증에만 쓰여요</li>
            </ul>
          </Card>
          <Card className="p-5">
            <p className="font-bold">신청하면</p>
            <ol className="mt-3 space-y-2 text-[14px] text-ink-2">
              {['팀이 사전 답변을 보고 골라요', '시간이 확정되면 알려 드려요', '인터뷰가 끝나면 보상이 지급돼요'].map((t, i) => <li key={t} className="flex gap-2"><span className="text-brand-600 font-bold">{i + 1}.</span>{t}</li>)}
            </ol>
            <Button full size="lg" className="mt-5" onClick={submit}>참여 신청하기</Button>
          </Card>
          <Card className="p-5">
            <CardHead title="다른 인터뷰" right="조건이 맞는 공고" />
            {[['캠퍼스 세탁 픽업', '자취 1년 이상 · 정왕동'], ['1인 가구 밀키트', '20대 1인 가구 · 시흥시']].map(([t, s]) => (
              <div key={t} className="flex items-center justify-between py-2.5 border-t border-line"><div><p className="text-[14px] font-semibold">{t}</p><p className="text-[12px] text-ink-3">{s}</p></div><Badge tone="brand">조건 맞음</Badge></div>
            ))}
          </Card>
        </aside>
      </div>
      <Footnote>화면 속 공고·인물·지도는 시연용 예시입니다. 보상 금액은 창업팀이 정하며 공고에 표시돼요.</Footnote>
    </ParticipantShell>
  )
}

/* ───────── CV-16 내 인터뷰 일정·보상 ───────── */
export function ParticipantHome() {
  const { go } = useRouter()
  const [prof, setProf] = useState({ town: '시흥시 정왕동', age: '20대 초반', household: '1인 가구', places: ['편의점', '배달앱'] })
  const [editing, setEditing] = useState(false)
  const [payout, setPayout] = useState('모바일 상품권')
  return (
    <ParticipantShell tab="home">
      <p className="text-[13px] text-ink-3">11/28(토) 오늘 · 참여할 인터뷰 1건, 확정 1건, 선정 대기 1건</p>
      <h1 className="text-[26px] sm:text-[30px] font-extrabold mb-5">예린님의 인터뷰</h1>
      <div className="grid lg:grid-cols-[1fr_320px] gap-4">
        <div className="space-y-4">
          <section className="rounded-2xl bg-brand-600 text-white p-5 sm:p-7 grid md:grid-cols-[1fr_1.15fr] gap-6">
            <div>
              <p className="text-[13px] text-brand-100 font-semibold">오늘 인터뷰 · 확정됨</p>
              <p className="text-[56px] sm:text-[64px] font-extrabold leading-none mt-2 num">14:00</p>
              <p className="font-bold mt-3 flex items-center gap-2">미나리 한 끼 팀 <ExampleBadge light /></p>
              <p className="text-[13px] text-brand-100 mt-1">화상 인터뷰 · 시작 10분 전부터 들어갈 수 있어요</p>
              <Button variant="white" size="lg" className="mt-5" onClick={() => go('p-call')}>인터뷰 들어가기</Button>
            </div>
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-[13px] text-brand-100">미리 받은 질문 4개 · 답을 준비하지 않아도 돼요</p>
              <ol className="mt-2 space-y-2">{QUESTIONS.map((q, i) => <li key={q} className="flex gap-2.5 text-[14px]"><span className="w-6 h-6 rounded-md bg-white/15 flex items-center justify-center text-[12px] font-bold shrink-0">{i + 1}</span>{q}</li>)}</ol>
              <p className="text-[12px] text-brand-100 mt-3">팀에는 ‘참여자 E’로 보여요</p>
            </div>
          </section>
          <Card className="p-5 sm:p-6">
            <CardHead title="내 인터뷰 기록" right="신청한 순서대로" />
            <ol className="relative">
              <span className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-line" />
              {[
                { d: '11/12(목)', s: '완료', t: '중고 전공책 교환', m: '전공책을 사고판 경험 · 화상', b: ['보상 지급 완료', 'brand'], st: 'done' },
                { d: '11/28(토) 14:00', s: '오늘', t: '미나리 한 끼 도시락', m: '혼자 먹는 끼니 이야기 · 화상', b: ['끝나면 보상 지급', 'amber'], extra: '확정', st: 'now' },
                { d: '12/3(목) 희망', s: '11/26 신청', t: '캠퍼스 세탁 픽업', m: '자취방 빨래 이야기 · 시간 3개 제출', b: ['선정 대기', 'gray'], st: 'wait' },
              ].map((r) => (
                <li key={r.t} className="relative grid grid-cols-[32px_1fr] sm:grid-cols-[32px_140px_1fr_auto] gap-x-3 gap-y-1 py-3.5 items-start">
                  <span className={cx('w-8 h-8 rounded-full flex items-center justify-center z-10', r.st === 'done' ? 'bg-ink text-white' : r.st === 'now' ? 'bg-white border-2 border-brand-600' : 'bg-white border-2 border-line-2')}>{r.st === 'done' ? <Check size={15} /> : r.st === 'now' ? <span className="w-2.5 h-2.5 rounded-full bg-brand-600" /> : null}</span>
                  <div><p className="font-bold text-[14px]">{r.d}</p><p className="text-[12px] text-ink-3">{r.s}</p></div>
                  <div className="col-start-2 sm:col-start-auto"><p className="font-bold text-[14px]">{r.t}</p><p className="text-[12px] text-ink-3">{r.m}</p></div>
                  <div className="col-start-2 sm:col-start-auto flex gap-1.5">{r.extra && <Badge tone="ink">{r.extra}</Badge>}<Badge tone={r.b[1] as 'brand'}>{r.b[0]}</Badge></div>
                </li>
              ))}
            </ol>
          </Card>
        </div>
        <aside className="space-y-4">
          <Card className="p-5 scroll-mt-24" id="reward">
            <CardHead title="보상" right="인터뷰가 끝나면 지급돼요" />
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-brand-50 p-4"><p className="text-[26px] font-extrabold">1건</p><p className="text-[12px] text-brand-700">지급 완료</p></div>
              <div className="rounded-xl bg-canvas p-4"><p className="text-[26px] font-extrabold">1건</p><p className="text-[12px] text-ink-3">오늘 인터뷰 뒤 지급</p></div>
            </div>
            <ul className="mt-4 divide-y divide-line text-[13px]">
              {[['11/12', '중고 전공책 교환', '지급 완료'], ['11/28', '미나리 한 끼 도시락', '인터뷰 뒤 지급']].map(([d, t, st]) => (
                <li key={t} className="flex items-center justify-between gap-2 py-2.5"><span className="text-ink-3 num w-11 shrink-0">{d}</span><span className="flex-1 font-semibold truncate">{t}</span><Badge tone={st === '지급 완료' ? 'mint' : 'gray'}>{st}</Badge></li>
              ))}
            </ul>
            <p className="text-[13px] font-semibold text-ink-2 mt-4 mb-2">받는 방법</p>
            <div className="flex flex-wrap gap-2">
              {['모바일 상품권', '계좌 이체'].map((m) => <Chip key={m} active={payout === m} onClick={() => { setPayout(m); toast(`보상을 ${m}${m === '계좌 이체' ? '로' : '으로'} 받을게요`) }}>{m}</Chip>)}
            </div>
            <p className="text-[12px] text-ink-4 mt-2">보상 금액은 공고마다 창업팀이 정해요. {payout === '계좌 이체' ? '계좌는 첫 지급 전에 따로 확인해요.' : '카카오톡으로 받아요.'}</p>
          </Card>
          <Card className="p-5">
            <CardHead title="내 참여 조건" right={<button type="button" className="text-brand-700 font-semibold" onClick={() => setEditing(true)}>고치기</button>} />
            {[['사는 곳', prof.town], ['나이대 · 가구', `${prof.age} · ${prof.household}`], ['자주 사는 곳', prof.places.join(' · ') || '없음']].map(([k, v]) => <p key={k} className="flex justify-between text-[14px] py-2 border-b border-line last:border-0"><span className="text-ink-3">{k}</span><b>{v}</b></p>)}
            <p className="text-[12px] text-ink-3 mt-2">공고를 맞춰 드리는 데만 써요</p>
          </Card>
          <Card className="p-5">
            <CardHead title="조건이 맞는 새 공고" right="2개" />
            {[['1인 가구 밀키트', '20대 1인 가구 · 시흥시 · 질문 5개'], ['자취방 수리 매칭', '자취 1년 이상 · 정왕동 · 질문 4개']].map(([t, s]) => (
              <div key={t} className="flex items-center justify-between gap-3 py-2.5 border-t border-line"><div><p className="text-[14px] font-semibold">{t}</p><p className="text-[12px] text-ink-3">{s}</p></div><Button size="sm" variant="secondary" onClick={() => go('p-apply')}>보기</Button></div>
            ))}
          </Card>
        </aside>
      </div>
      <Footnote>화면 속 공고·인물·일정은 시연용 예시입니다.</Footnote>
      <ProfileModal open={editing} value={prof} onClose={() => setEditing(false)} onSave={(v) => { setProf(v); setEditing(false); toast('참여 조건을 바꿨어요. 조건에 맞는 공고만 보내 드릴게요') }} />
    </ParticipantShell>
  )
}

/* ───────── CV-09 인터뷰 화면 · 참여자 ───────── */
export function ParticipantCall() {
  const { go } = useRouter()
  const [mic, setMic] = useState(true)
  const [cam, setCam] = useState(false)
  const [paused, setPaused] = useState(false)
  const [skip, setSkip] = useState(false)
  const [skipped, setSkipped] = useState(false)
  const cur = 2
  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-40 bg-white border-b border-line">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">
          <LogoMark />
          <span className={cx('flex items-center gap-1.5 h-8 px-3 rounded-full text-[13px] font-bold', paused ? 'bg-amber2-50 text-amber2-700' : 'bg-brand-50 text-brand-700')}><span className={cx('w-2 h-2 rounded-full', paused ? 'bg-amber2-500' : 'bg-brand-600 animate-pulse')} />{paused ? '잠깐 멈춤' : '인터뷰 참여 중 · 12분'}</span>
          <div className="ml-auto flex items-center gap-2"><Badge tone="brand">예시 계정</Badge><span className="hidden sm:block text-[14px]">김예린</span><Avatar label="예" size={34} /></div>
        </div>
      </header>
      <main className="max-w-[1160px] mx-auto px-4 sm:px-6 py-5 grid lg:grid-cols-[1fr_340px] gap-4">
        <section className="rounded-2xl bg-white border border-line shadow-card p-3 sm:p-4">
          <div className="grid grid-cols-[1.6fr_1fr] gap-3">
            <div className="relative rounded-xl bg-gradient-to-br from-brand-700 to-brand-500 aspect-video flex items-center justify-center">
              <span className="absolute right-3 top-3 text-[11px] text-white/80">말하는 중</span>
              <span className="relative"><span className="absolute inset-[-10px] rounded-full bg-white/25 pulse-ring" /><span className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white text-brand-700 text-[28px] font-extrabold flex items-center justify-center">한</span></span>
              <span className="absolute left-3 bottom-3 text-[12px] text-white">미나리 한 끼 팀 · 질문하는 사람</span>
            </div>
            <div className="relative rounded-xl bg-[#E9EEF5] aspect-video flex flex-col items-center justify-center self-start">
              <span className="hidden sm:block absolute right-2 top-2 text-[11px] text-ink-3">{cam ? '카메라 켜짐' : '카메라 꺼짐'}</span>
              <Avatar label="예" size={44} />
              <span className="text-[11px] text-ink-3 mt-1.5 text-center px-1">나<span className="hidden sm:inline"> · 팀에는 ‘참여자 E’</span></span>
            </div>
          </div>
          <div className="mt-4 rounded-xl border-2 border-brand-600 p-5 sm:p-7">
            <div className="flex justify-between text-[13px]"><span className="text-brand-700 font-bold">지금 질문</span><span className="text-ink-3">4개 중 {cur + 1}번째</span></div>
            <h1 className="text-[24px] sm:text-[32px] font-extrabold leading-snug mt-3">{QUESTIONS[cur]}</h1>
            <p className="text-[15px] text-ink-3 mt-3">맞는 답은 없어요. 떠오르는 대로 편하게 말씀해 주세요.</p>
            <div className="grid grid-cols-4 gap-1.5 mt-6">{QUESTIONS.map((_, i) => <span key={i} className={cx('h-1.5 rounded-full', i < cur ? 'bg-ink' : i === cur ? 'bg-brand-500' : 'bg-line')} />)}</div>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <button type="button" onClick={() => setMic(!mic)} className={cx('h-12 px-4 rounded-xl border text-[14px] font-semibold flex items-center gap-2', mic ? 'border-line-2' : 'bg-coral-50 border-coral-100 text-coral-600')}>{mic ? <Mic size={17} /> : <MicOff size={17} />}{mic ? '마이크 켜짐' : '마이크 꺼짐'}</button>
            <button type="button" onClick={() => setCam(!cam)} className="h-12 px-4 rounded-xl border border-line-2 text-[14px] font-semibold flex items-center gap-2">{cam ? <Video size={17} /> : <VideoOff size={17} />}{cam ? '카메라 켜짐' : '카메라 꺼짐'}</button>
            <button type="button" onClick={() => setPaused(!paused)} className="h-12 px-4 rounded-xl bg-ink text-white text-[14px] font-semibold flex items-center gap-2 ml-auto">{paused ? <Play size={17} /> : <Pause size={17} />}{paused ? '다시 시작' : '잠깐 멈추기'}</button>
          </div>
        </section>
        <aside className="space-y-4">
          <Card className="p-5">
            <p className="font-bold flex items-center gap-2"><ShieldCheck size={17} className="text-brand-600" />이 인터뷰는</p>
            <ul className="mt-3 space-y-3 text-[14px]">
              {[['받아쓰기로 기록돼요', '14:00에 동의함'], ['팀에는 ‘참여자 E’로만 보여요', '이름은 공유되지 않아요'], ['대답은 이 도시락 검증에만 쓰여요', ''], ['끝나면 보상이 지급돼요', '내 인터뷰에서 확인할 수 있어요']].map(([t, s]) => (
                <li key={t} className="flex gap-2.5"><span className="w-5 h-5 rounded-md bg-brand-600 flex items-center justify-center shrink-0 mt-0.5"><Check size={13} strokeWidth={3} className="text-white" /></span><span>{t}{s && <span className="block text-[12px] text-ink-3">{s}</span>}</span></li>
              ))}
            </ul>
          </Card>
          <Card className="p-5">
            <CardHead title="질문 순서" right="미리 받은 질문 4개" />
            <ol className="space-y-1.5">{QUESTIONS.map((q, i) => <li key={q} className={cx('flex gap-2.5 text-[14px] rounded-lg', i === cur ? 'bg-brand-50 p-2.5 font-bold' : 'px-2.5 py-1', i < cur && 'text-ink-4')}><span className={cx('w-6 h-6 rounded-md flex items-center justify-center text-[12px] font-bold shrink-0', i < cur ? 'bg-[#EEF2F7]' : i === cur ? 'bg-brand-600 text-white' : 'border border-line-2')}>{i < cur ? <Check size={12} /> : i + 1}</span>{q}</li>)}</ol>
          </Card>
          <Card className="p-5 flex items-center justify-between gap-3">
            <p className="text-[14px] text-ink-2">불편한 질문은 건너뛰어도 괜찮아요.</p>
            <Button size="sm" variant="secondary" disabled={skipped} onClick={() => setSkip(true)}>{skipped ? '요청함' : '건너뛰기 요청'}</Button>
          </Card>
          <button type="button" onClick={() => go('p-home')} className="w-full h-11 text-[14px] text-ink-3 hover:text-ink">인터뷰 나가기</button>
        </aside>
      </main>
      <p className="max-w-[1160px] mx-auto px-6 pb-8 text-[12px] text-ink-4">화면 속 인물·대화는 시연용 예시입니다.</p>
      <Modal open={skip} onClose={() => setSkip(false)} title="이 질문을 건너뛸까요?">
        <p className="text-[14px] text-ink-2">팀에게 ‘다음 질문으로 넘어가 주세요’라고만 전해요. 이유는 말하지 않아도 돼요.</p>
        <div className="flex justify-end gap-2 mt-6"><Button variant="secondary" onClick={() => setSkip(false)}>취소</Button><Button onClick={() => { setSkip(false); setSkipped(true); toast('팀에게 건너뛰기를 요청했어요') }}>건너뛰기 요청</Button></div>
      </Modal>
    </div>
  )
}

/* ───────── 내 참여 조건 고치기 ───────── */
type Prof = { town: string; age: string; household: string; places: string[] }
function ProfileModal({ open, value, onClose, onSave }: { open: boolean; value: Prof; onClose: () => void; onSave: (v: Prof) => void }) {
  const [v, setV] = useState<Prof>(value)
  const [tried, setTried] = useState(false)
  useEffect(() => { if (open) { setV(value); setTried(false) } }, [open, value])
  const bad = v.town.trim().length < 2
  return (
    <Modal open={open} onClose={onClose} title="내 참여 조건 고치기">
      <div className="space-y-5">
        <label className="block"><span className="block text-[13px] font-semibold text-ink-2 mb-1.5">사는 곳</span>
          <input className={inputCls} value={v.town} onChange={(e) => setV({ ...v, town: e.target.value })} placeholder="예: 시흥시 정왕동" maxLength={40} />
          {tried && bad && <span className="block text-[12px] text-coral-600 mt-1">사는 동네를 적어 주세요</span>}
        </label>
        <div><p className="text-[13px] font-semibold text-ink-2 mb-2">나이대</p>
          <div className="flex flex-wrap gap-2">{['10대 후반', '20대 초반', '20대 후반', '30대', '40대 이상'].map((o) => <Chip key={o} active={v.age === o} onClick={() => setV({ ...v, age: o })}>{o}</Chip>)}</div></div>
        <div><p className="text-[13px] font-semibold text-ink-2 mb-2">가구</p>
          <div className="flex flex-wrap gap-2">{['1인 가구', '2인 가구', '3인 이상', '기숙사'].map((o) => <Chip key={o} active={v.household === o} onClick={() => setV({ ...v, household: o })}>{o}</Chip>)}</div></div>
        <div><p className="text-[13px] font-semibold text-ink-2 mb-2">자주 사는 곳 <span className="font-normal text-ink-3">(여러 개)</span></p>
          <div className="flex flex-wrap gap-2">{['편의점', '배달앱', '학식', '마트', '온라인몰'].map((o) => <Chip key={o} active={v.places.includes(o)} onClick={() => setV({ ...v, places: v.places.includes(o) ? v.places.filter((x) => x !== o) : [...v.places, o] })}>{o}</Chip>)}</div></div>
        <p className="text-[12px] text-ink-3">조건은 맞는 공고를 골라 드리는 데만 쓰고, 창업팀에는 나이대와 동네만 보여요.</p>
        <div className="flex justify-end gap-2"><Button variant="secondary" onClick={onClose}>취소</Button><Button onClick={() => { setTried(true); if (!bad) onSave({ ...v, town: v.town.trim() }) }}>저장</Button></div>
      </div>
    </Modal>
  )
}
