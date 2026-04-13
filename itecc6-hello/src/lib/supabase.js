import { createClient } from '@supabase/supabase-js'
 const supabaseUrl = 'https://jnhubbfoavsbidixgjyn.supabase.co'
 const supabaseKey = 'sb_publishable_QOuOmTaZgS9nAyEy6J_vlw_pCKFwqS8'
 export const supabase = createClient(supabaseUrl, supabaseKey)