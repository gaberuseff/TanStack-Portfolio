import { Section } from '#/components/layout'
import Hero from '#/components/website/Hero'
import SelectedWorks from '#/components/website/SelectedWorks'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_website/')({ component: App })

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

      {/* <Section
        id="projects"
        surface="subtle"
        contained={false}
        aria-labelledby="projects-heading"
      >
        <SelectedWorks />
      </Section>

      <Section id="about" contained={false} aria-labelledby="about-heading">
        <SelectedWorks />
      </Section>
      <Section
        id="cta"
        surface="subtle"
        contained={false}
        aria-labelledby="cta-heading"
      >
        <SelectedWorks />
      </Section> */}
    </>
  )
}
