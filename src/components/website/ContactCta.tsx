import { Container } from '#/components/layout'
import { CONTACT } from '#/config/constants'
import { m } from '#/paraglide/messages'
import { Card, buttonVariants } from '@heroui/react'
import { Message01Icon, WhatsappIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from '@tanstack/react-router'

function ContactCta() {
  return (
    <Container>
      <Card>
        <Card.Content className="p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 text-sm font-medium text-muted">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-spark opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-spark" />
                </span>
                <span>{m.cta_availability()}</span>
              </div>

              <h2
                id="contact-cta-heading"
                className="text-[clamp(1.75rem,3.5vw,2.625rem)] leading-[1.1] font-bold tracking-[-0.03em] text-foreground text-balance"
              >
                {m.cta_headline()}
              </h2>

              <p className="max-w-[52ch] text-base leading-[1.65] text-muted">
                {m.cta_description()}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <Link
                to="/contacts"
                className={buttonVariants({ variant: 'primary', size: 'lg' })}
              >
                <HugeiconsIcon
                  icon={Message01Icon}
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{m.cta_primary_button()}</span>
              </Link>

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
        </Card.Content>
      </Card>
    </Container>
  )
}

export default ContactCta
