import { cx } from './ui'
import { PEOPLE, type Person } from './data'

const statusFill: Record<Person['status'], { fill: string; text: string; ring?: boolean }> = {
  paid: { fill: '#2563EB', text: '#fff' },
  due: { fill: '#2563EB', text: '#fff' },
  booked: { fill: '#fff', text: '#1D4FD6', ring: true },
  recruiting: { fill: '#fff', text: '#6B7A90', ring: true },
}

/** 정왕동 일대 추상 지도 + 반경 원 + 참여자 핀 */
export function AreaMap({ className, showCandidates = false, labels = true, highlight }: { className?: string; showCandidates?: boolean; labels?: boolean; highlight?: string }) {
  const cand = [[38, 50], [52, 22], [66, 70], [74, 46], [26, 28], [48, 76], [80, 64], [58, 40], [34, 72]]
  return (
    <div className={cx('relative overflow-hidden rounded-2xl bg-[#EAF1FB]', className)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <path d="M0 78 C 12 70, 18 88, 30 84 S 44 96, 52 100 L0 100Z" fill="#D3E3F7" />
        <path d="M70 0 C 76 10, 90 8, 100 14 L100 0Z" fill="#D3E3F7" />
        {[18, 36, 54, 72, 90].map((v) => <line key={'h' + v} x1="0" y1={v} x2="100" y2={v - 6} stroke="#fff" strokeWidth=".7" />)}
        {[14, 34, 56, 78].map((v) => <line key={'v' + v} x1={v} y1="0" x2={v + 8} y2="100" stroke="#fff" strokeWidth=".7" />)}
        <path d="M0 46 L100 30" stroke="#fff" strokeWidth="2.2" />
        <path d="M46 0 L58 100" stroke="#fff" strokeWidth="2.2" />
        <circle cx="52" cy="50" r="34" fill="#2563EB" fillOpacity=".06" stroke="#2563EB" strokeWidth=".5" strokeDasharray="1.6 1.4" />
        {showCandidates && cand.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.1" fill="#5A8FFB" opacity=".75" />)}
      </svg>
      {labels && (
        <>
          <span className="absolute left-[46%] top-[44%] text-[11px] font-semibold bg-white text-ink-2 px-2 py-0.5 rounded-md shadow-card">대학가</span>
          <span className="absolute left-[60%] bottom-[8%] text-[11px] font-semibold text-brand-700 bg-white/80 px-2 py-0.5 rounded-md">반경 2km</span>
          <span className="absolute left-[6%] bottom-[6%] text-[11px] text-ink-3">시화호</span>
        </>
      )}
      {PEOPLE.map((p) => {
        const s = statusFill[p.status]
        const hl = highlight === p.id
        return (
          <span key={p.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: p.x + '%', top: p.y + '%' }}>
            {(p.status === 'booked' || hl) && <span className="absolute inset-0 rounded-full bg-brand-400 pulse-ring" />}
            <span className={cx('relative flex items-center justify-center w-7 h-7 rounded-full text-[12px] font-bold shadow-card', s.ring && 'border-2', p.status === 'recruiting' && 'border-dashed')}
              style={{ background: s.fill, color: s.text, borderColor: p.status === 'booked' ? '#2563EB' : '#98A4B5' }}>
              {p.id}
            </span>
          </span>
        )
      })}
    </div>
  )
}

export function MapLegend() {
  return (
    <div className="flex flex-wrap gap-3 text-[12px] text-ink-3">
      <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-brand-600" />완료 4</span>
      <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full border-2 border-brand-600 bg-white" />예약 1</span>
      <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full border-2 border-dashed border-ink-4 bg-white" />모집 중 1</span>
    </div>
  )
}

/** 가설 줄다리기: 지지는 왼쪽, 반대는 오른쪽으로 당긴다 */
export function TugBar({ pro, con, light = false }: { pro: number; con: number; light?: boolean }) {
  const total = Math.max(1, pro + con)
  const pos = 50 + ((con - pro) / total) * 34
  return (
    <div className="relative h-7 flex items-center" role="img" aria-label={`지지 ${pro} 대 반대 ${con}`}>
      <div className="absolute inset-x-0 h-2.5 rounded-full overflow-hidden flex">
        <span className="h-full bg-brand-500" style={{ width: pos + '%' }} />
        <span className="h-full bg-coral-400 flex-1" />
      </div>
      <span className={cx('absolute top-1/2 h-7 w-px -translate-y-1/2', light ? 'bg-white/50' : 'bg-ink-4')} style={{ left: '50%' }} />
      <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-[3px] border-ink shadow-pop transition-all duration-500" style={{ left: pos + '%' }} />
    </div>
  )
}

/** 랜딩 저울: 가설이 반대 쪽으로 기운다 */
export function Scale({ pro, con }: { pro: number; con: number }) {
  const tilt = Math.max(-9, Math.min(9, (con - pro) * 3))
  return (
    <svg viewBox="0 0 400 150" className="w-full h-auto" aria-hidden="true">
      <polygon points="200,52 186,148 214,148" fill="#DCE8FF" />
      <g transform={`rotate(${tilt} 200 52)`} style={{ transition: 'transform .6s' }}>
        <line x1="20" y1="52" x2="380" y2="52" stroke="#0F1B33" strokeWidth="2" />
        <line x1="60" y1="52" x2="60" y2="70" stroke="#2563EB" strokeWidth="2" />
        <line x1="340" y1="52" x2="340" y2="70" stroke="#F2674C" strokeWidth="2" />
      </g>
      <circle cx="200" cy="52" r="6" fill="#0F1B33" />
    </svg>
  )
}

/** 가격 축: 범위 막대와 내 가격 선 */
export function PriceAxis({ min, max, ranges, marks, mine }: {
  min: number; max: number
  ranges: { from: number; to: number; label: string; tone: 'gray' | 'brand' }[]
  marks?: { at: number; label: string }[]
  mine: number
}) {
  const pct = (v: number) => ((v - min) / (max - min)) * 100
  const ticks = []
  for (let v = min; v <= max; v += 2000) ticks.push(v)
  return (
    <div className="relative pt-10 pb-8">
      <div className="relative h-24">
        {ranges.map((r, i) => (
          <div key={i} className="absolute" style={{ left: pct(r.from) + '%', width: pct(r.to) - pct(r.from) + '%', top: 14 + i * 34 }}>
            <p className="text-[12px] text-ink-3 mb-1 whitespace-nowrap">{r.label}</p>
            <div className={cx('h-2.5 rounded-full', r.tone === 'brand' ? 'bg-brand-300' : 'bg-[#D5DDE8]')} />
          </div>
        ))}
        {marks?.map((m) => (
          <div key={m.label} className="absolute -translate-x-1/2 flex flex-col items-center" style={{ left: pct(m.at) + '%', bottom: -4 }}>
            <span className="w-7 h-7 rounded-full bg-brand-100 text-brand-800 text-[12px] font-bold flex items-center justify-center border-2 border-white shadow-card">{m.label}</span>
          </div>
        ))}
        <div className="absolute top-[-30px] bottom-[-8px] w-0.5 bg-ink" style={{ left: pct(mine) + '%' }}>
          <span className="absolute -top-1 left-1.5 text-[12px] font-bold whitespace-nowrap bg-white pr-1">내 가격 {mine.toLocaleString()}원</span>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 border-t border-line-2 flex justify-between pt-1.5">
        {ticks.map((t, i) => <span key={t} className={cx('text-[11px] text-ink-4 num', i % 2 === 1 && 'max-sm:invisible')}>{t.toLocaleString()}</span>)}
      </div>
    </div>
  )
}

/** 점 100개 중 n개 */
export function DotGrid({ on, light = false }: { on: number; light?: boolean }) {
  return (
    <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px] max-w-[220px]" role="img" aria-label={`100칸 중 ${on}칸`}>
      {Array.from({ length: 100 }, (_, i) => (
        <span key={i} className={cx('aspect-square rounded-full', i < on ? (light ? 'bg-white' : 'bg-brand-600') : light ? 'bg-white/25' : 'bg-[#DCE5F2]')} />
      ))}
    </div>
  )
}
