import { Container } from '#/components/layout'
import { EmptyState, ErrorState } from '#/components/ui'
import { m } from '#/paraglide/messages'
import { buttonVariants } from '@heroui/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from '@tanstack/react-router'
import { useSelectedWorks } from '../hooks/useSelectedWorks'
import WorkCard from './WorkCard'
import WorksListSkeleton from './WorksListSkeleton'

function SelectedWorks() {
  const { data: works, isPending, isError, refetch } = useSelectedWorks()

  return (
    <Container>
      <div className="space-y-10 md:space-y-12">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted">{m.works_label()}</p>
            <h2
              id="projects-heading"
              className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.03em] text-foreground text-balance"
            >
              {m.works_headline()}
            </h2>
          </div>

          <Link
            to="/projects"
            className={buttonVariants({ variant: 'outline', size: 'md' })}
          >
            <span>{m.works_view_all()}</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="rtl:rotate-180"
            />
          </Link>
        </div>

        {/* Loading State */}
        {isPending && <WorksListSkeleton count={3} />}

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

        {/* Editorial Z-Pattern Showcase */}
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

export default SelectedWorks
