import { Container } from '#/components/layout'
import { EmptyState, ErrorState } from '#/components/ui'
import { m } from '#/paraglide/messages'
import { useWorks } from '../hooks/useWorks'
import WorkCard from './WorkCard'
import WorksListSkeleton from './WorksListSkeleton'

function AllWorks() {
  const { data: works, isPending, isError, refetch } = useWorks()

  return (
    <Container>
      <div className="space-y-10 md:space-y-12">
        {/* Editorial Page Header */}
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium text-muted">{m.nav_projects()}</p>
          <h1
            id="all-projects-heading"
            className="text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.035em] text-foreground text-balance"
          >
            {m.projects_page_headline()}
          </h1>
          <p className="max-w-[54ch] text-base leading-[1.7] text-muted sm:text-lg">
            {m.projects_page_description()}
          </p>
        </div>

        {/* Loading State */}
        {isPending && <WorksListSkeleton count={4} />}

        {/* Error State */}
        {!isPending && isError && (
          <ErrorState
            message={m.works_error_title()}
            onRetry={() => void refetch()}
          />
        )}

        {/* Empty State */}
        {!isPending && !isError && works.length === 0 && (
          <EmptyState message={m.works_empty()} />
        )}

        {/* Editorial Z-Pattern Projects List */}
        {!isPending && !isError && works.length > 0 && (
          <div className="divide-y divide-separator border-y border-separator">
            {works.map((work, index) => (
              <div key={work.id} className="py-8 md:py-12">
                <WorkCard
                  work={work}
                  index={index}
                  reversed={index % 2 === 1}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </Container>
  )
}

export default AllWorks
