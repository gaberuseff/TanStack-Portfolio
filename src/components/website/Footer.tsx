import { Container } from '#/components/layout'
import { CONTACT, FOOTER_CONNECT_LINKS } from '#/config/constants'
import { m } from '#/paraglide/messages'
import { Separator } from '@heroui/react'
import { ArrowUp02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from '@tanstack/react-router'

const currentYear = new Date().getFullYear()

function Footer() {
  const navLinks = [
    { to: '/', label: m.nav_home() },
    { to: '/projects', label: m.nav_projects() },
    { to: '/about', label: m.nav_about() },
    { to: '/contacts', label: m.nav_contact() },
  ] as const

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-separator bg-background">
      <Container>
        <div className="grid grid-cols-1 gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-12">
          {/* Identity column */}
          <div className="space-y-4 lg:col-span-6">
            <div>
              <Link
                to="/"
                className="inline-block rounded-xs font-display text-lg font-bold tracking-tight text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                {m.brand_name()}
              </Link>
              <p className="mt-1.5 text-sm text-muted">{m.footer_tagline()}</p>
            </div>

            <div className="inline-flex items-center gap-2.5 text-sm font-medium text-muted">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-spark opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-spark" />
              </span>
              <span>{m.footer_availability()}</span>
            </div>

            <div>
              <a
                href={`mailto:${CONTACT.email}`}
                dir="ltr"
                className="inline-block rounded-xs font-mono text-xs text-muted underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>

          {/* Navigation & Connect columns */}
          <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:col-span-6 lg:justify-items-end">
            <nav aria-label={m.footer_pages_heading()} className="min-w-28">
              <h2 className="text-sm font-medium text-muted">
                {m.footer_pages_heading()}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      activeOptions={{ exact: item.to === '/' }}
                      activeProps={{ className: 'text-accent' }}
                      className="rounded-xs text-sm font-medium text-foreground transition-colors 
                        hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 
                        focus-visible:outline-focus"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="min-w-28">
              <h2 className="text-sm font-medium text-muted">
                {m.footer_connect_heading()}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_CONNECT_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noreferrer' : undefined}
                      className="rounded-xs text-sm font-medium text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator />

        {/* Bottom row: Copyright + Back to top */}
        <div className="flex flex-col items-start justify-between gap-3 py-6 text-xs text-muted sm:flex-row sm:items-center">
          <p className="tabular-nums">
            {m.footer_rights({ year: String(currentYear) })}
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xs font-medium text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <span>{m.footer_back_to_top()}</span>
            <HugeiconsIcon
              icon={ArrowUp02Icon}
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
