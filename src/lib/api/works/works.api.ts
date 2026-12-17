import { createServerSupabaseClient } from '#/lib/supabase/server'
import type { Tables } from '#/lib/supabase'
import { createServerFn } from '@tanstack/react-start'

export type SelectedWork = Pick<
  Tables<'works'>,
  'id' | 'slug' | 'title_en' | 'title_ar' | 'image' | 'tech_stack'
>

export type WorkDetail = Pick<
  Tables<'works'>,
  | 'id'
  | 'slug'
  | 'title_en'
  | 'title_ar'
  | 'description_en'
  | 'description_ar'
  | 'features_en'
  | 'features_ar'
  | 'image'
  | 'live_link'
  | 'source_link'
  | 'tech_stack'
>

const WORK_CARD_COLUMNS = 'id, slug, title_en, title_ar, image, tech_stack'

const WORK_DETAIL_COLUMNS =
  'id, slug, title_en, title_ar, description_en, description_ar, features_en, features_ar, image, live_link, source_link, tech_stack'

export const getSelectedWorks = createServerFn({ method: 'GET' }).handler(
  async (): Promise<SelectedWork[]> => {
    const supabase = createServerSupabaseClient()

    const { data, error } = await supabase
      .from('works')
      .select(WORK_CARD_COLUMNS)
      .eq('is_featured', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })
      .limit(3)

    if (error) {
      throw new Error(`Failed to fetch selected works: ${error.message}`)
    }

    return data
  },
)

export const getWorks = createServerFn({ method: 'GET' }).handler(
  async (): Promise<SelectedWork[]> => {
    const supabase = createServerSupabaseClient()

    const { data, error } = await supabase
      .from('works')
      .select(WORK_CARD_COLUMNS)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })

    if (error) {
      throw new Error(`Failed to fetch works: ${error.message}`)
    }

    return data
  },
)

export const getWorkBySlug = createServerFn({ method: 'GET' })
  .validator((slug: string) => slug.trim())
  .handler(async ({ data: slug }): Promise<WorkDetail | null> => {
    if (!slug) return null

    const supabase = createServerSupabaseClient()

    const { data, error } = await supabase
      .from('works')
      .select(WORK_DETAIL_COLUMNS)
      .eq('slug', slug)
      .maybeSingle()

    if (error) {
      throw new Error(`Failed to fetch work "${slug}": ${error.message}`)
    }

    return data
  })
