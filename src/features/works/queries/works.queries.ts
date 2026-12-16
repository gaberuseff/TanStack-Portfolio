import { getSelectedWorks } from '#/lib/api/works'
import { queryOptions } from '@tanstack/react-query'

export const worksKeys = {
  all: ['works'] as const,
  selected: () => [...worksKeys.all, 'selected'] as const,
}

export const selectedWorksQueryOptions = () =>
  queryOptions({
    queryKey: worksKeys.selected(),
    queryFn: () => getSelectedWorks(),
    staleTime: 1000 * 60 * 5,
  })
