import { useQuery } from '@tanstack/react-query'
import { workBySlugQueryOptions } from '../queries/works.queries'

export function useWorkBySlug(slug: string) {
  return useQuery(workBySlugQueryOptions(slug))
}
