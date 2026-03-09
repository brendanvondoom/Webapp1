import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.SUPABASE_URL
const SUPABASE_KEY =
  process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY

function getSupabase() {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    throw new Error(
      'Missing SUPABASE_URL or SUPABASE_ANON_KEY/SUPABASE_SERVICE_ROLE_KEY in .env'
    )
  }
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false },
  })
}

export async function connectDb() {
  try {
    const supabase = getSupabase()
    const { error } = await supabase.from('floor_plans').select('id').limit(1)
    if (error && error.code !== 'PGRST116') {
      throw error
    }
    console.log('Supabase connected')
  } catch (err) {
    console.error('Supabase connection error:', err.message)
    process.exit(1)
  }
}

export { getSupabase }
