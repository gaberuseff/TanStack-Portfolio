import { Container } from '#/components/layout'
import { AvailabilityBadge, CopyButton } from '#/components/ui'
import { CONTACT, RESUME_URL, SOCIAL_PROFILES } from '#/config/constants'
import { m } from '#/paraglide/messages'
import { buttonVariants } from '@heroui/react'
import {
  ArrowUpRight01Icon,
  Mail01Icon,
  WhatsappIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

const DIRECT_CHANNELS = [
  {
    key: 'email',
    label: m.contact_channel_email_label,
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    external: false,
  },
  {
    key: 'whatsapp',
    label: m.contact_channel_whatsapp_label,
    value: CONTACT.phone,
    href: CONTACT.whatsapp,
    external: true,
  },
] as const

function ContactChannels() {
  return (
    <Container>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        {/* Left: Calm Intro & Primary Actions */}
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted">
              {m.contact_label()}
            </p>
            <h1
              id="contact-heading"
              className="text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.035em] text-foreground text-balance"
            >
              {m.contact_headline()}
            </h1>
          </div>

          <p className="max-w-[42ch] text-base leading-[1.7] text-muted">
            {m.contact_description()}
          </p>

          <div className="space-y-2 pt-1">
            <AvailabilityBadge label={m.cta_availability()} />
            <p className="text-xs text-muted">{m.hero_spec_location_value()}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${CONTACT.email}`}
              className={buttonVariants({ variant: 'primary', size: 'lg' })}
            >
              <HugeiconsIcon
                icon={Mail01Icon}
                size={17}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{m.contact_action_email()}</span>
            </a>

            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: 'outline', size: 'lg' })}
            >
              <HugeiconsIcon
                icon={WhatsappIcon}
                size={17}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{m.cta_whatsapp_button()}</span>
            </a>
          </div>
        </div>

        {/* Right: Clean Contact Directory */}
        <dl className="divide-y divide-separator border-t border-separator lg:col-span-7 lg:border-t-0">
          {DIRECT_CHANNELS.map((channel) => (
            <div
              key={channel.key}
              className="flex flex-col justify-between gap-3 py-6 sm:flex-row sm:items-center lg:first:pt-0"
            >
              <div className="space-y-1">
                <dt className="text-sm text-muted">{channel.label()}</dt>
                <dd>
                  <a
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noreferrer' : undefined}
                    dir="ltr"
                    className="inline-block font-mono text-base font-medium text-foreground transition-colors hover:text-accent sm:text-lg"
                  >
                    {channel.value}
                  </a>
                </dd>
              </div>

              <CopyButton
                value={channel.value}
                className="self-start sm:self-center"
              />
            </div>
          ))}

          {/* Social Links */}
          <div className="space-y-2.5 py-6">
            <dt className="text-sm text-muted">{m.footer_connect_heading()}</dt>
            <dd className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {SOCIAL_PROFILES.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-base font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  <span>{item.label}</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="text-muted rtl:-scale-x-100"
                  />
                </a>
              ))}
            </dd>
          </div>

          {/* Resume */}
          <div className="space-y-2.5 py-6">
            <dt className="text-sm text-muted">{m.about_resume_button()}</dt>
            <dd>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-base font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                <span>{m.contact_resume_cta()}</span>
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="text-muted rtl:-scale-x-100"
                />
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </Container>
  )
}

export default ContactChannels
