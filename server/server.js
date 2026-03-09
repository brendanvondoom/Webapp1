import './env.js'
import express from 'express'
import cors from 'cors'
import { connectDb } from './db.js'
import { floorPlanRoutes } from './routes/floorPlans.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', credentials: true }))
app.use(express.json())

// Floor plan + pin APIs
app.use('/api/floor-plans', floorPlanRoutes)
app.get('/api/health', (_, res) => res.json({ ok: true }))

async function start() {
  await connectDb()
  const server = app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`))
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. From project root run: npx kill-port ${PORT}`)
      process.exit(1)
    }
    throw err
  })
}
start().catch((err) => {
  console.error(err)
  process.exit(1)
})
