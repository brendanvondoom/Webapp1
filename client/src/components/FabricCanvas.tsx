import { useEffect, useRef, useState } from 'react'
import { Canvas, Circle, FabricImage } from 'fabric'
import type { Pin } from '../types'

const PIN_RADIUS = 12
const PIN_COLORS = { urgent: '#dc2626', watch: '#eab308' }

interface FabricCanvasProps {
  imageUrl: string
  pins: Pin[]
  onCanvasClick: (x: number, y: number) => void
  onPinClick: (pin: Pin) => void
  onPinDelete: (pinId: string) => void
}

export function FabricCanvas({
  imageUrl,
  pins,
  onCanvasClick,
  onPinClick,
  onPinDelete,
}: FabricCanvasProps) {
  const canvasElRef = useRef<HTMLCanvasElement>(null)
  const canvasRef = useRef<Canvas | null>(null)
  const imageRef = useRef<FabricImage | null>(null)
  const pinObjectsRef = useRef<Map<string, Circle>>(new Map())
  const [ready, setReady] = useState(false)

  // Init canvas and load floor plan image
  useEffect(() => {
    const el = canvasElRef.current
    if (!el) return

    const canvas = new Canvas(el, {
      width: 900,
      height: 600,
      backgroundColor: '#e2e8f0',
      selection: false,
    })
    canvasRef.current = canvas

    FabricImage.fromURL(imageUrl, { crossOrigin: 'anonymous' })
      .then((img) => {
        if (!img || !canvasRef.current) return
        const c = canvasRef.current
        const maxW = 900
        const maxH = 600
        const scale = Math.min(maxW / (img.width ?? 1), maxH / (img.height ?? 1), 1)
        img.scale(scale)
        img.set({ left: 0, top: 0, selectable: false, evented: false })
        c.add(img)
        c.sendObjectToBack(img)
        imageRef.current = img
        setReady(true)
        c.requestRenderAll()
      })
      .catch(() => setReady(true))

    return () => {
      canvas.dispose()
      canvasRef.current = null
      imageRef.current = null
      pinObjectsRef.current.clear()
    }
  }, [imageUrl])

  // Sync pins to canvas (add/update/remove)
  useEffect(() => {
    const canvas = canvasRef.current
    const img = imageRef.current
    if (!canvas || !img || !ready) return

    const imgLeft = img.left ?? 0
    const imgTop = img.top ?? 0
    const imgW = img.width ?? 1
    const imgH = img.height ?? 1
    const scale = img.scaleX ?? 1

    const currentIds = new Set(pins.map((p) => (p as Pin & { _id?: string })._id).filter(Boolean))

    // Remove pins that are no longer in the list
    pinObjectsRef.current.forEach((circle, id) => {
      if (!currentIds.has(id)) {
        canvas.remove(circle)
        pinObjectsRef.current.delete(id)
      }
    })

    pins.forEach((pin) => {
      const id = (pin as Pin & { _id?: string })._id
      if (!id) return
      const x = imgLeft + (pin.x / imgW) * imgW * scale
      const y = imgTop + (pin.y / imgH) * imgH * scale
      const color = PIN_COLORS[pin.type] ?? PIN_COLORS.watch

      let circle = pinObjectsRef.current.get(id)
      if (circle) {
        circle.set({ left: x - PIN_RADIUS, top: y - PIN_RADIUS, fill: color })
      } else {
        circle = new Circle({
          radius: PIN_RADIUS,
          left: x - PIN_RADIUS,
          top: y - PIN_RADIUS,
          fill: color,
          stroke: '#1e293b',
          strokeWidth: 2,
          selectable: true,
          hasControls: false,
          hasBorders: true,
          data: { pinId: id, pin },
        })
        circle.on('mousedblclick', () => {
          const pid = (circle.data as { pinId?: string })?.pinId
          if (pid) onPinDelete(pid)
        })
        circle.on('mousedown', (e) => {
          e.e?.stopPropagation()
          const p = (circle.data as { pin?: Pin })?.pin
          if (p) onPinClick(p)
        })
        canvas.add(circle)
        pinObjectsRef.current.set(id, circle)
      }
    })

    canvas.requestRenderAll()
  }, [pins, ready, onPinClick, onPinDelete])

  // Canvas click: add new pin (convert to image coordinates)
  useEffect(() => {
    const canvas = canvasRef.current
    const img = imageRef.current
    if (!canvas || !img || !ready) return

    const handler = (e: { absolutePointer?: { x: number; y: number }; target?: unknown }) => {
      if (e.target) return // clicked on an object (e.g. pin)
      const pt = e.absolutePointer
      if (!pt || !img) return
      const imgLeft = img.left ?? 0
      const imgTop = img.top ?? 0
      const scale = img.scaleX ?? 1
      const imgW = img.width ?? 1
      const imgH = img.height ?? 1
      const imageX = (pt.x - imgLeft) / scale
      const imageY = (pt.y - imgTop) / scale
      if (imageX >= 0 && imageX <= imgW && imageY >= 0 && imageY <= imgH) {
        onCanvasClick(Math.round(imageX), Math.round(imageY))
      }
    }

    canvas.on('mouse:down', handler)
    return () => canvas.off('mouse:down', handler)
  }, [ready, onCanvasClick])

  return (
    <div className="relative rounded-xl overflow-hidden border border-slate-300 shadow-sm bg-slate-200">
      <canvas ref={canvasElRef} width={900} height={600} className="block" />
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-200 text-slate-500 pointer-events-none">
          Loading floor plan...
        </div>
      )}
    </div>
  )
}
