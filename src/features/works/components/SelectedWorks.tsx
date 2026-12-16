import { Container } from '#/components/layout'
import { m } from '#/paraglide/messages'
import { Button, Card, buttonVariants } from '@heroui/react'
import { ArrowRight02Icon, RefreshIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from '@tanstack/react-router'
import { useSelectedWorks } from '../hooks/useSelectedWorks'
import WorkCard from './WorkCard'
import WorkCardSkeleton from './WorkCardSkeleton'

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
        {isPending && (
          <div className="divide-y divide-separator border-y border-separator">
            {[0, 1, 2].map((item) => (
              <div key={item} className="py-8 md:py-12">
                <WorkCardSkeleton reversed={item % 2 === 1} />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!isPending && isError && (
          <Card>
            <Card.Content className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
              <p className="text-sm font-medium text-muted">
                {m.works_error_title()}
              </p>
              <Button
                variant="outline"
                size="sm"
                onPress={() => void refetch()}
              >
                <HugeiconsIcon
                  icon={RefreshIcon}
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{m.works_error_retry()}</span>
              </Button>
            </Card.Content>
          </Card>
        )}

        {/* Empty State */}
        {!isPending && !isError && works.length === 0 && (
          <Card>
            <Card.Content className="p-8 text-center">
              <p className="text-sm text-muted">{m.works_empty()}</p>
            </Card.Content>
          </Card>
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
