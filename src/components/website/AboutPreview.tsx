import { Container } from '#/components/layout'
import { PROFILE_IMAGE, RESUME_URL } from '#/config/constants'
import { m } from '#/paraglide/messages'
import { Card, Separator, buttonVariants } from '@heroui/react'
import { Link } from '@tanstack/react-router'

function AboutPreview() {
  const pillars = [
    {
      key: 'architecture',
      title: m.about_pillar_architecture_title(),
      description: m.about_pillar_architecture_desc(),
    },
    {
      key: 'ui',
      title: m.about_pillar_ui_title(),
      description: m.about_pillar_ui_desc(),
    },
    {
      key: 'integration',
      title: m.about_pillar_integration_title(),
      description: m.about_pillar_integration_desc(),
    },
  ]

  return (
    <Container>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        {/* Portrait */}
        <div className="max-w-sm lg:col-span-5 lg:max-w-none">
          <Card className="aspect-[4/5] overflow-hidden p-0">
            <img
              src={PROFILE_IMAGE}
              alt={m.brand_name()}
              loading="lazy"
              decoding="async"
              className="h-full w-full origin-top scale-110 object-cover object-top"
            />
          </Card>
        </div>

        {/* Bio & Craft Pillars */}
        <div className="space-y-6 lg:col-span-7">
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted">{m.about_label()}</p>
            <h2
              id="about-heading"
              className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.03em] text-foreground text-balance"
            >
              {m.about_headline()}
            </h2>
          </div>

          <div className="max-w-[58ch] space-y-4 text-base leading-[1.7] text-muted">
            <p>{m.about_p1()}</p>
            <p>{m.about_p2()}</p>
          </div>

          <Separator />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <div key={pillar.key} className="space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/about"
              className={buttonVariants({ variant: 'outline', size: 'md' })}
            >
              {m.about_more_button()}
            </Link>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: 'ghost', size: 'md' })}
            >
              {m.about_resume_button()}
            </a>
          </div>
        </div>
      </div>
    </Container>
  )
}

export default AboutPreview
