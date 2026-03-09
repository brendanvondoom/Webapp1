export type PinType = 'urgent' | 'watch'

export interface Pin {
  _id?: string
  type: PinType
  x: number
  y: number
  note: string
  imageUrl?: string
  floorPlanId: string
  createdAt?: string
}

export interface FloorPlan {
  _id?: string
  name: string
  imageUrl: string
  width?: number
  height?: number
  pins: Pin[]
  createdAt?: string
}
