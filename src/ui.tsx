import { useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Check, X } from 'lucide-react'

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')
export const won = (n: number) => n.toLocaleString('ko-KR')

/** 마이크로 로고: 눈금 링 + 조준선 + 초점 점 ("고객 검증을 미세하게") */
export function LogoMark({ size = 28, invert = false }: { size?: number; invert?: boolean }) {
  const bg = invert ? '#FFFFFF' : '#2563EB'
  const fg = invert ? '#2563EB' : '#FFFFFF'
  const ticks = Array.from({ length: 24 }, (_, i) => i)
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill={bg} />
      <circle cx="16" cy="16" r="9.2" fill="none" stroke={fg} strokeWidth="1.6" />
      {ticks.map((i) => {
        const a = (i / 24) * Math.PI * 2
        const long = i % 6 === 0
        const r1 = 9.2, r2 = long ? 6.6 : 7.8
        return <line key={i} x1={16 + r1 * Math.cos(a)} y1={16 + r1 * Math.sin(a)} x2={16 + r2 * Math.cos(a)} y2={16 + r2 * Math.sin(a)} stroke={fg} strokeWidth={long ? 1.3 : 0.7} strokeLinecap="round" opacity={long ? 1 : 0.75} />
      })}
      <circle cx="19" cy="13.2" r="2.3" fill={invert ? '#5A8FFB' : '#BCD3FF'} />
    </svg>
  )
}

export function Logo({ invert = false, onClick }: { invert?: boolean; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className={cx('flex items-center gap-2 font-extrabold text-[17px] tracking-tight', invert ? 'text-white' : 'text-ink')}>
      <LogoMark invert={invert} />
      <span>마이크로</span>
    </button>
  )
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'soft' | 'white' | 'coral' | 'outlineWhite'
  size?: 'sm' | 'md' | 'lg'
  full?: boolean
}
export function Button({ variant = 'primary', size = 'md', full, className, children, ...p }: BtnProps) {
  const v = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700 disabled:bg-brand-200',
    secondary: 'bg-white text-ink border border-line-2 hover:border-ink-4 hover:bg-canvas',
    ghost: 'text-ink-2 hover:bg-canvas',
    soft: 'bg-brand-50 text-brand-700 hover:bg-brand-100',
    white: 'bg-white text-brand-700 hover:bg-brand-50',
    coral: 'bg-coral-500 text-white hover:bg-coral-600',
    outlineWhite: 'border border-white/40 text-white hover:bg-white/10',
  }[variant]
  const s = { sm: 'h-9 px-3 text-[13px] rounded-lg', md: 'h-11 px-4 text-[14px] rounded-xl', lg: 'h-12 px-5 text-[15px] rounded-xl' }[size]
  return (
    <button type="button" className={cx('inline-flex items-center justify-center gap-1.5 font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed', v, s, full && 'w-full', className)} {...p}>
      {children}
    </button>
  )
}

export function Card({ className, children, id }: { className?: string; children: ReactNode; id?: string }) {
  return <section id={id} className={cx('bg-white rounded-2xl border border-line shadow-card', className)}>{children}</section>
}

export function CardHead({ title, right, sub }: { title: ReactNode; right?: ReactNode; sub?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 mb-4">
      <div>
        <h3 className="text-[16px] font-bold text-ink">{title}</h3>
        {sub && <p className="text-[13px] text-ink-3 mt-0.5">{sub}</p>}
      </div>
      {right && <div className="text-[13px] text-ink-3 shrink-0">{right}</div>}
    </div>
  )
}

