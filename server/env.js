import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const envPath = path.join(__dirname, '.env')
const result = dotenv.config({ path: envPath })
if (result.error) {
  console.error('Could not load .env from', envPath, result.error.message)
}
