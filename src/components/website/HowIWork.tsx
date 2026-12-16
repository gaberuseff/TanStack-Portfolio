import { Container } from '#/components/layout'
import { m } from '#/paraglide/messages'

function HowIWork() {
  const steps = [
    {
      number: '01',
      title: m.process_step_1_title(),
      description: m.process_step_1_desc(),
    },
    {
      number: '02',
      title: m.process_step_2_title(),
      description: m.process_step_2_desc(),
    },
    {
      number: '03',
      title: m.process_step_3_title(),
      description: m.process_step_3_desc(),
    },
  ]

  return (
    <Container>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Sticky section intro */}
        <div className="space-y-3 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <p className="text-sm font-medium text-muted">{m.process_label()}</p>
          <h2
            id="process-heading"
            className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.03em] text-foreground text-balance"
          >
            {m.process_headline()}
          </h2>
          <p className="max-w-[38ch] text-base leading-relaxed text-muted">
            {m.process_description()}
          </p>
        </div>

        {/* Ordered process steps */}
        <ol className="divide-y divide-separator border-t border-separator lg:col-span-8 lg:border-t-0">
          {steps.map((step) => (
            <li
              key={step.number}
              className="grid grid-cols-1 gap-2 py-7 first:pt-7 sm:grid-cols-[3.5rem_1fr] sm:items-baseline sm:gap-6 lg:first:pt-0"
            >
              <span className="font-mono text-sm font-medium text-accent tabular-nums">
                {step.number}
              </span>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="max-w-[54ch] text-base leading-[1.65] text-muted">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Container>
  )
}

export default HowIWork