type Tone = 'brand' | 'coral' | 'amber' | 'mint' | 'gray' | 'ink' | 'white'
const toneCls: Record<Tone, string> = {
  brand: 'bg-brand-50 text-brand-700',
  coral: 'bg-coral-50 text-coral-600',
  amber: 'bg-amber2-50 text-amber2-700',
  mint: 'bg-mint-50 text-mint-700',
  gray: 'bg-[#EEF2F7] text-ink-2',
  ink: 'bg-ink text-white',
  white: 'bg-white/15 text-white',
}
export function Badge({ tone = 'gray', children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return <span className={cx('inline-flex items-center gap-1 h-[22px] px-2 rounded-md text-[12px] font-semibold whitespace-nowrap', toneCls[tone], className)}>{children}</span>
}
export const ExampleBadge = ({ light = false }: { light?: boolean }) => <Badge tone={light ? 'white' : 'brand'}>예시</Badge>

/** 값의 출처 표시: 자료 / AI 추정 / 내 가정 */
export function SourceTag({ kind }: { kind: 'data' | 'ai' | 'mine' }) {
  if (kind === 'data') return <Badge tone="gray">자료</Badge>
  if (kind === 'ai') return <Badge tone="brand">AI 추정</Badge>
  return <Badge tone="amber">내 가정</Badge>
}

const avatarTone: Record<string, string> = {
  brand: 'bg-brand-100 text-brand-800',
  coral: 'bg-coral-100 text-coral-600',
  gray: 'bg-[#EEF2F7] text-ink-2',
  solid: 'bg-brand-600 text-white',
  white: 'bg-white text-brand-700',
}
export function Avatar({ label, tone = 'brand', size = 32 }: { label: string; tone?: keyof typeof avatarTone; size?: number }) {
  return (
    <span className={cx('inline-flex items-center justify-center rounded-full font-bold shrink-0', avatarTone[tone])} style={{ width: size, height: size, fontSize: Math.max(12, size * 0.42) }}>
      {label}
    </span>
  )
}

/** 가설 근거 막대: 지지(파랑)·반대(산호)·남음(회색) 칸 */
export function EvidenceBar({ pro, con, total = 6, thin = false }: { pro: number; con: number; total?: number; thin?: boolean }) {
  const cells = Array.from({ length: total }, (_, i) => (i < pro ? 'pro' : i < pro + con ? 'con' : 'left'))
  return (
    <div className="flex gap-[3px]" role="img" aria-label={`지지 ${pro}, 반대 ${con}, 남음 ${total - pro - con}`}>
      {cells.map((c, i) => (
        <span key={i} className={cx('flex-1 rounded-full', thin ? 'h-1.5' : 'h-2', c === 'pro' ? 'bg-brand-500' : c === 'con' ? 'bg-coral-400' : 'bg-[#E6ECF4]')} />
      ))}
    </div>
  )
}

export function Check2({ checked, onChange, label, sub }: { checked: boolean; onChange: (v: boolean) => void; label: ReactNode; sub?: ReactNode }) {
  return (
    <label className="flex items-start gap-3 cursor-pointer select-none py-1">
      <span className={cx('mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors', checked ? 'bg-brand-600 border-brand-600' : 'bg-white border-line-2')}>
        {checked && <Check size={14} strokeWidth={3} className="text-white" />}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>
        <span className="text-[14px] text-ink">{label}</span>
        {sub && <span className="block text-[12px] text-ink-3 mt-0.5">{sub}</span>}
      </span>
    </label>
  )
}

export function Segmented<T extends string>({ options, value, onChange, size = 'md' }: { options: { v: T; label: ReactNode }[]; value: T; onChange: (v: T) => void; size?: 'sm' | 'md' }) {
  return (
    <div className="inline-flex p-1 bg-[#EEF2F7] rounded-xl gap-1 max-w-full overflow-x-auto no-scrollbar">
      {options.map((o) => (
        <button key={o.v} type="button" onClick={() => onChange(o.v)}
          className={cx('rounded-lg font-semibold whitespace-nowrap transition-colors', size === 'sm' ? 'h-8 px-3 text-[13px]' : 'h-10 px-4 text-[14px]', value === o.v ? 'bg-white text-ink shadow-card' : 'text-ink-3 hover:text-ink-2')}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick}
      className={cx('h-10 px-4 rounded-xl text-[14px] font-medium border transition-colors whitespace-nowrap', active ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-ink-2 border-line-2 hover:border-brand-300')}>
      {children}
    </button>
  )
}

export function Field({ label, hint, children, error }: { label: string; hint?: string; children: ReactNode; error?: string }) {
  return (
    <label className="block">
      <span className="block text-[13px] font-semibold text-ink-2 mb-1.5">{label}</span>
      {children}
      {error ? <span className="block text-[12px] text-coral-600 mt-1">{error}</span> : hint && <span className="block text-[12px] text-ink-3 mt-1">{hint}</span>}
    </label>
  )
}
export const inputCls = 'w-full h-12 px-4 rounded-xl border border-line-2 bg-white text-[16px] text-ink placeholder:text-ink-4 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 transition'

export function Footnote({ children }: { children?: ReactNode }) {
  return <p className="text-[12px] text-ink-4 mt-8">{children ?? '화면 속 프로젝트·인물·숫자는 시연용 예시입니다.'}</p>
}

export function PageHead({ eyebrow, title, right }: { eyebrow?: ReactNode; title: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
      <div>
        {eyebrow && <p className="text-[13px] text-ink-3 mb-1">{eyebrow}</p>}
        <h1 className="text-[24px] sm:text-[28px] font-extrabold tracking-tight leading-tight">{title}</h1>
      </div>
      {right && <div className="flex flex-wrap gap-2">{right}</div>}
    </div>
  )
}

/** 화면 하단 토스트 */
let pushToast: (m: string) => void = () => {}
export const toast = (m: string) => pushToast(m)
export function Toaster() {
  const [msg, setMsg] = useState<string | null>(null)
  useEffect(() => {
    let t: number
    pushToast = (m) => { setMsg(m); clearTimeout(t); t = window.setTimeout(() => setMsg(null), 2600) }
  }, [])
  if (!msg) return null
  return (
    <div className="fixed left-1/2 -translate-x-1/2 bottom-6 z-[60] rise">
      <div className="flex items-center gap-2 bg-ink text-white text-[14px] px-4 py-3 rounded-xl shadow-pop max-w-[92vw]">
        <Check size={16} className="text-brand-300 shrink-0" /> <span>{msg}</span>
      </div>
    </div>
  )
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/40 p-0 sm:p-6" onClick={onClose}>
      <div role="dialog" aria-label={title} className="bg-white w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl shadow-pop p-6 rise max-h-[88vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[18px] font-bold">{title}</h2>
          <button type="button" aria-label="닫기" onClick={onClose} className="w-9 h-9 rounded-lg hover:bg-canvas flex items-center justify-center"><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  )
}
