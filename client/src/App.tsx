import { useMemo, useState } from 'react'
import { FloorPlanUpload } from './components/FloorPlanUpload'
import { FloorPlanView } from './components/FloorPlanView'
import { LandingPage } from './components/LandingPage'
import { SignUpPage } from './components/SignUpPage'
import { Dashboard } from './components/Dashboard'
import type { FloorPlan, Pin } from './types'

type Page = 'landing' | 'signup' | 'dashboard'

interface User {
  name: string
  email: string
}

interface SavedProject {
  id: string
  name: string
  thumbnailUrl: string
}

function App() {
  const [page, setPage] = useState<Page>('landing')
  const [user, setUser] = useState<User | null>(null)
  const [floorPlan, setFloorPlan] = useState<FloorPlan | null>(null)
  const [pins, setPins] = useState<FloorPlan['pins']>([])
  const [projects, setProjects] = useState<SavedProject[]>([])

  const onUploadComplete = (fp: FloorPlan, loadedPins: FloorPlan['pins']) => {
    setFloorPlan(fp)
    setPins(loadedPins)
  }

  const onPinSaved = (pin: Pin) => {
    setPins((prev) => [...prev.filter((p) => (p as { _id?: string })._id !== (pin as { _id?: string })._id), pin])
  }

  const onPinDeleted = (pinId: string) => {
    setPins((prev) => prev.filter((p) => (p as { _id?: string })._id !== pinId))
  }

  const handleCreateAccount = (newUser: { name: string; email: string }) => {
    setUser(newUser)
    setPage('dashboard')
  }

  const handleSaveProject = () => {
    if (!floorPlan || !floorPlan._id) return
    setProjects((prev) => {
      const existing = prev.find((p) => p.id === floorPlan._id)
      const thumbnailUrl = floorPlan.imageUrl
      if (existing) {
        return prev.map((p) => (p.id === floorPlan._id ? { ...p, name: floorPlan.name, thumbnailUrl } : p))
      }
      return [...prev, { id: floorPlan._id, name: floorPlan.name, thumbnailUrl }]
    })
  }

  const handleOpenProject = (projectId: string) => {
    if (!floorPlan || floorPlan._id !== projectId) {
      // For now we keep a single in-memory project; in a fuller implementation
      // this could fetch pins + plan by id.
      return
    }
    setPage('dashboard')
  }

  const workspace = useMemo(() => {
    return !floorPlan ? (
      <FloorPlanUpload onComplete={onUploadComplete} />
    ) : (
      <FloorPlanView
        floorPlan={floorPlan}
        pins={pins}
        onPinSaved={onPinSaved}
        onPinDeleted={onPinDeleted}
        onNewFloorPlan={() => {
          setFloorPlan(null)
          setPins([])
        }}
      />
    )
  }, [floorPlan, pins])

  if (page === 'landing') {
    return (
      <LandingPage
        onStartTrial={() => setPage(user ? 'dashboard' : 'signup')}
        onSignUp={() => setPage('signup')}
      />
    )
  }

  if (page === 'signup') {
    return (
      <SignUpPage
        onCreateAccount={handleCreateAccount}
        onBackToLanding={() => setPage('landing')}
      />
    )
  }

  if (!user) {
    // Safety: if no user but we're on dashboard, send back to landing
    return (
      <LandingPage
        onStartTrial={() => setPage('signup')}
        onSignUp={() => setPage('signup')}
      />
    )
  }

  return (
    <Dashboard
      user={user}
      floorPlan={floorPlan}
      pins={pins as Pin[]}
      projects={projects}
      onUploadComplete={onUploadComplete}
      onPinSaved={onPinSaved}
      onPinDeleted={onPinDeleted}
      onNewFloorPlan={() => {
        setFloorPlan(null)
        setPins([])
      }}
      onSaveProject={handleSaveProject}
      onOpenProject={handleOpenProject}
      onSignOut={() => {
        setUser(null)
        setPage('landing')
        setProjects([])
        setFloorPlan(null)
        setPins([])
      }}
      workspace={workspace}
    />
  )
}

export default App
