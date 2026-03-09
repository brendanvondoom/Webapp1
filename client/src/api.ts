const API_BASE = '/api'

export async function uploadFloorPlan(formData: FormData): Promise<{ floorPlan: { _id: string; imageUrl: string; name: string; width?: number; height?: number }; pins: unknown[] }> {
  const res = await fetch(`${API_BASE}/floor-plans`, {
    method: 'POST',
    body: formData,
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function getFloorPlan(id: string): Promise<{ floorPlan: { _id: string; imageUrl: string; name: string; width?: number; height?: number }; pins: import('./types').Pin[] }> {
  const res = await fetch(`${API_BASE}/floor-plans/${id}`)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function addPin(floorPlanId: string, formData: FormData): Promise<import('./types').Pin> {
  const res = await fetch(`${API_BASE}/floor-plans/${floorPlanId}/pins`, {
    method: 'POST',
    body: formData,
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function updatePin(floorPlanId: string, pinId: string, formData: FormData): Promise<import('./types').Pin> {
  const res = await fetch(`${API_BASE}/floor-plans/${floorPlanId}/pins/${pinId}`, {
    method: 'PATCH',
    body: formData,
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function deletePin(floorPlanId: string, pinId: string): Promise<void> {
  const res = await fetch(`${API_BASE}/floor-plans/${floorPlanId}/pins/${pinId}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error(await res.text())
}
