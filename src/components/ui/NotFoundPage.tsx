import { Container } from '#/components/layout'
import { m } from '#/paraglide/messages'
import { buttonVariants } from '@heroui/react'
import { ArrowLeft02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from '@tanstack/react-router'

function NotFoundPage() {
  return (
    <Container className="py-[var(--section-y-lg)]">
      <div className="max-w-xl space-y-5">
        <p className="font-mono text-sm font-medium text-accent tabular-nums">
          {m.not_found_label()}
        </p>

        <h1 className="text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.03em] text-foreground text-balance">
          {m.not_found_headline()}
        </h1>

        <p className="text-base leading-[1.7] text-muted">
          {m.not_found_description()}
        </p>

        <div className="pt-2">
          <Link
            to="/"
            className={buttonVariants({ variant: 'primary', size: 'md' })}
          >
            <HugeiconsIcon
              icon={ArrowLeft02Icon}
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="rtl:rotate-180"
            />
            <span>{m.not_found_back_home()}</span>
          </Link>
        </div>
      </div>
    </Container>
  )
}

export default NotFoundPage
