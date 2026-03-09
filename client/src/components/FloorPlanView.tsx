import { useCallback, useEffect, useRef, useState } from 'react'
import { FabricCanvas } from './FabricCanvas'
import { PinModal } from './PinModal'
import { addPin, updatePin, deletePin } from '../api'
import type { FloorPlan, Pin, PinType } from '../types'

interface FloorPlanViewProps {
  floorPlan: FloorPlan
  pins: FloorPlan['pins']
  onPinSaved: (pin: Pin) => void
  onPinDeleted: (pinId: string) => void
  onNewFloorPlan: () => void
}

export function FloorPlanView({
  floorPlan,
  pins,
  onPinSaved,
  onPinDeleted,
  onNewFloorPlan,
}: FloorPlanViewProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingPin, setEditingPin] = useState<Pin | null>(null)
  const [pendingPosition, setPendingPosition] = useState<{ x: number; y: number } | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const openModalForNewPin = useCallback((x: number, y: number) => {
    setEditingPin(null)
    setPendingPosition({ x, y })
    setModalOpen(true)
  }, [])

  const openModalForEdit = useCallback((pin: Pin) => {
    setEditingPin(pin)
    setPendingPosition(null)
    setModalOpen(true)
  }, [])

  const handleSavePin = useCallback(
    async (data: { type: PinType; note: string; imageFile?: File }) => {
      if (!floorPlan._id) return
      setError(null)
      setSaving(true)
      try {
        const formData = new FormData()
        formData.append('type', data.type)
        formData.append('note', data.note)
        formData.append('x', String(editingPin ? editingPin.x : pendingPosition!.x))
        formData.append('y', String(editingPin ? editingPin.y : pendingPosition!.y))
        if (data.imageFile) formData.append('image', data.imageFile)

        if (editingPin?._id) {
          const updated = await updatePin(floorPlan._id, editingPin._id, formData)
          onPinSaved(updated)
        } else {
          const created = await addPin(floorPlan._id, formData)
          onPinSaved(created)
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to save pin')
      } finally {
        setSaving(false)
      }
    },
    [floorPlan._id, editingPin, pendingPosition, onPinSaved]
  )

  const handleDeletePin = useCallback(
    async (pinId: string) => {
      if (!floorPlan._id) return
      try {
        await deletePin(floorPlan._id, pinId)
        onPinDeleted(pinId)
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to delete pin')
      }
    },
    [floorPlan._id, onPinDeleted]
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="text-lg font-semibold text-slate-800">{floorPlan.name}</h2>
        <button
          type="button"
          onClick={onNewFloorPlan}
          className="text-sm text-slate-600 hover:text-slate-800 underline"
        >
          Upload a different floor plan
        </button>
      </div>

      {error && (
        <p className="text-red-600 text-sm" role="alert">
          {error}
        </p>
      )}

      <FabricCanvas
        imageUrl={floorPlan.imageUrl}
        pins={pins}
        onCanvasClick={openModalForNewPin}
        onPinClick={openModalForEdit}
        onPinDelete={handleDeletePin}
      />

      <PinModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSavePin}
        onDelete={
          editingPin?._id
            ? async () => {
                await handleDeletePin(editingPin._id!)
                setModalOpen(false)
                setEditingPin(null)
              }
            : undefined
        }
        initialPin={editingPin}
        pendingPosition={pendingPosition ?? undefined}
      />

      {saving && (
        <p className="text-slate-500 text-sm">Saving...</p>
      )}
    </div>
  )
}
