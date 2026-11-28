import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'

/** 화면 이름(해시). 주소창에는 #market 처럼 보인다. */
export type Route =
  | 'landing' | 'signup' | 'login' | 'participants' | 'privacy' | 'terms'
  | 'projects' | 'projects-empty' | 'new-project'
  | 'market' | 'report' | 'report-generating' | 'questions' | 'recruit'
  | 'interview' | 'review' | 'results' | 'expert' | 'checkout' | 'paid' | 'notifications'
  | 'p-apply' | 'p-home' | 'p-call'
  | 'org-teams' | 'org-budget' | 'org-templates' | 'org-contract'

export const ROUTES: Route[] = [
  'landing', 'signup', 'login', 'participants', 'privacy', 'terms', 'projects', 'projects-empty', 'new-project', 'market', 'report', 'report-generating', 'questions',
  'recruit', 'interview', 'review', 'results', 'expert', 'checkout', 'paid', 'notifications',
  'p-apply', 'p-home', 'p-call', 'org-teams', 'org-budget', 'org-templates', 'org-contract',
]

const read = (): Route => {
  const h = window.location.hash.replace('#', '') as Route
  return ROUTES.includes(h) ? h : 'landing'
}

type Ctx = { route: Route; go: (r: Route, anchor?: string) => void }
const RouterCtx = createContext<Ctx>({ route: 'landing', go: () => {} })

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(read)
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = useCallback((r: Route, anchor?: string) => {
    if (r === route && anchor) { document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' }); return }
    if (window.location.hash !== '#' + r) window.location.hash = r
    else window.scrollTo({ top: 0 })
    if (anchor) setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' }), 60)
  }, [route])
  return <RouterCtx.Provider value={{ route, go }}>{children}</RouterCtx.Provider>
}

export const useRouter = () => useContext(RouterCtx)
