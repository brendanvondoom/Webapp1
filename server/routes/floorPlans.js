import { Router } from 'express'
import { getSupabase } from '../db.js'
import { upload, uploadToCloudinary } from '../upload.js'

export const floorPlanRoutes = Router()

function toFloorPlan(row) {
  if (!row) return null
  return {
    _id: row.id,
    name: row.name,
    imageUrl: row.image_url,
    width: row.width,
    height: row.height,
  }
}

function toPin(row) {
  if (!row) return null
  return {
    _id: row.id,
    type: row.type,
    x: row.x,
    y: row.y,
    note: row.note ?? '',
    imageUrl: row.image_url,
  }
}

// POST /api/floor-plans - upload floor plan (image)
floorPlanRoutes.post('/', upload.single('floorPlan'), async (req, res) => {
  try {
    const file = req.file
    const name = req.body.name || 'Floor plan'
    if (!file) return res.status(400).json({ error: 'No file uploaded' })

    const result = await uploadToCloudinary(file.buffer, 'floor-plans')
    const supabase = getSupabase()

    const { data: fp, error: insertError } = await supabase
      .from('floor_plans')
      .insert({
        name,
        image_url: result.secure_url,
        width: result.width,
        height: result.height,
      })
      .select()
      .single()

    if (insertError) throw insertError

    res.status(201).json({
      floorPlan: toFloorPlan(fp),
      pins: [],
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message || 'Upload failed' })
  }
})

// GET /api/floor-plans/:id
floorPlanRoutes.get('/:id', async (req, res) => {
  try {
    const supabase = getSupabase()
    const { data: fp, error: fpError } = await supabase
      .from('floor_plans')
      .select('*')
      .eq('id', req.params.id)
      .single()

    if (fpError || !fp) return res.status(404).json({ error: 'Floor plan not found' })

    const { data: pins } = await supabase
      .from('pins')
      .select('*')
      .eq('floor_plan_id', req.params.id)
      .order('created_at', { ascending: true })

    res.json({
      floorPlan: toFloorPlan(fp),
      pins: (pins || []).map(toPin),
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

// POST /api/floor-plans/:id/pins
floorPlanRoutes.post('/:id/pins', upload.single('image'), async (req, res) => {
  try {
    const supabase = getSupabase()
    const { data: fp } = await supabase
      .from('floor_plans')
      .select('id')
      .eq('id', req.params.id)
      .single()

    if (!fp) return res.status(404).json({ error: 'Floor plan not found' })

    const { type, note, x, y } = req.body
    let imageUrl
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, 'pin-images')
      imageUrl = result.secure_url
    }

    const { data: pin, error: pinError } = await supabase
      .from('pins')
      .insert({
        floor_plan_id: req.params.id,
        type: type || 'watch',
        note: note ?? '',
        x: Number(x) ?? 0,
        y: Number(y) ?? 0,
        image_url: imageUrl ?? null,
      })
      .select()
      .single()

    if (pinError) throw pinError
    res.status(201).json(toPin(pin))
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

// PATCH /api/floor-plans/:id/pins/:pinId
floorPlanRoutes.patch('/:id/pins/:pinId', upload.single('image'), async (req, res) => {
  try {
    const supabase = getSupabase()
    const updates = {}
    if (req.body.type) updates.type = req.body.type
    if (req.body.note !== undefined) updates.note = req.body.note
    if (req.body.x !== undefined) updates.x = Number(req.body.x)
    if (req.body.y !== undefined) updates.y = Number(req.body.y)
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, 'pin-images')
      updates.image_url = result.secure_url
    }
    updates.updated_at = new Date().toISOString()

    const { data: pin, error } = await supabase
      .from('pins')
      .update(updates)
      .eq('id', req.params.pinId)
      .eq('floor_plan_id', req.params.id)
      .select()
      .single()

    if (error || !pin) return res.status(404).json({ error: 'Pin not found' })
    res.json(toPin(pin))
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

// DELETE /api/floor-plans/:id/pins/:pinId
floorPlanRoutes.delete('/:id/pins/:pinId', async (req, res) => {
  try {
    const supabase = getSupabase()
    const { error } = await supabase
      .from('pins')
      .delete()
      .eq('id', req.params.pinId)
      .eq('floor_plan_id', req.params.id)

    if (error) throw error
    res.status(204).send()
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})
