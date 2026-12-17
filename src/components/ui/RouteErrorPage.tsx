import { Container } from '#/components/layout'
import { m } from '#/paraglide/messages'
import { Button, buttonVariants } from '@heroui/react'
import { ArrowLeft02Icon, RefreshIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link, useRouter } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'

function RouteErrorPage({ error, reset }: ErrorComponentProps) {
  const router = useRouter()

  const handleRetry = () => {
    reset()
    void router.invalidate()
  }

  return (
    <Container className="py-[var(--section-y-lg)]">
      <div className="max-w-xl space-y-5">
        <p className="font-mono text-sm font-medium text-danger">
          {m.error_page_label()}
        </p>

        <h1 className="text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.03em] text-foreground text-balance">
          {m.error_page_headline()}
        </h1>

        <p className="text-base leading-[1.7] text-muted">
          {m.error_page_description()}
        </p>

        {import.meta.env.DEV && error instanceof Error ? (
          <pre
            dir="ltr"
            className="overflow-x-auto rounded-lg border border-separator bg-surface p-4 font-mono text-xs text-danger"
          >
            {error.message}
          </pre>
        ) : null}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button variant="primary" size="md" onPress={handleRetry}>
            <HugeiconsIcon
              icon={RefreshIcon}
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{m.error_page_retry()}</span>
          </Button>

          <Link
            to="/"
            className={buttonVariants({ variant: 'outline', size: 'md' })}
          >
            <HugeiconsIcon
              icon={ArrowLeft02Icon}
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="rtl:rotate-180"
            />
            <span>{m.error_page_back_home()}</span>
          </Link>
        </div>
      </div>
    </Container>
  )
}

export default RouteErrorPage
