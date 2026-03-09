import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { uploadFloorPlan } from '../api'
import type { FloorPlan } from '../types'

interface FloorPlanUploadProps {
  onComplete: (floorPlan: FloorPlan, pins: FloorPlan['pins']) => void
}

export function FloorPlanUpload({ onComplete }: FloorPlanUploadProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      if (!file) return
      setError(null)
      setLoading(true)
      try {
        const formData = new FormData()
        formData.append('floorPlan', file)
        formData.append('name', file.name.replace(/\.[^.]+$/, ''))
        const { floorPlan, pins } = await uploadFloorPlan(formData)
        onComplete(
          {
            _id: floorPlan._id,
            name: floorPlan.name,
            imageUrl: floorPlan.imageUrl,
            width: floorPlan.width,
            height: floorPlan.height,
            pins: pins as FloorPlan['pins'],
          },
          (pins as FloorPlan['pins']) || []
        )
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Upload failed')
      } finally {
        setLoading(false)
      }
    },
    [onComplete]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
    disabled: loading,
  })

  return (
    <div className="max-w-xl mx-auto">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors
          ${isDragActive ? 'border-slate-500 bg-slate-200' : 'border-slate-400 bg-white hover:bg-slate-50'}
        `}
      >
        <input {...getInputProps()} />
        {loading ? (
          <p className="text-slate-600">Uploading...</p>
        ) : (
          <>
            <p className="text-slate-700 font-medium">
              {isDragActive ? 'Drop your floor plan here' : 'Drag & drop a floor plan (image or PDF)'}
            </p>
            <p className="text-slate-500 text-sm mt-2">or click to browse</p>
          </>
        )}
      </div>
      {error && (
        <p className="mt-3 text-red-600 text-sm" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
