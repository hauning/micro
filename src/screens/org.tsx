import { useEffect, useState } from 'react'
import { AlertTriangle, Check, Copy, Download, FileText, Minus, Plus, Send, Trash2, UserPlus, X } from 'lucide-react'
import { SITE } from '../config'
import { OrgShell } from '../shells'
import { Badge, Button, Card, CardHead, Footnote, Modal, PageHead, cx, inputCls, toast, won } from '../ui'
import { PRICES, STAGES, TEAMS } from '../data'

/* ───────── CV-14 기관 프로젝트 관리 · 참여 팀 ───────── */
export function OrgTeams() {
  const [lim, setLim] = useState({ interview: 6, expert: 1 })
  const [inviting, setInviting] = useState(false)
  const used = 31, cap = 54
  const r = 42, c = 2 * Math.PI * r
  return (
    <OrgShell tab="org-teams">
      <PageHead eyebrow="팀별 이용 권한, 예산, 진행 상황, 정산을 한곳에서 봐요" title="참여 팀 9곳"
        right={<><Button variant="secondary" onClick={downloadSettlement}><Download size={15} />정산 내역 내려받기</Button><Button onClick={() => setInviting(true)}><UserPlus size={15} />팀 초대하기</Button></>} />
      <section className="rounded-2xl bg-brand-600 text-white p-5 sm:p-6 grid lg:grid-cols-[1.5fr_1fr_1fr] gap-4">
        <div>
          <p className="text-[13px] text-brand-100">4주 파일럿 · {won(PRICES.orgPilot)}원 · 최대 12팀</p>
          <p className="text-[24px] sm:text-[28px] font-extrabold mt-1">3주 차, 끝나기까지 8일</p>
          <div className="relative grid grid-cols-4 gap-1.5 mt-7">
            {['1주 차', '2주 차', '3주 차', '4주 차'].map((w, i) => <span key={w} className={cx('h-10 rounded-lg px-2.5 flex items-center text-[12px] font-semibold', i < 2 ? 'bg-white/30' : i === 2 ? 'bg-white text-brand-700' : 'bg-white/10')}>{w}</span>)}
            <span className="absolute -top-6 bottom-[-6px] w-0.5 bg-white" style={{ left: '66%' }}><span className="absolute -top-0.5 left-1.5 text-[11px] whitespace-nowrap">오늘 11/28</span></span>
          </div>
          <div className="flex justify-between text-[12px] text-brand-100 mt-2"><span>11/9 시작</span><span>12/6 종료</span></div>
        </div>
        <div className="rounded-xl bg-white/10 p-4 flex items-center gap-4">
          <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90 shrink-0" aria-hidden="true"><circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="10" /><circle cx="50" cy="50" r={r} fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${(used / cap) * c} ${c}`} /></svg>
          <div><p className="text-[12px] text-brand-100">인터뷰 완료 · 팀별 한도 합계</p><p className="text-[30px] font-extrabold num">{used}<span className="text-[15px] font-semibold text-brand-100"> / {cap}회</span></p><p className="text-[12px] text-brand-100">예약 7회 · 참여 9팀 / 최대 12팀</p></div>
        </div>
        <div className="rounded-xl bg-white/10 p-4">
          <p className="text-[12px] text-brand-100">인터뷰 정산 예정</p>
          <p className="text-[30px] font-extrabold num mt-1">771,900<span className="text-[15px]">원</span></p>
          <p className="text-[12px] text-brand-100 num">완료 31회 × 24,900원</p>
          <p className="text-[12px] text-brand-100 mt-2">계약금과 따로, 완료 건수만큼 정산해요</p>
        </div>
      </section>

      <div className="grid lg:grid-cols-[1fr_320px] gap-4 mt-4">
        <Card className="p-0 overflow-hidden self-start">
          <div className="flex justify-between items-center px-5 py-4"><p className="font-bold">팀별 진행</p><p className="text-[12px] text-ink-3">팀 이름은 예시예요</p></div>
          <div className="overflow-x-auto">
            <table className="w-full text-[14px] min-w-[720px]">
              <thead><tr className="text-left text-[12px] text-ink-3 border-y border-line bg-canvas"><th className="py-2.5 pl-5 font-medium">팀</th><th className="font-medium">검증 단계</th><th className="font-medium">인터뷰</th><th className="font-medium">AI 보고서</th><th className="font-medium pr-5">자문</th></tr></thead>
              <tbody>
                {TEAMS.map((t) => (
                  <tr key={t.name} className={cx('border-b border-line last:border-0', t.stalled && 'bg-amber2-50')}>
                    <td className="py-3.5 pl-5"><p className="font-bold">{t.name}</p>{t.stalled ? <p className="text-[12px] text-amber2-700 font-semibold flex items-center gap-1"><AlertTriangle size={12} />2주 동안 움직임 없음</p> : <p className="text-[12px] text-ink-3">마지막 활동 {t.last}</p>}</td>
                    <td><div className="flex gap-1 w-24">{STAGES.map((_, i) => <span key={i} className={cx('flex-1 h-1.5 rounded-full', i < t.stage - 1 ? 'bg-ink' : i === t.stage - 1 ? 'bg-brand-500' : 'bg-line')} />)}</div><p className="text-[12px] text-ink-3 mt-1">{t.stageLabel}</p></td>
                    <td><div className="flex gap-[3px]">{Array.from({ length: 6 }, (_, i) => <span key={i} className={cx('w-3.5 h-3.5 rounded-[4px]', i < t.done ? 'bg-brand-600' : i < t.done + t.booked ? 'border-2 border-brand-600' : 'bg-line')} />)}<span className="text-[12px] text-ink-3 ml-1.5 num">{t.done}/6</span></div></td>
                    <td className={cx(t.report === '아직' && 'text-ink-4')}>{t.report}</td>
                    <td className="pr-5">{t.expert === '신청 전' ? <span className="text-ink-4">신청 전</span> : <Badge tone="brand">{t.expert}</Badge>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <div className="space-y-4">
          <Card className="p-5">
            <CardHead title="팀별 이용 한도" />
            {([['interview', '고객 인터뷰', '회'], ['expert', '전문가 자문', '회']] as const).map(([k, l, u]) => (
              <div key={k} className="flex items-center justify-between rounded-xl bg-canvas px-3.5 py-2.5 mb-2">
                <span className="text-[14px] font-semibold">{l}</span>
                <span className="flex items-center gap-1">
                  <button type="button" aria-label={`${l} 한도 줄이기`} onClick={() => setLim((s) => ({ ...s, [k]: Math.max(0, s[k] - 1) }))} className="w-9 h-9 rounded-lg bg-white border border-line-2 flex items-center justify-center"><Minus size={15} /></button>
                  <span className="w-12 text-center font-extrabold num">{lim[k]}{u}</span>
                  <button type="button" aria-label={`${l} 한도 늘리기`} onClick={() => setLim((s) => ({ ...s, [k]: s[k] + 1 }))} className="w-9 h-9 rounded-lg bg-white border border-line-2 flex items-center justify-center"><Plus size={15} /></button>
                </span>
              </div>
            ))}
            <p className="text-[12px] text-ink-3 mt-2">한도를 넘기면 팀이 직접 결제하거나 담당자에게 요청해요.</p>
          </Card>
          <Card className="p-5">
            <CardHead title="이번 주 정산" right="11/23~11/28" />
            <p className="flex justify-between text-[14px] py-2 border-b border-line"><span>인터뷰 완료 9회</span><b className="num">224,100원</b></p>
            <p className="flex justify-between text-[14px] py-2 text-ink-3"><span>예약 7회 (완료 시 정산)</span><span className="num">174,300원</span></p>
          </Card>
          <section className="rounded-2xl bg-brand-600 text-white p-5">
            <p className="text-[12px] text-brand-100 font-semibold">파일럿이 끝나면</p>
            <p className="text-[26px] font-extrabold num mt-1">{won(PRICES.orgRun)}원</p>
            <p className="text-[13px] text-brand-100 mt-1">8주 운영 계약으로 이어 가면 다음 창업 프로그램 전체를 맡길 수 있어요.</p>
            <div className="grid grid-cols-2 gap-2 mt-4 text-[13px]">
              <div className="rounded-lg bg-white/10 p-3"><p className="text-brand-100">지금 4주 파일럿</p><p className="font-bold">최대 12팀</p></div>
              <div className="rounded-lg bg-white text-brand-700 p-3"><p className="opacity-70">8주 운영 계약</p><p className="font-bold">최대 20팀</p></div>
            </div>
            <Button variant="white" full className="mt-4" onClick={() => toast('8주 계약 상담을 신청했어요')}>8주 계약 상담 신청</Button>
          </section>
        </div>
      </div>
      <Footnote>화면 속 기관·팀·숫자는 시연용 예시입니다.</Footnote>
      <InviteModal open={inviting} onClose={() => setInviting(false)} />
    </OrgShell>
  )
}

/** 정산 내역을 엑셀에서 열리는 CSV 파일로 내려받기 */
function downloadSettlement() {
  const rows = [
    ['팀', '검증 단계', '인터뷰 완료(회)', '인터뷰 예약(회)', '인터뷰 정산(원)', 'AI 보고서', '자문', '마지막 활동'],
    ...TEAMS.map((t) => [t.name, t.stageLabel, t.done, t.booked, t.done * PRICES.interview1, t.report, t.expert, t.last]),
    [],
    ['합계', '', TEAMS.reduce((a, t) => a + t.done, 0), TEAMS.reduce((a, t) => a + t.booked, 0), TEAMS.reduce((a, t) => a + t.done * PRICES.interview1, 0), '', '', ''],
    ['※ 시연용 예시 데이터', '', '', '', '', '', '', ''],
  ]
  const csv = rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n')
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `마이크로_정산내역_4주파일럿_${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  toast('정산 내역 파일을 내려받았어요')
}

/* ───────── 팀 초대하기 ───────── */
function InviteModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const link = `${SITE.url}#signup`
  const [emails, setEmails] = useState('')
  const [sent, setSent] = useState<string[]>([])
  const [err, setErr] = useState('')
  useEffect(() => { if (open) { setEmails(''); setErr('') } }, [open])
  const left = 12 - 9 - sent.length
  const copy = async () => {
    try { await navigator.clipboard.writeText(link); toast('초대 링크를 복사했어요') } catch { toast('복사가 안 돼요. 링크를 길게 눌러 복사해 주세요') }
  }
  const send = () => {
    const list = emails.split(/[\s,;]+/).map((e) => e.trim()).filter(Boolean)
    const bad = list.filter((e) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))
    if (!list.length) return setErr('이메일을 한 개 이상 적어 주세요')
    if (bad.length) return setErr(`이메일 형식을 확인해 주세요: ${bad.join(', ')}`)
    if (list.length > left) return setErr(`지금 계약으로는 ${left}팀만 더 초대할 수 있어요`)
    setErr(''); setSent((s) => [...s, ...list]); setEmails(''); toast(`${list.length}팀에 초대 메일을 보냈어요`)
  }
  return (
    <Modal open={open} onClose={onClose} title="팀 초대하기">
      <p className="text-[14px] text-ink-2">4주 파일럿은 최대 12팀이에요. 지금 9팀이 참여 중이라 <b className="text-brand-700">{Math.max(0, left)}팀</b> 더 초대할 수 있어요.</p>
      <p className="text-[13px] font-semibold text-ink-2 mt-5 mb-1.5">초대 링크</p>
      <div className="flex gap-2">
        <input readOnly value={link} className={inputCls + ' text-[14px] text-ink-3'} onFocus={(e) => e.target.select()} />
        <Button variant="secondary" onClick={copy}><Copy size={15} />복사</Button>
      </div>
      <p className="text-[12px] text-ink-3 mt-1.5">이 링크로 가입한 팀은 자동으로 이 프로그램에 들어와요.</p>
      <p className="text-[13px] font-semibold text-ink-2 mt-5 mb-1.5">이메일로 초대</p>
      <textarea rows={3} className={inputCls + ' h-auto py-3 resize-y'} value={emails} onChange={(e) => setEmails(e.target.value)} placeholder={'team1@example.com, team2@example.com'} />
      {err && <p className="text-[12px] text-coral-600 mt-1">{err}</p>}
      {sent.length > 0 && (
        <ul className="mt-3 space-y-1.5">{sent.map((e, i) => (
          <li key={e + i} className="flex items-center justify-between rounded-lg bg-canvas px-3 py-2 text-[13px]"><span>{e}</span><span className="flex items-center gap-2"><Badge tone="amber">수락 대기</Badge><button type="button" aria-label={`${e} 초대 취소`} onClick={() => setSent((s) => s.filter((_, j) => j !== i))} className="text-ink-4 hover:text-ink"><X size={15} /></button></span></li>
        ))}</ul>
      )}
      <div className="flex justify-end gap-2 mt-6"><Button variant="secondary" onClick={onClose}>닫기</Button><Button disabled={left <= 0} onClick={send}><Send size={15} />초대 메일 보내기</Button></div>
      <p className="text-[12px] text-ink-4 mt-3">시연용 화면이라 실제 메일은 보내지 않아요.</p>
    </Modal>
  )
}

/* ───────── 추가: 예산·정산 ───────── */
export function OrgBudget() {
  const spend = TEAMS.map((t, i) => ({ name: t.name, interview: t.done * PRICES.interview1, expert: t.expert === '단기 1회' ? PRICES.expert30 : t.expert === '심층 1회' ? PRICES.expert60 : 0, report: t.report === '받음' ? PRICES.report : 0, i }))
  const total = 990000 + 771900
  const weeks = [['1주 차', 74700], ['2주 차', 199200], ['3주 차', 273900], ['4주 차(예상)', 224100]] as const
  const maxW = Math.max(...weeks.map((w) => w[1]))
  return (
    <OrgShell tab="org-budget">
      <PageHead eyebrow="계약금과 인터뷰 정산을 나눠서 보여 드려요" title="예산·정산" right={<Button variant="secondary" onClick={() => toast('세금계산서 발행을 요청했어요')}><FileText size={15} />세금계산서 요청</Button>} />
      <div className="grid sm:grid-cols-3 gap-4">
        {[['이번 계약 예산', won(2000000) + '원', '창업지원단 배정 예산', ''], ['사용', won(total) + '원', '계약금 990,000 + 인터뷰 771,900', 'brand'], ['남은 예산', won(2000000 - total) + '원', '예약 7회 완료 시 63,800원 남아요', 'amber']].map(([k, v, s, t]) => (
          <Card key={k} className={cx('p-5', t === 'brand' && 'bg-brand-600 border-brand-600 text-white')}>
            <p className={cx('text-[13px]', t === 'brand' ? 'text-brand-100' : 'text-ink-3')}>{k}</p>
            <p className="text-[28px] font-extrabold num mt-1">{v}</p>
            <p className={cx('text-[12px] mt-1', t === 'brand' ? 'text-brand-100' : t === 'amber' ? 'text-amber2-700' : 'text-ink-3')}>{s}</p>
          </Card>
        ))}
      </div>
      <div className="grid lg:grid-cols-[1fr_1.3fr] gap-4 mt-4">
        <Card className="p-5 sm:p-6">
          <CardHead title="주차별 인터뷰 정산" right="완료 건수 × 24,900원" />
          <div className="flex items-end gap-3 h-48 mt-2">
            {weeks.map(([w, v], i) => (
              <div key={w} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[12px] font-bold num">{Math.round(v / 1000)}천</span>
                <span className={cx('w-full rounded-t-lg', i === 3 ? 'bg-brand-200 border-2 border-dashed border-brand-400' : 'bg-brand-600')} style={{ height: (v / maxW) * 75 + '%' }} />
                <span className="text-[12px] text-ink-3 whitespace-nowrap">{w}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-0 overflow-hidden">
          <div className="px-5 py-4 font-bold">정산 내역</div>
          <div className="overflow-x-auto">
            <table className="w-full text-[14px] min-w-[480px]">
              <thead><tr className="text-left text-[12px] text-ink-3 bg-canvas border-y border-line"><th className="py-2.5 pl-5 font-medium">정산일</th><th className="font-medium">항목</th><th className="font-medium text-right">금액</th><th className="font-medium pr-5 text-right">상태</th></tr></thead>
              <tbody>
                {[['11/9', '4주 파일럿 계약금', 990000, '정산 완료'], ['11/16', '인터뷰 1주 차 3회', 74700, '정산 완료'], ['11/23', '인터뷰 2주 차 8회', 199200, '정산 완료'], ['11/30', '인터뷰 3주 차 11회', 273900, '정산 예정'], ['12/7', '인터뷰 4주 차 (예상)', 224100, '정산 예정']].map(([d, t, a, s]) => (
                  <tr key={d as string} className="border-b border-line last:border-0"><td className="py-3 pl-5 text-ink-3">{d}</td><td className="font-semibold">{t}</td><td className="text-right num">{won(a as number)}원</td><td className="pr-5 text-right"><Badge tone={s === '정산 완료' ? 'brand' : 'amber'}>{s}</Badge></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
      <Card className="p-0 overflow-hidden mt-4">
        <div className="px-5 py-4 font-bold">팀별 사용 금액</div>
        <div className="overflow-x-auto">
          <table className="w-full text-[14px] min-w-[620px]">
            <thead><tr className="text-left text-[12px] text-ink-3 bg-canvas border-y border-line"><th className="py-2.5 pl-5 font-medium">팀</th><th className="font-medium text-right">인터뷰</th><th className="font-medium text-right">자문</th><th className="font-medium text-right">AI 보고서</th><th className="font-medium text-right pr-5">합계</th></tr></thead>
            <tbody>
              {spend.map((s) => (
                <tr key={s.name} className="border-b border-line last:border-0"><td className="py-3 pl-5 font-semibold">{s.name}</td><td className="text-right num">{won(s.interview)}</td><td className="text-right num text-ink-3">{s.expert ? won(s.expert) : '—'}</td><td className="text-right num text-ink-3">{s.report ? won(s.report) : '—'}</td><td className="text-right pr-5 font-bold num">{won(s.interview + s.expert + s.report)}원</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Footnote>화면 속 기관·예산·정산 금액은 시연용 예시입니다. 보고서·자문은 기관 계약에 포함된 한도 안에서 쓰고, 인터뷰는 완료 건수만큼 따로 정산해요.</Footnote>
    </OrgShell>
  )
}

/* ───────── 추가: 프로젝트 템플릿 ───────── */
type Tpl = { t: string; d: string; h: number; q: number; teams: number; tag?: string; hyps?: string[]; qs?: string[] }
const TEMPLATES: Tpl[] = [
  { t: '식음료 창업 검증', d: '가격·재구매 빈도·고르는 이유를 확인하는 기본 세트', h: 3, q: 4, teams: 3, tag: '가장 많이 씀' },
  { t: '로컬 상품·관광', d: '방문 이유와 지역 이미지, 선물 구매 의향', h: 3, q: 5, teams: 1 },
  { t: '캠퍼스 생활 서비스', d: '자취·통학 불편과 지불 의향, 대체 수단', h: 3, q: 4, teams: 4 },
  { t: '구독형 서비스', d: '구독 지속 기간, 해지 이유, 적정 주기', h: 4, q: 5, teams: 1 },
]
export function OrgTemplates() {
  const [sent, setSent] = useState<string[]>([])
  const [tpls, setTpls] = useState<Tpl[]>(TEMPLATES)
  const [making, setMaking] = useState(false)
  return (
    <OrgShell tab="org-templates">
      <PageHead eyebrow="팀이 새 프로젝트를 만들 때 가설과 인터뷰 질문을 미리 채워 줘요" title="프로젝트 템플릿" right={<Button onClick={() => setMaking(true)}><Plus size={15} />새 템플릿 만들기</Button>} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tpls.map((t) => (
          <Card key={t.t} className="p-5 flex flex-col">
            <div className="flex justify-between items-start">
              <span className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center"><FileText size={19} /></span>
              {t.tag && <Badge tone="brand">{t.tag}</Badge>}
            </div>
            <p className="text-[17px] font-bold mt-4">{t.t}</p>
            <p className="text-[13px] text-ink-3 mt-1 flex-1">{t.d}</p>
            <div className="grid grid-cols-3 gap-2 mt-4 text-center">
              {[['가설', t.h], ['질문', t.q], ['사용 팀', t.teams]].map(([k, v]) => <div key={k as string} className="rounded-lg bg-canvas py-2"><p className="font-extrabold">{v}</p><p className="text-[11px] text-ink-3">{k}</p></div>)}
            </div>
            <Button variant={sent.includes(t.t) ? 'soft' : 'secondary'} full className="mt-4" onClick={() => { setSent((s) => [...s, t.t]); toast(`‘${t.t}’ 템플릿을 9팀에 배포했어요`) }}>
              {sent.includes(t.t) ? <><Check size={15} />배포함</> : <><Send size={15} />팀에 배포</>}
            </Button>
          </Card>
        ))}
        <button type="button" onClick={() => setMaking(true)} className="rounded-2xl border-2 border-dashed border-line-2 hover:border-brand-400 p-5 flex flex-col items-center justify-center min-h-[260px] text-center">
          <span className="w-11 h-11 rounded-full bg-brand-600 text-white flex items-center justify-center"><Plus size={22} /></span>
          <span className="font-bold mt-3">새 템플릿 만들기</span><span className="text-[13px] text-ink-3">우리 프로그램에 맞는 질문 세트</span>
        </button>
      </div>
      <Footnote>화면 속 템플릿·숫자는 시연용 예시입니다.</Footnote>
      <TemplateModal open={making} onClose={() => setMaking(false)} onSave={(t) => { setTpls((v) => [...v, t]); setMaking(false); toast(`‘${t.t}’ 템플릿을 만들었어요`) }} />
    </OrgShell>
  )
}

/* ───────── 추가: 계약 ───────── */
export function OrgContract() {
  return (
    <OrgShell tab="org-contract">
      <PageHead eyebrow="지금 계약과 다음 계약을 비교해요" title="계약" right={<Button onClick={() => toast('8주 계약 상담을 신청했어요')}>8주 계약 상담 신청</Button>} />
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-4">
        <Card className="p-5 sm:p-6">
          <div className="flex justify-between items-start"><div><p className="text-[13px] text-ink-3">현재 계약</p><p className="text-[22px] font-extrabold">4주 파일럿</p></div><Badge tone="brand">진행 중</Badge></div>
          <dl className="mt-5 space-y-2.5 text-[14px]">
            {[['기간', '11/9(월) ~ 12/6(일)'], ['참여 팀', '9팀 / 최대 12팀'], ['계약금', '990,000원 · 결제 완료'], ['인터뷰 정산', '완료 건수 × 24,900원, 매주 정산'], ['담당자', 'OO대학교 창업지원단']].map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-1.5 border-b border-line last:border-0"><dt className="text-ink-3">{k}</dt><dd className="font-semibold text-right">{v}</dd></div>)}
          </dl>
          <p className="font-bold mt-6 mb-2">포함 항목</p>
          <ul className="space-y-2 text-[14px]">
            {['팀별 AI 시장·고객 분석 보고서 1건', '프로젝트 템플릿과 팀별 진행 관리', '팀별 예산 한도와 정산 내역', '2주 동안 움직임 없는 팀 알림'].map((t) => <li key={t} className="flex gap-2"><Check size={16} className="text-brand-600 mt-0.5 shrink-0" />{t}</li>)}
          </ul>
        </Card>
        <div className="space-y-4">
          <Card className="p-0 overflow-hidden">
            <div className="px-5 py-4 font-bold">4주 파일럿 vs 8주 운영 계약</div>
            <table className="w-full text-[14px]">
              <thead><tr className="text-[12px] text-ink-3 bg-canvas border-y border-line"><th className="py-2.5 pl-5 text-left font-medium w-[34%]">항목</th><th className="font-medium">4주 파일럿</th><th className="font-medium pr-3 text-brand-700">8주 운영 계약</th></tr></thead>
              <tbody className="text-center">
                {[['계약금', '990,000원', '1,650,000원'], ['최대 팀 수', '12팀', '20팀'], ['기간', '4주', '8주'], ['팀당 비용', '82,500원', '82,500원'], ['인터뷰 정산', '완료 건수만큼', '완료 건수만큼'], ['전용 템플릿 제작', '—', '2개 포함']].map(([k, a, b]) => (
                  <tr key={k} className="border-b border-line last:border-0"><td className="py-3 pl-5 text-left text-ink-3">{k}</td><td className="num">{a}</td><td className="pr-3 font-bold text-brand-700 bg-brand-50/60 num">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </Card>
          <Card className="p-5">
            <CardHead title="계약 서류" />
            {[['4주 파일럿 계약서.pdf', '11/9 서명 완료'], ['견적서_4주 파일럿.pdf', '11/2 발행'], ['견적서_8주 운영 계약.pdf', '11/27 발행 · 검토 중']].map(([f, s]) => (
              <div key={f} className="flex items-center gap-3 py-2.5 border-b border-line last:border-0">
                <span className="w-9 h-9 rounded-lg bg-canvas flex items-center justify-center text-ink-3"><FileText size={17} /></span>
                <div className="flex-1"><p className="text-[14px] font-semibold">{f}</p><p className="text-[12px] text-ink-3">{s}</p></div>
                <button type="button" aria-label={`${f} 보기`} onClick={() => toast(`${f}을 열었어요`)} className="w-9 h-9 rounded-lg hover:bg-canvas flex items-center justify-center text-ink-3"><Download size={16} /></button>
              </div>
            ))}
          </Card>
        </div>
      </div>
      <Footnote>화면 속 기관·계약 정보는 시연용 예시입니다.</Footnote>
    </OrgShell>
  )
}

/* ───────── 새 템플릿 만들기 ───────── */
function ListEditor({ label, items, setItems, ph, max }: { label: string; items: string[]; setItems: (v: string[]) => void; ph: string; max: number }) {
  return (
    <div>
      <p className="text-[13px] font-semibold text-ink-2 mb-1.5">{label} <span className="font-normal text-ink-3">({items.filter((x) => x.trim()).length}/{max})</span></p>
      <div className="space-y-2">
        {items.map((v, i) => (
          <div key={i} className="flex gap-2">
            <span className="w-7 h-12 flex items-center justify-center text-[13px] font-bold text-brand-700 shrink-0">{i + 1}</span>
            <input className={inputCls} value={v} onChange={(e) => setItems(items.map((x, j) => (j === i ? e.target.value : x)))} placeholder={ph} maxLength={80} />
            <button type="button" aria-label={`${label} ${i + 1} 지우기`} disabled={items.length <= 1} onClick={() => setItems(items.filter((_, j) => j !== i))} className="w-11 h-12 shrink-0 rounded-xl border border-line-2 flex items-center justify-center text-ink-3 disabled:opacity-40"><Trash2 size={16} /></button>
          </div>
        ))}
      </div>
      {items.length < max && <button type="button" onClick={() => setItems([...items, ''])} className="mt-2 text-[13px] font-semibold text-brand-700 flex items-center gap-1"><Plus size={14} />{label} 추가</button>}
    </div>
  )
}

function TemplateModal({ open, onClose, onSave }: { open: boolean; onClose: () => void; onSave: (t: Tpl) => void }) {
  const [t, setT] = useState('')
  const [d, setD] = useState('')
  const [hyps, setHyps] = useState<string[]>([''])
  const [qs, setQs] = useState<string[]>([''])
  const [tried, setTried] = useState(false)
  useEffect(() => { if (open) { setT(''); setD(''); setHyps(['']); setQs(['']); setTried(false) } }, [open])
  const h = hyps.filter((x) => x.trim()), q = qs.filter((x) => x.trim())
  const ok = t.trim().length >= 2 && h.length > 0 && q.length > 0
  return (
    <Modal open={open} onClose={onClose} title="새 템플릿 만들기">
      <div className="space-y-5">
        <label className="block"><span className="block text-[13px] font-semibold text-ink-2 mb-1.5">템플릿 이름</span>
          <input className={inputCls} value={t} onChange={(e) => setT(e.target.value)} placeholder="예: 반려동물 서비스 검증" maxLength={40} />
        </label>
        <label className="block"><span className="block text-[13px] font-semibold text-ink-2 mb-1.5">한 줄 설명 (선택)</span>
          <input className={inputCls} value={d} onChange={(e) => setD(e.target.value)} placeholder="예: 이용 빈도와 지불 의향, 대체 서비스" maxLength={60} />
        </label>
        <ListEditor label="기본 가설" items={hyps} setItems={setHyps} ph="예: 월 2회 이상 이용한다" max={5} />
        <ListEditor label="인터뷰 질문" items={qs} setItems={setQs} ph="예: 지난달 이 서비스를 몇 번 이용했나요?" max={6} />
        {tried && !ok && <p className="text-[12px] text-coral-600">이름, 가설 1개, 질문 1개 이상을 채워 주세요</p>}
        <div className="flex justify-end gap-2"><Button variant="secondary" onClick={onClose}>취소</Button>
          <Button onClick={() => { setTried(true); if (ok) onSave({ t: t.trim(), d: d.trim() || '우리 프로그램에 맞춘 질문 세트', h: h.length, q: q.length, teams: 0, tag: '새로 만듦', hyps: h, qs: q }) }}>템플릿 만들기</Button></div>
      </div>
    </Modal>
  )
}
