import { createServerClient } from '@supabase/ssr'
import { getCookies, setCookie } from '@tanstack/react-start/server'
import type { Database } from './database.types'

function getServerSupabaseEnv() {
  const url = process.env.VITE_SUPABASE_URL ?? import.meta.env.VITE_SUPABASE_URL
  const publishableKey =
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

  if (!url || !publishableKey) {
    throw new Error(
      'Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY environment variables.',
    )
  }

  return { url, publishableKey }
}

export function createServerSupabaseClient() {
  const { url, publishableKey } = getServerSupabaseEnv()

  return createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return Object.entries(getCookies()).map(([name, value]) => ({
          name,
          value,
        }))
      },
      setAll(cookies) {
        try {
          cookies.forEach(({ name, value, options }) => {
            setCookie(name, value, options)
          })
        } catch {
          // Ignored when called in a read-only server render context where
          // response headers can no longer be mutated.
        }
      },
    },
  })
}
