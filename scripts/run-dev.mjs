import { spawn } from 'child_process'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'
import kill from 'kill-port'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const clientDir = path.join(root, 'client')
const serverDir = path.join(root, 'server')
const SERVER_PORT = 3001

// Ensure dependencies are installed
if (!fs.existsSync(path.join(serverDir, 'node_modules', 'dotenv'))) {
  console.error('Server dependencies missing. From project root run: npm run install:all  (or: cd server && npm install)')
  process.exit(1)
}

// Free port so the server can bind (avoids EADDRINUSE from previous runs)
await kill(SERVER_PORT).catch(() => {})

const client = spawn('node', ['node_modules/vite/bin/vite.js'], {
  cwd: clientDir,
  stdio: 'inherit',
})
const server = spawn('node', ['--watch', 'server.js'], {
  cwd: serverDir,
  stdio: 'inherit',
})

const killAll = () => {
  client.kill()
  server.kill()
}
process.on('SIGINT', killAll)
process.on('SIGTERM', killAll)

client.on('error', (err) => console.error('Client error:', err))
server.on('error', (err) => console.error('Server error:', err))
