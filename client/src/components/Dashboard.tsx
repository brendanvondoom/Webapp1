import type { FC, ReactNode } from 'react'
import type { FloorPlan, Pin } from '../types'

interface SavedProject {
  id: string
  name: string
  thumbnailUrl: string
  createdAt?: string
}

interface DashboardProps {
  user: { name: string; email: string }
  floorPlan: FloorPlan | null
  pins: Pin[]
  projects: SavedProject[]
  onUploadComplete: (floorPlan: FloorPlan, pins: Pin[]) => void
  onPinSaved: (pin: Pin) => void
  onPinDeleted: (pinId: string) => void
  onNewFloorPlan: () => void
  onSaveProject: () => void
  onOpenProject: (projectId: string) => void
  onSignOut: () => void
  workspace: ReactNode
}

export const Dashboard: FC<DashboardProps> = ({
  user,
  floorPlan,
  pins,
  projects,
  onSaveProject,
  onOpenProject,
  onSignOut,
  workspace,
}) => {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">InspectPin dashboard</p>
            <p className="text-xs text-slate-500">Welcome back, {user.name}</p>
          </div>
          <div className="flex items-center gap-3">
            {floorPlan && (
              <button
                type="button"
                onClick={onSaveProject}
                className="px-3 py-1.5 text-xs md:text-sm rounded-lg bg-sky-600 text-white hover:bg-sky-500 shadow-sm"
              >
                Save project to dashboard
              </button>
            )}
            <button
              type="button"
              onClick={onSignOut}
              className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-4 md:py-6 flex flex-col gap-4 md:flex-row">
        {/* Projects list */}
        <aside className="w-full md:w-64 md:flex-shrink-0">
          <div className="rounded-xl bg-white border border-slate-200 shadow-sm p-4 h-full">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">My projects</h2>
            {projects.length === 0 ? (
              <p className="text-xs text-slate-500">
                No saved projects yet. Upload a floor plan and click &ldquo;Save project to dashboard&rdquo;.
              </p>
            ) : (
              <ul className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                {projects.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => onOpenProject(p.id)}
                      className="w-full flex items-center gap-3 rounded-lg border border-slate-200 hover:border-sky-400 hover:bg-sky-50/60 px-2 py-2 text-left"
                    >
                      <div className="h-9 w-9 rounded-md bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center">
                        {p.thumbnailUrl ? (
                          <img src={p.thumbnailUrl} alt={p.name} className="h-full w-full object-cover" />
                        ) : (
                          <span className="text-[10px] text-slate-400">Plan</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-slate-900 truncate">{p.name}</p>
                        <p className="text-[10px] text-slate-500">
                          {pins.filter((pin) => pin.floorPlanId === p.id).length || 0} pins
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>

        {/* Workspace */}
        <section className="flex-1 rounded-xl bg-white border border-slate-200 shadow-sm p-4">
          {workspace}
        </section>
      </main>
    </div>
  )
}

