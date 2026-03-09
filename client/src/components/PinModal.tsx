import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import type { Pin, PinType } from '../types'

interface PinModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (data: { type: PinType; note: string; imageFile?: File }) => void
  onDelete?: () => void
  initialPin?: Pin | null
  pendingPosition?: { x: number; y: number } | null
}

export function PinModal({ isOpen, onClose, onSave, onDelete, initialPin, pendingPosition }: PinModalProps) {
  const [type, setType] = useState<PinType>(initialPin?.type ?? 'watch')
  const [note, setNote] = useState(initialPin?.note ?? '')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(initialPin?.imageUrl ?? null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      setImageFile(file)
      setPreviewUrl(URL.createObjectURL(file))
    }
  }, [])

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'] },
    maxFiles: 1,
  })

  const handleSave = () => {
    onSave({ type, note, imageFile: imageFile ?? undefined })
    setType('watch')
    setNote('')
    setImageFile(null)
    setPreviewUrl(null)
    onClose()
  }

  const handleClose = () => {
    setType(initialPin?.type ?? 'watch')
    setNote(initialPin?.note ?? '')
    setImageFile(null)
    setPreviewUrl(initialPin?.imageUrl ?? null)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={handleClose}>
      <div
        className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold text-slate-800 mb-4">
          {initialPin ? 'Edit pin' : 'Add pin'}
          {pendingPosition != null && (
            <span className="block text-sm font-normal text-slate-500 mt-1">
              Position: ({Math.round(pendingPosition.x)}, {Math.round(pendingPosition.y)})
            </span>
          )}
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Pin type</label>
            <div className="flex gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="pinType"
                  value="urgent"
                  checked={type === 'urgent'}
                  onChange={() => setType('urgent')}
                  className="text-urgent"
                />
                <span className="text-slate-700">Urgent (red)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="pinType"
                  value="watch"
                  checked={type === 'watch'}
                  onChange={() => setType('watch')}
                  className="text-watch"
                />
                <span className="text-slate-700">Watch (yellow)</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Note</label>
            <textarea
              value={note}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNote(e.target.value)}
              placeholder="Add inspection note..."
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Image (optional)</label>
            <div
              {...getRootProps()}
              className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center cursor-pointer hover:border-slate-500 transition-colors"
            >
              <input {...getInputProps()} />
              {previewUrl ? (
                <div className="space-y-2">
                  <img src={previewUrl} alt="Preview" className="max-h-32 mx-auto rounded object-contain" />
                  <p className="text-sm text-slate-500">Click or drop to replace</p>
                </div>
              ) : (
                <p className="text-slate-500 text-sm">Drop an image or click to upload</p>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 mt-6">
          {initialPin && onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="px-3 py-2 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50"
            >
              Delete pin
            </button>
          )}
          <div className="ml-auto flex gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700"
            >
              Save pin
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
