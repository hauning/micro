import { useMemo, useRef, useState, type ReactNode } from 'react'
import { AlertTriangle, ArrowDown, ArrowUp, Pencil, Plus, Send, Sparkles, Trash2, Wand2 } from 'lucide-react'
import { useRouter } from '../router'
import { TeamShell } from '../shells'
import { Badge, Button, Card, CardHead, Chip, ExampleBadge, Field, Footnote, Modal, PageHead, Segmented, cx, inputCls, toast } from '../ui'
import { HYPS, PROJECT } from '../data'

/* ───────── 인터뷰 질문지 (보고서에서 뽑은 질문을 다듬기) ───────── */
type H = { id: number; short: string; text: string; source: string }
type Q = { id: number; h: number; text: string; by: 'ai' | 'me'; pre: boolean }

/** 가설마다 AI가 더 제안하는 질문 (시연용 고정 목록) */
const MORE: Record<number, string[]> = {
  1: ['그 가격이 비싸다고 느꼈다면, 무엇과 비교했나요?', '지난달 한 끼에 가장 많이 쓴 날은 언제였고, 왜 그랬나요?'],
  2: ['지난달 같은 메뉴를 두 번 이상 산 게 있다면 무엇이었나요?', '한 번 사고 다시 안 산 도시락이 있다면, 이유가 뭐였나요?'],
  3: ['편의점 도시락 대신 다른 걸 고른 마지막 날을 떠올려 주세요. 왜 그걸 골랐나요?', '도시락을 고를 때 마지막으로 확인한 재료는 무엇이었나요?'],
}
const GENERIC = ['이 문제를 마지막으로 겪은 때를 이야기해 주세요.', '그때 어떻게 해결했고, 돈이나 시간이 얼마나 들었나요?']

/** 질문 점검: 앞날을 묻는 질문, 답을 정해 둔 질문, 두 가지를 한 번에 묻는 질문, 너무 긴 질문 */
function lint(text: string): { msg: string; fix?: string } | null {
  const t = text.trim()
  if (/(겠어요|겠나요|할 건가요|살 건가요|사실 건가요|사실래요|할 것 같|얼마면 사)/.test(t))
    return { msg: '앞으로 할 일을 물으면 대답이 부풀려져요. 지난 경험을 물어보세요.', fix: '마지막으로 도시락을 산 날, 얼마를 냈고 왜 그걸 골랐나요?' }
  if (/(좋지 않나요|괜찮죠|맞죠|그렇죠|좋아하시죠|않으세요\?)/.test(t))
    return { msg: '답을 정해 둔 질문이에요. 고객이 자기 말로 답하게 열어 주세요.' }
  if ((t.match(/\?/g) || []).length > 1)
    return { msg: '질문 두 개가 한 번에 들어 있어요. 하나씩 나눠 주세요.' }
  if (t.length > 70) return { msg: '조금 길어요. 한 번 듣고 알아들을 만큼 줄여 보세요.' }
  return null
}

const START_HYPS: H[] = HYPS.map((h) => ({ id: h.id, short: h.short, text: h.text, source: h.source }))
const START_QS: Q[] = [
  { id: 1, h: 1, text: HYPS[0].q, by: 'ai', pre: true },
  { id: 2, h: 2, text: HYPS[1].q, by: 'ai', pre: true },
  { id: 3, h: 3, text: HYPS[2].q, by: 'ai', pre: true },
  { id: 4, h: 1, text: '이 도시락 사진을 보면 얼마면 사겠어요?', by: 'ai', pre: false },
]

