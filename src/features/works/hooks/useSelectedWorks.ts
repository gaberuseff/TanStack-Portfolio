import { useQuery } from '@tanstack/react-query'
import { selectedWorksQueryOptions } from '../queries/works.queries'

export function useSelectedWorks() {
  return useQuery(selectedWorksQueryOptions())
}
