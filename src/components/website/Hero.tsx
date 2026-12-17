import { Container } from '#/components/layout'
import { CORE_STACK, HERO_QUICK_LINKS } from '#/config/constants'
import { m } from '#/paraglide/messages'
import { Separator, buttonVariants } from '@heroui/react'
import { Link } from '@tanstack/react-router'

const CORE_STACK_LABEL = CORE_STACK.join(', ')

const SPECS = [
  {
    key: 'focus',
    label: m.hero_spec_focus_label,
    value: m.hero_spec_focus_value,
    ltr: false,
  },
  {
    key: 'location',
    label: m.hero_spec_location_label,
    value: m.hero_spec_location_value,
    ltr: false,
  },
  {
    key: 'stack',
    label: m.hero_spec_stack_label,
    value: () => CORE_STACK_LABEL,
    ltr: true,
  },
] as const

function Hero() {
  return (
    <Container>
      <div className="max-w-5xl">
        <h1
          id="hero-heading"
          className="text-[clamp(2.625rem,6vw,4.75rem)] leading-[1.03] font-bold tracking-[-0.035em] text-foreground text-balance"
        >
          {m.hero_headline()}
        </h1>
      </div>

      <Separator className="mt-12 md:mt-16" />

      <div className="grid grid-cols-1 gap-10 pt-8 md:pt-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-7">
          <p className="max-w-[54ch] text-base leading-[1.65] text-muted sm:text-lg">
            {m.hero_bio()}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/projects"
              className={buttonVariants({ variant: 'primary', size: 'lg' })}
            >
              {m.hero_cta_work()}
            </Link>
            <Link
              to="/contacts"
              className={buttonVariants({ variant: 'outline', size: 'lg' })}
            >
              {m.hero_cta_contact()}
            </Link>
          </div>
        </div>

        <dl className="divide-y divide-separator border-t border-separator lg:col-span-5 lg:border-t-0">
          {SPECS.map((item) => (
            <div
              key={item.key}
              className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 py-3.5 first:pt-3.5 lg:first:pt-0"
            >
              <dt className="text-sm text-muted">{item.label()}</dt>
              <dd className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm font-medium text-foreground">
                <span dir={item.ltr ? 'ltr' : undefined}>{item.value()}</span>
              </dd>
            </div>
          ))}

          <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 py-3.5">
            <dt className="text-sm text-muted">{m.hero_spec_links_label()}</dt>
            <dd className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm font-medium">
              {HERO_QUICK_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                  className="rounded-xs text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  {link.label}
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </Container>
  )
}

export default Hero
