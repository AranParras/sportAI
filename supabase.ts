import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabase = url && anonKey ? createClient(url, anonKey) : null

export const cloudStatus = supabase
  ? 'Supabase configurat: cal acabar de configurar autenticació i polítiques de base de dades.'
  : 'Mode local actiu. Supabase encara no està connectat.' 