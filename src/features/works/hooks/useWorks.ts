import { useQuery } from '@tanstack/react-query'
import { worksQueryOptions } from '../queries/works.queries'

export function useWorks() {
  return useQuery(worksQueryOptions())
}
