import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, CreditCard, LogOut, Settings } from 'lucide-react'
import { useRouter } from './router'
import { Avatar, Button, Check2, Field, Modal, cx, inputCls, toast } from './ui'

type Who = 'team' | 'participant' | 'org'
const PROFILE: Record<Who, { label: string; tone: 'solid' | 'brand'; name: string; email: string; sub: string }> = {
  team: { label: '한', tone: 'solid', name: '한지우', email: 'team@example.com', sub: '미나리 한 끼 팀 · 창업팀' },
  participant: { label: '예', tone: 'brand', name: '김예린', email: 'yerin@example.com', sub: '인터뷰 참여자' },
  org: { label: 'O', tone: 'solid', name: '기관 담당자', email: 'startup@example.ac.kr', sub: 'OO대학교 창업지원단' },
}

/** 오른쪽 위 계정 버튼: 계정 설정·결제 내역·로그아웃 (시연용, 실제 계정과 연결되지 않아요) */
export function AccountMenu({ who }: { who: Who }) {
  const { go } = useRouter()
  const me = PROFILE[who]
  const [open, setOpen] = useState(false)
  const [settings, setSettings] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    window.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', close); window.removeEventListener('keydown', esc) }
  }, [open])
  const items: { icon: ReactNode; label: string; run: () => void }[] = [
    { icon: <Settings size={16} />, label: '계정 설정', run: () => setSettings(true) },
    ...(who === 'team' ? [{ icon: <CreditCard size={16} />, label: '결제 내역', run: () => go('checkout') }] : []),
    { icon: <LogOut size={16} />, label: '로그아웃', run: () => { toast('로그아웃했어요'); go('landing') } },
  ]
  return (
    <div className="relative" ref={box}>
      <button type="button" aria-haspopup="menu" aria-expanded={open} aria-label="계정 메뉴" onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 rounded-full pr-1 hover:bg-canvas focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-100">
        <Avatar label={me.label} tone={me.tone} size={34} />
        <ChevronDown size={14} className={cx('text-ink-3 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-12 w-[240px] rounded-2xl bg-white border border-line shadow-pop p-2 z-50 rise">
          <div className="px-3 py-2.5 border-b border-line mb-1">
            <p className="font-bold text-[14px]">{me.name}</p>
            <p className="text-[12px] text-ink-3">{me.sub}</p>
          </div>
          {items.map((it) => (
            <button key={it.label} type="button" role="menuitem" onClick={() => { setOpen(false); it.run() }}
              className="w-full flex items-center gap-2.5 h-10 px-3 rounded-lg text-[14px] text-ink-2 hover:bg-canvas">
              <span className="text-ink-3">{it.icon}</span>{it.label}
            </button>
          ))}
        </div>
      )}
      <SettingsModal open={settings} who={who} onClose={() => setSettings(false)} />
    </div>
  )
}

function SettingsModal({ open, who, onClose }: { open: boolean; who: Who; onClose: () => void }) {
  const me = PROFILE[who]
  const [name, setName] = useState(me.name)
  const [mailNews, setMailNews] = useState(true)
  const [kakao, setKakao] = useState(who !== 'org')
  const [news, setNews] = useState(false)
  return (
    <Modal open={open} onClose={onClose} title="계정 설정">
      <div className="space-y-4">
        <Field label={who === 'org' ? '담당자 이름' : '이름'}><input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} maxLength={30} /></Field>
        <Field label="이메일" hint="로그인할 때 쓰는 주소예요. 시연 화면이라 바꿀 수 없어요."><input className={inputCls + ' bg-canvas text-ink-3'} value={me.email} readOnly /></Field>
        <div className="space-y-3 pt-1">
          <p className="text-[13px] font-semibold text-ink-2">알림 받기</p>
          <Check2 checked={mailNews} onChange={setMailNews} label={who === 'participant' ? '조건에 맞는 새 인터뷰 공고' : who === 'org' ? '팀 진행 상황 주간 요약' : '인터뷰 예약·후보 지원 알림'} sub="이메일로 받아요" />
          <Check2 checked={kakao} onChange={setKakao} label="인터뷰 하루 전 알림" sub="카카오톡 알림톡으로 받아요" />
          <Check2 checked={news} onChange={setNews} label="새 기능 소식" sub="선택 · 한 달에 한 번 이하" />
        </div>
        <div className="flex justify-between items-center pt-2">
          <button type="button" className="text-[13px] text-ink-4 hover:text-coral-600" onClick={() => { onClose(); toast('탈퇴 요청은 문의하기로 남겨 주세요 (시연 화면)') }}>회원 탈퇴</button>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={onClose}>취소</Button>
            <Button onClick={() => { onClose(); toast('계정 설정을 저장했어요') }}>저장</Button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
