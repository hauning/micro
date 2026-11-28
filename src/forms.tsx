import { useState, type FormEvent, type ReactNode } from 'react'
import { CheckCircle2, Mail } from 'lucide-react'
import { SITE } from './config'
import { track } from './analytics'
import { useRouter } from './router'
import { Button, Check2, Chip, Field, cx, inputCls } from './ui'

export type Role = 'team' | 'participant' | 'org'
const ROLE_LABEL: Record<Role, string> = { team: '창업팀', participant: '인터뷰 참여자', org: '기관 담당자' }

/** 구글 스프레드시트(Apps Script 웹 앱)로 보내기. 성공하면 true */
async function sendToSheet(data: Record<string, string>): Promise<boolean> {
  if (!SITE.sheetEndpoint) return false
  try {
    const body = new URLSearchParams({ ...data, page: window.location.href, sentAt: new Date().toISOString() })
    // Apps Script가 시트에 적은 뒤 돌려주는 {"ok":true}를 확인해요. 스크립트가 고장 나면 '보낼 수 없어요'를 보여 줘요.
    const res = await fetch(SITE.sheetEndpoint, { method: 'POST', body })
    const json = (await res.json().catch(() => null)) as { ok?: boolean } | null
    return json?.ok === true
  } catch {
    return false
  }
}

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())

function ConsentLine({ checked, onChange, error }: { checked: boolean; onChange: (v: boolean) => void; error?: boolean }) {
  const { go } = useRouter()
  return (
    <div>
      <Check2 checked={checked} onChange={onChange} label={<span className="text-[13px]">개인정보 수집·이용에 동의해요 (필수)</span>}
        sub={<>이메일 등 입력한 정보를 출시 안내와 문의 답변에만 쓰고, 목적을 이루면 바로 지워요.{' '}
          <button type="button" className="underline text-brand-700" onClick={() => go('privacy')}>자세히 보기</button></>} />
      {error && <p className="text-[12px] text-coral-600 ml-8">동의해야 신청할 수 있어요</p>}
    </div>
  )
}

function Done({ title, body, onReset }: { title: string; body: ReactNode; onReset: () => void }) {
  return (
    <div className="text-center py-6 rise" role="status">
      <CheckCircle2 size={52} strokeWidth={1.6} className="mx-auto text-brand-600" />
      <p className="text-[20px] font-extrabold mt-3">{title}</p>
      <p className="text-[14px] text-ink-3 mt-1.5">{body}</p>
      <button type="button" onClick={onReset} className="mt-4 text-[13px] text-brand-700 font-semibold">다른 이메일로 한 번 더 신청하기</button>
    </div>
  )
}

function SendError() {
  return (
    <p className="text-[13px] text-coral-600 bg-coral-50 rounded-xl px-4 py-3 mt-3">
      지금은 신청을 보낼 수 없어요.{' '}
      {SITE.contactEmail ? <>번거로우시겠지만 <b>{SITE.contactEmail}</b>로 메일을 보내 주세요.</> : '잠시 뒤에 다시 시도해 주세요.'}
    </p>
  )
}

