import { Container } from '#/components/layout'
import { EmptyState, ErrorState } from '#/components/ui'
import { m } from '#/paraglide/messages'
import { getLocale } from '#/paraglide/runtime'
import { Chip, Separator, buttonVariants } from '@heroui/react'
import {
  ArrowLeft02Icon,
  ArrowUpRight01Icon,
  GithubIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from '@tanstack/react-router'
import { useWorkBySlug } from '../hooks/useWorkBySlug'
import WorkDetailSkeleton from './WorkDetailSkeleton'

interface WorkDetailProps {
  slug: string
}

function WorkDetail({ slug }: WorkDetailProps) {
  const { data: work, isPending, isError, refetch } = useWorkBySlug(slug)
  const isArabic = getLocale() === 'ar'

  const title = work ? (isArabic ? work.title_ar : work.title_en) : ''
  const description = work
    ? isArabic
      ? work.description_ar
      : work.description_en
    : ''
  const features = work ? (isArabic ? work.features_ar : work.features_en) : []
  const techStack = work ? work.tech_stack : []
  const hasLinks = Boolean(work?.live_link || work?.source_link)

  return (
    <Container>
      <div className="space-y-10 md:space-y-12">
        {/* Back Link */}
        <div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <HugeiconsIcon
              icon={ArrowLeft02Icon}
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="rtl:rotate-180"
            />
            <span>{m.work_back_to_projects()}</span>
          </Link>
        </div>

        {/* Loading State */}
        {isPending && <WorkDetailSkeleton />}

        {/* Error State */}
        {!isPending && isError && (
          <ErrorState
            message={m.works_error_title()}
            onRetry={() => void refetch()}
          />
        )}

        {/* Not Found State */}
        {!isPending && !isError && !work && (
          <EmptyState
            message={m.work_not_found()}
            action={
              <Link
                to="/projects"
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                {m.work_back_to_projects()}
              </Link>
            }
          />
        )}

        {/* Project Details */}
        {!isPending && !isError && work && (
          <article className="space-y-10 md:space-y-14">
            {/* Title, Overview & Actions */}
            <header className="max-w-3xl space-y-6">
              <h1
                id="work-detail-heading"
                className="text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.035em] text-foreground text-balance"
              >
                {title}
              </h1>

              {description && (
                <p className="max-w-[62ch] text-base leading-[1.7] text-muted sm:text-lg">
                  {description}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {work.live_link && (
                  <a
                    href={work.live_link}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({
                      variant: 'primary',
                      size: 'md',
                    })}
                  >
                    <span>{m.works_live_demo()}</span>
                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="rtl:-scale-x-100"
                    />
                  </a>
                )}

                {work.source_link && (
                  <a
                    href={work.source_link}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({
                      variant: 'outline',
                      size: 'md',
                    })}
                  >
                    <HugeiconsIcon
                      icon={GithubIcon}
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{m.works_source_code()}</span>
                  </a>
                )}

                {!hasLinks && (
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-muted">
                    <span
                      className="size-2 rounded-full bg-spark"
                      aria-hidden="true"
                    />
                    <span>{m.works_private_project()}</span>
                  </div>
                )}
              </div>
            </header>

            {/* Tech Stack */}
            {techStack.length > 0 && (
              <div className="space-y-4">
                <Separator />

                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-muted">
                    {m.work_meta_stack()}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {techStack.map((tech) => (
                      <Chip key={tech} size="sm" variant="soft">
                        <span dir="ltr">{tech}</span>
                      </Chip>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Project Preview */}
            {work.image && (
              <div className="mx-auto aspect-[4/3] w-full max-w-4xl">
                <img
                  src={work.image}
                  alt={title}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
            )}

            {/* Key Features */}
            {features.length > 0 && (
              <div className="space-y-10">
                <Separator />

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="space-y-3 lg:col-span-4">
                    <p className="text-sm font-medium text-muted">
                      {m.work_features_label()}
                    </p>
                    <h2 className="text-[clamp(1.5rem,3vw,2rem)] leading-[1.15] font-bold tracking-[-0.03em] text-foreground text-balance">
                      {m.work_features_headline()}
                    </h2>
                  </div>

                  <ol className="divide-y divide-separator border-t border-separator lg:col-span-8 lg:border-t-0">
                    {features.map((feature, index) => (
                      <li
                        key={feature}
                        className="grid grid-cols-1 gap-2 py-5 first:pt-5 sm:grid-cols-[3rem_1fr] sm:items-baseline sm:gap-5 lg:first:pt-0"
                      >
                        <span className="font-mono text-sm font-medium text-accent tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <p className="text-base leading-[1.65] text-foreground">
                          {feature}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            )}
          </article>
        )}
      </div>
    </Container>
  )
}

export default WorkDetail
