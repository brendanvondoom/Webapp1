import { useState } from 'react'
import { FloorPlanUpload } from './components/FloorPlanUpload'
import { FloorPlanView } from './components/FloorPlanView'
import type { FloorPlan } from './types'

function App() {
  const [floorPlan, setFloorPlan] = useState<FloorPlan | null>(null)
  const [pins, setPins] = useState<FloorPlan['pins']>([])

  const onUploadComplete = (fp: FloorPlan, loadedPins: FloorPlan['pins']) => {
    setFloorPlan(fp)
    setPins(loadedPins)
  }

  const onPinSaved = (pin: FloorPlan['pins'][0]) => {
    setPins((prev) => [...prev.filter((p) => (p as { _id?: string })._id !== (pin as { _id?: string })._id), pin])
  }

  const onPinDeleted = (pinId: string) => {
    setPins((prev) => prev.filter((p) => (p as { _id?: string })._id !== pinId))
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-slate-800 text-white px-4 py-3 shadow">
        <h1 className="text-xl font-semibold">Inspection Floor Plan</h1>
      </header>
      <main className="p-4 max-w-7xl mx-auto">
        {!floorPlan ? (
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
        )}
      </main>
    </div>
  )
}

export default App