/* ───────── 사전 신청(대기자 명단) ───────── */
export function WaitlistForm({ fixedRole, dark = false }: { fixedRole?: Role; dark?: boolean }) {
  const [role, setRole] = useState<Role>(fixedRole ?? 'team')
  const [email, setEmail] = useState('')
  const [stage, setStage] = useState('')
  const [item, setItem] = useState('')
  const [town, setTown] = useState('')
  const [age, setAge] = useState('')
  const [org, setOrg] = useState('')
  const [agree, setAgree] = useState(false)
  const [trap, setTrap] = useState('')
  const [tried, setTried] = useState(false)
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  const reset = () => { setEmail(''); setItem(''); setStage(''); setTown(''); setAge(''); setOrg(''); setAgree(false); setTried(false); setState('idle') }
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (!emailOk(email) || !agree) return
    if (trap) { setState('done'); return } // 스팸 봇
    setState('sending')
    const ok = await sendToSheet({ type: 'waitlist', role: ROLE_LABEL[role], email: email.trim(), stage, item, town, age, org })
    if (ok) { track('waitlist_submit', { role }); setState('done') } else setState('error')
  }

  if (state === 'done') return <Done title="사전 신청이 완료됐어요" body={<>마이크로가 열리면 <b>{email}</b>로 가장 먼저 알려 드릴게요.</>} onReset={reset} />
  const sel = inputCls + ' appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 fill=%27none%27 stroke=%27%236B7A90%27 stroke-width=%272%27%3E%3Cpath d=%27M4 6l4 4 4-4%27/%3E%3C/svg%3E")] bg-no-repeat bg-[right_14px_center]'
  return (
    <form onSubmit={submit} noValidate className={cx('space-y-4', dark && 'text-ink')}>
      {!fixedRole && (
        <div>
          <p className="text-[13px] font-semibold text-ink-2 mb-1.5">어떤 분이세요?</p>
          <div className="flex flex-wrap gap-2">{(Object.keys(ROLE_LABEL) as Role[]).map((r) => <Chip key={r} active={role === r} onClick={() => setRole(r)}>{ROLE_LABEL[r]}</Chip>)}</div>
        </div>
      )}
      <Field label="이메일" error={tried && !emailOk(email) ? '이메일 주소를 확인해 주세요' : undefined}>
        <input type="email" inputMode="email" autoComplete="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
      </Field>
      {role === 'team' && (
        <div className="grid sm:grid-cols-[180px_1fr] gap-4">
          <Field label="창업 단계">
            <select className={sel} value={stage} onChange={(e) => setStage(e.target.value)}>
              <option value="">선택해 주세요</option>
              {['아이디어만 있어요', '시장 조사 중이에요', '시제품·첫 판매 중이에요', '이미 운영 중이에요'].map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field label="아이템 한 줄 (선택)">
            <input className={inputCls} value={item} onChange={(e) => setItem(e.target.value)} placeholder="예: 대학가 1인 가구를 위한 도시락" maxLength={80} />
          </Field>
        </div>
      )}
      {role === 'participant' && (
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="사는 동네 (선택)"><input className={inputCls} value={town} onChange={(e) => setTown(e.target.value)} placeholder="예: 시흥시 정왕동" maxLength={40} /></Field>
          <Field label="나이대 (선택)">
            <select className={sel} value={age} onChange={(e) => setAge(e.target.value)}>
              <option value="">선택해 주세요</option>
              {['10대 후반', '20대 초반', '20대 후반', '30대', '40대 이상'].map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </div>
      )}
      {role === 'org' && (
        <Field label="기관 이름 (선택)"><input className={inputCls} value={org} onChange={(e) => setOrg(e.target.value)} placeholder="예: OO대학교 창업지원단" maxLength={60} /></Field>
      )}
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={trap} onChange={(e) => setTrap(e.target.value)} name="website" />
      <ConsentLine checked={agree} onChange={setAgree} error={tried && !agree} />
      <Button type="submit" size="lg" full disabled={state === 'sending'}>{state === 'sending' ? '보내는 중…' : '출시 알림 받기'}</Button>
      {state === 'error' && <SendError />}
    </form>
  )
}

/* ───────── 문의 ───────── */
export function ContactForm() {
  const [kind, setKind] = useState('서비스 문의')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [agree, setAgree] = useState(false)
  const [tried, setTried] = useState(false)
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (!emailOk(email) || msg.trim().length < 5 || !agree) return
    setState('sending')
    const ok = await sendToSheet({ type: 'contact', kind, name, email: email.trim(), message: msg.trim() })
    if (ok) { track('contact_submit', { kind }); setState('done') } else setState('error')
  }
  if (state === 'done') return <Done title="문의를 보냈어요" body={<><b>{email}</b>로 답장 드릴게요. 보통 2일 안에 답해요.</>} onReset={() => { setMsg(''); setTried(false); setState('idle') }} />
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="flex flex-wrap gap-2">{['서비스 문의', '기관 도입', '제휴·협업', '기타'].map((k) => <Chip key={k} active={kind === k} onClick={() => setKind(k)}>{k}</Chip>)}</div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="이름 또는 소속 (선택)"><input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} maxLength={60} /></Field>
        <Field label="답장 받을 이메일" error={tried && !emailOk(email) ? '이메일 주소를 확인해 주세요' : undefined}>
          <input type="email" inputMode="email" autoComplete="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </Field>
      </div>
      <Field label="문의 내용" error={tried && msg.trim().length < 5 ? '내용을 조금 더 적어 주세요' : undefined}>
        <textarea rows={4} className={inputCls + ' h-auto py-3 resize-y'} value={msg} onChange={(e) => setMsg(e.target.value)} maxLength={2000} placeholder="궁금한 점을 편하게 적어 주세요" />
      </Field>
      <ConsentLine checked={agree} onChange={setAgree} error={tried && !agree} />
      <Button type="submit" size="lg" disabled={state === 'sending'}><Mail size={16} />{state === 'sending' ? '보내는 중…' : '문의 보내기'}</Button>
      {state === 'error' && <SendError />}
    </form>
  )
}
