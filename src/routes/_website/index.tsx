import { Section } from '#/components/layout'
import AboutPreview from '#/components/website/AboutPreview'
import ContactCta from '#/components/website/ContactCta'
import Hero from '#/components/website/Hero'
import HowIWork from '#/components/website/HowIWork'
import { SelectedWorks, selectedWorksQueryOptions } from '#/features/works'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_website/')({
  loader: ({ context }) =>
    context.queryClient.prefetchQuery(selectedWorksQueryOptions()),
  component: App,
})

function App() {
  return (
    <>
      <Section
        id="hero"
        spacing="lg"
        contained={false}
        aria-labelledby="hero-heading"
      >
        <Hero />
      </Section>

      <Section
        id="projects"
        surface="subtle"
        contained={false}
        aria-labelledby="projects-heading"
      >
        <SelectedWorks />
      </Section>

      <Section id="about" contained={false} aria-labelledby="about-heading">
        <AboutPreview />
      </Section>

      <Section
        id="process"
        surface="subtle"
        contained={false}
        aria-labelledby="process-heading"
      >
        <HowIWork />
      </Section>

      <Section
        id="contact"
        spacing="md"
        contained={false}
        aria-labelledby="contact-cta-heading"
      >
        <ContactCta />
      </Section>
    </>
  )
}
