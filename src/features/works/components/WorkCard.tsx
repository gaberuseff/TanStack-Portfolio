import type { SelectedWork } from '#/lib/api/works'
import { m } from '#/paraglide/messages'
import { getLocale, localizeHref } from '#/paraglide/runtime'
import { buttonVariants } from '@heroui/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

interface WorkCardProps {
  work: SelectedWork
  index: number
  reversed?: boolean
}

function parseTechStack(techStack: SelectedWork['tech_stack']): string[] {
  if (!Array.isArray(techStack)) return []
  return techStack.filter((item): item is string => typeof item === 'string')
}

function WorkCard({ work, index, reversed = false }: WorkCardProps) {
  const isArabic = getLocale() === 'ar'
  const title =
    (isArabic ? work.title_ar : work.title_en) ||
    work.title_en ||
    work.title_ar ||
    ''

  const techStack = parseTechStack(work.tech_stack)
  const visibleTech = techStack.slice(0, 5)
  const formattedIndex = String(index + 1).padStart(2, '0')
  const projectHref = localizeHref(`/projects/${work.slug ?? work.id}`)

  return (
    <article className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
      {/* Project Preview */}
      <a
        href={projectHref}
        aria-label={title}
        className={[
          'relative block aspect-[4/3] w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus lg:col-span-7',
          reversed ? 'lg:order-1' : 'lg:order-2',
        ].join(' ')}
      >
        {work.image ? (
          <img
            src={work.image}
            alt={title}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-xl bg-surface-secondary">
            <span
              aria-hidden="true"
              className="font-display text-4xl font-bold text-muted/30"
            >
              {title.slice(0, 1)}
            </span>
          </div>
        )}
      </a>

      {/* Project Details */}
      <div
        className={[
          'flex flex-col justify-between gap-6 lg:col-span-5',
          reversed ? 'lg:order-2' : 'lg:order-1',
        ].join(' ')}
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-accent tabular-nums">
              {formattedIndex}
            </span>
            <span className="h-px w-8 bg-separator" aria-hidden="true" />
          </div>

          <h3 className="text-2xl leading-[1.15] font-bold tracking-[-0.025em] text-foreground text-balance sm:text-3xl">
            <a
              href={projectHref}
              className="rounded-xs transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {title}
            </a>
          </h3>

          {visibleTech.length > 0 && (
            <ul className="flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-xs text-muted">
              {visibleTech.map((tech, idx) => (
                <li key={tech} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span className="text-border" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span dir="ltr">{tech}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="pt-1">
          <a
            href={projectHref}
            className={buttonVariants({ variant: 'outline', size: 'md' })}
          >
            <span>{m.works_view_project()}</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="rtl:rotate-180"
            />
          </a>
        </div>
      </div>
    </article>
  )
}

export default WorkCard
