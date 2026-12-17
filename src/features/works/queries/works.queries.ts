import { getSelectedWorks, getWorkBySlug, getWorks } from '#/lib/api/works'
import { queryOptions } from '@tanstack/react-query'

export const worksKeys = {
  all: ['works'] as const,
  list: () => [...worksKeys.all, 'list'] as const,
  selected: () => [...worksKeys.all, 'selected'] as const,
  detail: (slug: string) => [...worksKeys.all, 'detail', slug] as const,
}

export const worksQueryOptions = () =>
  queryOptions({
    queryKey: worksKeys.list(),
    queryFn: () => getWorks(),
    staleTime: 1000 * 60 * 5,
  })

export const selectedWorksQueryOptions = () =>
  queryOptions({
    queryKey: worksKeys.selected(),
    queryFn: () => getSelectedWorks(),
    staleTime: 1000 * 60 * 5,
  })

export const workBySlugQueryOptions = (slug: string) =>
  queryOptions({
    queryKey: worksKeys.detail(slug),
    queryFn: () => getWorkBySlug({ data: slug }),
    staleTime: 1000 * 60 * 5,
  })
