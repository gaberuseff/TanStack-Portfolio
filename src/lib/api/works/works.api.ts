import { createServerSupabaseClient } from '#/lib/supabase/server'
import type { Tables } from '#/lib/supabase'
import { createServerFn } from '@tanstack/react-start'

export type SelectedWork = Pick<
  Tables<'works'>,
  | 'id'
  | 'slug'
  | 'title_en'
  | 'title_ar'
  | 'description_en'
  | 'description_ar'
  | 'image'
  | 'live_link'
  | 'source_link'
  | 'role'
  | 'tech_stack'
  | 'bg_from'
  | 'bg_to'
  | 'created_at'
>

const SELECTED_WORKS_COLUMNS =
  'id, slug, title_en, title_ar, description_en, description_ar, image, live_link, source_link, role, tech_stack, bg_from, bg_to, created_at'

export const getSelectedWorks = createServerFn({ method: 'GET' }).handler(
  async (): Promise<SelectedWork[]> => {
    const supabase = createServerSupabaseClient()

    const { data, error } = await supabase
      .from('works')
      .select(SELECTED_WORKS_COLUMNS)
      .order('created_at', { ascending: false })
      .limit(3)

    if (error) {
      throw new Error(`Failed to fetch selected works: ${error.message}`)
    }

    return data
  },
)