export function Questions() {
  const { go } = useRouter()
  const [hyps, setHyps] = useState<H[]>(START_HYPS)
  const [qs, setQs] = useState<Q[]>(START_QS)
  const [view, setView] = useState<'edit' | 'guest'>('edit')
  const [editing, setEditing] = useState<{ id: number; text: string } | null>(null)
  const [draft, setDraft] = useState<Record<number, string>>({})
  const [used, setUsed] = useState<string[]>([])
  const [adding, setAdding] = useState(false)
  const [hEdit, setHEdit] = useState<{ id: number; text: string } | null>(null)
  const nextId = useRef(100)

  const order = useMemo(() => hyps.flatMap((h) => qs.filter((q) => q.h === h.id)), [hyps, qs])
  const pre = order.filter((q) => q.pre)
  const flagged = order.filter((q) => lint(q.text)).length
  const minutes = Math.max(10, order.length * 5)

  const update = (id: number, patch: Partial<Q>) => setQs((v) => v.map((q) => (q.id === id ? { ...q, ...patch } : q)))
  const remove = (id: number) => { setQs((v) => v.filter((q) => q.id !== id)); toast('질문을 지웠어요') }
  const move = (id: number, dir: -1 | 1) => setQs((v) => {
    const q = v.find((x) => x.id === id)!
    const same = v.filter((x) => x.h === q.h)
    const i = same.indexOf(q)
    const j = i + dir
    if (j < 0 || j >= same.length) return v
    const other = same[j]
    return v.map((x) => (x.id === q.id ? other : x.id === other.id ? q : x))
  })
  const add = (h: number, text: string, by: 'ai' | 'me') => {
    const t = text.trim()
    if (t.length < 4) { toast('질문을 조금 더 적어 주세요'); return }
    setQs((v) => [...v, { id: nextId.current++, h, text: t, by, pre: true }])
    if (by === 'ai') setUsed((u) => [...u, t])
    setDraft((d) => ({ ...d, [h]: '' }))
  }
  const controls = (q: Q, i: number, n: number) => (
    <>
      <IconBtn label="위로" disabled={i === 0} onClick={() => move(q.id, -1)}><ArrowUp size={15} /></IconBtn>
      <IconBtn label="아래로" disabled={i === n - 1} onClick={() => move(q.id, 1)}><ArrowDown size={15} /></IconBtn>
      <IconBtn label="고치기" onClick={() => setEditing({ id: q.id, text: q.text })}><Pencil size={15} /></IconBtn>
      <IconBtn label="지우기" onClick={() => remove(q.id)}><Trash2 size={15} /></IconBtn>
    </>
  )
  const addHyp = (text: string, short: string) => {
    const id = Math.max(...hyps.map((h) => h.id)) + 1
    setHyps((v) => [...v, { id, short, text, source: '직접 추가한 가설' }])
    setQs((v) => [...v, { id: nextId.current++, h: id, text: GENERIC[0], by: 'ai', pre: true }])
    setAdding(false)
    toast('새 가설을 추가하고 AI 추천 질문 1개를 붙였어요')
  }

  return (
    <TeamShell tab="questions">
      <PageHead eyebrow={<>AI 보고서에서 뽑은 질문을 다듬고, 참여자에게 미리 보낼 질문을 골라요 <ExampleBadge /></>} title="인터뷰 질문지"
        right={<>
          <Segmented size="sm" value={view} onChange={setView} options={[{ v: 'edit', label: '질문 고치기' }, { v: 'guest', label: '참여자에게 보이는 모습' }]} />
          <Button onClick={() => toast(`질문 ${order.length}개를 저장했어요. 다음 인터뷰부터 이 순서로 써요`)}>질문지 저장</Button>
        </>} />

      <div className="grid lg:grid-cols-[1fr_320px] gap-5 items-start">
        {view === 'edit' ? (
          <div className="space-y-4">
            {hyps.map((h) => {
              const list = qs.filter((q) => q.h === h.id)
              const more = (MORE[h.id] ?? GENERIC).filter((s) => !used.includes(s) && !list.some((q) => q.text === s))
              return (
                <Card key={h.id} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-[12px] text-ink-3"><Badge tone="brand">가설 {h.id} · {h.short}</Badge>{h.source}</p>
                      {hEdit?.id === h.id ? (
                        <div className="flex gap-2 mt-2">
                          <input aria-label={`가설 ${h.id} 문장`} className={inputCls + ' h-10 text-[15px]'} value={hEdit.text} onChange={(e) => setHEdit({ id: h.id, text: e.target.value })} maxLength={60} autoFocus />
                          <Button size="sm" className="h-10" onClick={() => { if (hEdit.text.trim().length > 3) { setHyps((v) => v.map((x) => (x.id === h.id ? { ...x, text: hEdit.text.trim() } : x))); toast(`가설 ${h.id} 문장을 고쳤어요`) } setHEdit(null) }}>저장</Button>
                        </div>
                      ) : (
                        <p className="text-[17px] font-bold mt-1.5">{h.text}</p>
                      )}
                    </div>
                    {hEdit?.id !== h.id && <Button size="sm" variant="ghost" onClick={() => setHEdit({ id: h.id, text: h.text })}><Pencil size={14} />가설 고치기</Button>}
                  </div>

                  <ol className="mt-4 space-y-2.5">
                    {list.map((q, i) => {
                      const warn = lint(q.text)
                      const isEditing = editing?.id === q.id
                      return (
                        <li key={q.id} className={cx('rounded-xl border p-3.5', warn ? 'border-amber2-100 bg-amber2-50/40' : 'border-line')}>
                          <div className="flex gap-3">
                            <span className="w-7 h-7 rounded-lg bg-brand-50 text-brand-700 font-bold flex items-center justify-center shrink-0 text-[13px]">{order.indexOf(q) + 1}</span>
                            <div className="flex-1 min-w-0">
                              {isEditing ? (
                                <div className="flex flex-col sm:flex-row gap-2">
                                  <input aria-label="질문 고치기" className={inputCls + ' h-10 text-[15px]'} value={editing.text} onChange={(e) => setEditing({ id: q.id, text: e.target.value })} maxLength={120} autoFocus
                                    onKeyDown={(e) => { if (e.key === 'Enter') { update(q.id, { text: editing.text.trim() || q.text, by: 'me' }); setEditing(null) } }} />
                                  <div className="flex gap-2"><Button size="sm" className="h-10" onClick={() => { update(q.id, { text: editing.text.trim() || q.text, by: 'me' }); setEditing(null) }}>저장</Button><Button size="sm" variant="secondary" className="h-10" onClick={() => setEditing(null)}>취소</Button></div>
                                </div>
                              ) : (
                                <p className="font-semibold text-[15px] leading-snug">{q.text}</p>
                              )}
                              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                                {q.by === 'ai' ? <Badge tone="brand"><Sparkles size={11} />AI 추천</Badge> : <Badge tone="gray">내가 씀</Badge>}
                                <button type="button" onClick={() => update(q.id, { pre: !q.pre })} aria-pressed={q.pre}
                                  className={cx('h-[22px] px-2 rounded-md text-[12px] font-semibold', q.pre ? 'bg-mint-50 text-mint-700' : 'bg-[#EEF2F7] text-ink-3')}>
                                  {q.pre ? '미리 보내기 켜짐' : '인터뷰 때만 물어요'}
                                </button>
                              </div>
                              {!isEditing && <div className="flex sm:hidden gap-0.5 mt-1.5 -ml-1.5">{controls(q, i, list.length)}</div>}
                              {warn && !isEditing && (
                                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[13px] text-amber2-700">
                                  <AlertTriangle size={14} className="shrink-0" /><span className="flex-1 min-w-[180px]">{warn.msg}</span>
                                  {warn.fix && <Button size="sm" variant="secondary" onClick={() => { update(q.id, { text: warn.fix!, by: 'ai' }); toast('지난 경험을 묻는 질문으로 바꿨어요') }}><Wand2 size={14} />이렇게 바꾸기</Button>}
                                </div>
                              )}
                            </div>
                            {!isEditing && (
                              <div className="hidden sm:flex gap-0.5 shrink-0 -mr-1">{controls(q, i, list.length)}</div>
                            )}
                          </div>
                        </li>
                      )
                    })}
                    {list.length === 0 && <li className="rounded-xl border border-dashed border-line-2 p-4 text-[14px] text-ink-3">이 가설을 확인할 질문이 없어요. 아래에서 추가해 주세요.</li>}
                  </ol>

                  <div className="mt-4 flex gap-2">
                    <input aria-label={`가설 ${h.id}에 질문 추가`} className={inputCls + ' h-11 text-[15px]'} placeholder="질문을 직접 적어 추가해요" maxLength={120}
                      value={draft[h.id] ?? ''} onChange={(e) => setDraft((d) => ({ ...d, [h.id]: e.target.value }))}
                      onKeyDown={(e) => { if (e.key === 'Enter') add(h.id, draft[h.id] ?? '', 'me') }} />
                    <Button variant="secondary" className="shrink-0" onClick={() => add(h.id, draft[h.id] ?? '', 'me')}><Plus size={16} />추가</Button>
                  </div>
                  {more.length > 0 && (
                    <div className="mt-3">
                      <p className="text-[12px] font-semibold text-brand-700 flex items-center gap-1 mb-1.5"><Sparkles size={12} />AI가 더 제안하는 질문</p>
                      <div className="flex flex-wrap gap-2">
                        {more.map((s) => (
                          <button key={s} type="button" onClick={() => { add(h.id, s, 'ai'); toast('AI 추천 질문을 추가했어요') }}
                            className="text-left text-[13px] px-3 py-2 rounded-xl border border-brand-200 bg-brand-50/60 text-brand-900 hover:bg-brand-50">+ {s}</button>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              )
            })}
            <button type="button" onClick={() => setAdding(true)}
              className="w-full rounded-2xl border-2 border-dashed border-line-2 p-6 text-center hover:border-brand-300 hover:bg-white transition">
              <span className="inline-flex items-center gap-2 font-bold text-ink-2"><Plus size={18} />가설 추가</span>
              <span className="block text-[13px] text-ink-3 mt-1">확인하고 싶은 가정을 한 문장으로 적으면 AI가 첫 질문을 붙여 드려요</span>
            </button>
          </div>
        ) : (
          <GuestPreview list={pre} />
        )}

        <aside className="space-y-4 lg:sticky lg:top-24">
          <Card className="p-5">
            <CardHead title="이 질문지" right="11/17 보고서에서" />
            {[['질문', `${order.length}개`], ['예상 인터뷰 시간', `약 ${minutes}분`], ['미리 보낼 질문', `${pre.length}개`], ['점검이 필요한 질문', `${flagged}개`]].map(([k, v]) => (
              <p key={k} className={cx('flex justify-between text-[14px] py-2 border-b border-line last:border-0', k.startsWith('점검') && flagged > 0 && 'text-amber2-700')}><span className={k.startsWith('점검') && flagged > 0 ? '' : 'text-ink-3'}>{k}</span><b className="num">{v}</b></p>
            ))}
          </Card>
          <Card className="p-5">
            <CardHead title="좋은 인터뷰 질문" />
            <ul className="space-y-2.5 text-[14px] text-ink-2">
              {[['지난 행동을 물어요', '“살 건가요?”보다 “마지막으로 언제 샀나요?”'], ['답을 정해 두지 않아요', '“좋죠?” 대신 “어땠나요?”'], ['한 번에 하나만 물어요', '물음표는 하나만']].map(([t, d]) => (
                <li key={t}><p className="font-semibold">{t}</p><p className="text-[13px] text-ink-3">{d}</p></li>
              ))}
            </ul>
          </Card>
          <div className="rounded-2xl bg-brand-600 text-white p-5">
            <p className="text-[18px] font-bold">이 질문으로 고객을 만나 보세요</p>
            <p className="text-[13px] text-brand-100 mt-1.5">미리 보낼 질문 {pre.length}개가 모집 공고에 붙어요.</p>
            <Button variant="white" full className="mt-4" onClick={() => go('recruit')}><Send size={15} />참여자 모집으로</Button>
          </div>
        </aside>
      </div>
      <Footnote>화면 속 프로젝트·가설·질문은 시연용 예시입니다. AI 추천과 질문 점검은 예시 규칙으로 움직여요.</Footnote>
      <HypModal open={adding} onClose={() => setAdding(false)} onSave={addHyp} />
    </TeamShell>
  )
}

function IconBtn({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: ReactNode }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} disabled={disabled}
      className="w-8 h-8 rounded-lg text-ink-3 hover:bg-canvas hover:text-ink flex items-center justify-center disabled:opacity-30 disabled:hover:bg-transparent">{children}</button>
  )
}

function GuestPreview({ list }: { list: Q[] }) {
  return (
    <Card className="p-6 sm:p-8">
      <p className="text-[13px] text-ink-3">참여자 화면 · 인터뷰 공고 아래에 이렇게 보여요</p>
      <h2 className="text-[22px] font-extrabold mt-2">{PROJECT.team}이 미리 보낸 질문 {list.length}개</h2>
      <p className="text-[14px] text-ink-3 mt-1">답을 준비하지 않아도 돼요. 불편한 질문은 인터뷰 중에 건너뛸 수 있어요.</p>
      {list.length ? (
        <ol className="mt-6 space-y-3">
          {list.map((q, i) => (
            <li key={q.id} className="flex gap-3 rounded-xl bg-canvas p-4">
              <span className="w-7 h-7 rounded-full bg-white border border-line font-bold flex items-center justify-center shrink-0 text-[13px] num">{i + 1}</span>
              <p className="text-[15px] font-semibold leading-snug pt-0.5">{q.text}</p>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-6 rounded-xl border border-dashed border-line-2 p-5 text-[14px] text-ink-3">미리 보낼 질문이 없어요. ‘질문 고치기’에서 질문마다 미리 보내기를 켜 주세요.</p>
      )}
      <p className="text-[12px] text-ink-4 mt-5">창업팀에는 참여자 이름 대신 참여자 번호만 보여요.</p>
    </Card>
  )
}

function HypModal({ open, onClose, onSave }: { open: boolean; onClose: () => void; onSave: (text: string, short: string) => void }) {
  const [text, setText] = useState('')
  const [short, setShort] = useState('기타')
  const [tried, setTried] = useState(false)
  const ok = text.trim().length >= 6
  return (
    <Modal open={open} onClose={onClose} title="가설 추가">
      <div className="space-y-4">
        <Field label="확인하고 싶은 가정" hint="고객이 맞다·아니다로 답할 수 있게 한 문장으로 적어요" error={tried && !ok ? '가설을 조금 더 적어 주세요' : undefined}>
          <input className={inputCls} value={text} onChange={(e) => setText(e.target.value)} maxLength={60} placeholder="예: 점심보다 저녁에 더 많이 산다" autoFocus />
        </Field>
        <div>
          <p className="text-[13px] font-semibold text-ink-2 mb-1.5">어떤 가정인가요?</p>
          <div className="flex flex-wrap gap-2">{['가격', '빈도', '이유', '채널', '기타'].map((s) => <Chip key={s} active={short === s} onClick={() => setShort(s)}>{s}</Chip>)}</div>
        </div>
        <div className="flex justify-end gap-2 pt-1">
          <Button variant="secondary" onClick={onClose}>취소</Button>
          <Button onClick={() => { setTried(true); if (ok) { onSave(text.trim(), short); setText(''); setTried(false) } }}>가설 추가</Button>
        </div>
      </div>
    </Modal>
  )
}
