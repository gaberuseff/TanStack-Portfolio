import { Container } from '#/components/layout'
import { CONTACT, FOOTER_CONNECT_LINKS } from '#/config/constants'
import { m } from '#/paraglide/messages'
import { Button, Separator } from '@heroui/react'
import { Cancel01Icon, Menu01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import LanguageSwitcher from './LanguageSwitcher'
import ThemeToggle from './ThemeToggle'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { to: '/', label: m.nav_home() },
    { to: '/projects', label: m.nav_projects() },
    { to: '/about', label: m.nav_about() },
    { to: '/contacts', label: m.nav_contact() },
  ] as const

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-separator bg-background/85 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            onClick={closeMenu}
            className="font-display text-lg font-bold tracking-tight text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <span>{m.brand_name()}</span>
          </Link>

          <nav
            aria-label={m.nav_primary_label()}
            className="hidden items-center gap-7 md:flex"
          >
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === '/' }}
                activeProps={{ className: 'text-accent' }}
                className="rounded-xs text-sm font-medium text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeToggle />

            <Button
              isIconOnly
              variant="ghost"
              size="sm"
              onPress={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={isMenuOpen ? m.nav_menu_close() : m.nav_menu_open()}
              className="text-muted hover:text-foreground md:hidden"
            >
              <HugeiconsIcon
                icon={isMenuOpen ? Cancel01Icon : Menu01Icon}
                size={19}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Button>
          </div>
        </Container>
      </header>

      {isMenuOpen ? (
        <div
          id="mobile-nav-menu"
          className="fixed inset-x-0 top-16 bottom-0 z-30 overflow-y-auto bg-background md:hidden"
        >
          <Container className="flex min-h-full flex-col justify-between py-8">
            <nav
              aria-label={m.nav_primary_label()}
              className="divide-y divide-separator"
            >
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  activeOptions={{ exact: item.to === '/' }}
                  activeProps={{ className: 'text-accent' }}
                  className="block py-5 font-display text-2xl font-semibold tracking-tight text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="space-y-5 pt-8">
              <Separator />

              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-sm text-muted">
                  <span
                    className="size-2 rounded-full bg-spark"
                    aria-hidden="true"
                  />
                  <span>{m.footer_availability()}</span>
                </div>
                <div>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    dir="ltr"
                    className="font-mono text-xs text-muted underline decoration-border underline-offset-4 hover:text-accent"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
                {FOOTER_CONNECT_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noreferrer' : undefined}
                    className="text-foreground underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </Container>
        </div>
      ) : null}
    </>
  )
}

export default Header
