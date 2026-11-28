import { RouterProvider, useRouter } from './router'
import { DemoNav } from './shells'
import { Toaster } from './ui'
import { Auth, Landing } from './screens/public'
import { Market, NewProject, Projects, ProjectsEmpty, Recruit, Report } from './screens/team1'
import { Checkout, Expert, InterviewTeam, Notifications, Paid, Results, Review } from './screens/team2'
import { ParticipantApply, ParticipantCall, ParticipantHome } from './screens/participant'
import { OrgBudget, OrgContract, OrgTeams, OrgTemplates } from './screens/org'
import { Participants, Privacy, Terms } from './screens/info'
import { Questions } from './screens/questions'

function Screen() {
  const { route } = useRouter()
  switch (route) {
    case 'landing': return <Landing />
    case 'signup': return <Auth mode="signup" />
    case 'login': return <Auth mode="login" />
    case 'participants': return <Participants />
    case 'privacy': return <Privacy />
    case 'terms': return <Terms />
    case 'projects': return <Projects />
    case 'projects-empty': return <ProjectsEmpty />
    case 'new-project': return <NewProject />
    case 'market': return <Market />
    case 'report': return <Report />
    case 'report-generating': return <Report generating />
    case 'questions': return <Questions />
    case 'recruit': return <Recruit />
    case 'interview': return <InterviewTeam />
    case 'review': return <Review />
    case 'results': return <Results />
    case 'expert': return <Expert />
    case 'checkout': return <Checkout />
    case 'paid': return <Paid />
    case 'notifications': return <Notifications />
    case 'p-apply': return <ParticipantApply />
    case 'p-home': return <ParticipantHome />
    case 'p-call': return <ParticipantCall />
    case 'org-teams': return <OrgTeams />
    case 'org-budget': return <OrgBudget />
    case 'org-templates': return <OrgTemplates />
    case 'org-contract': return <OrgContract />
  }
}

export default function App() {
  return (
    <RouterProvider>
      <Screen />
      <DemoNav />
      <Toaster />
    </RouterProvider>
  )
}
