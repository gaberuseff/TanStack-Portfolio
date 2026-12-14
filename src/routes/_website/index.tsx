import { Section } from '#/components/layout'
import Hero from '#/components/website/Hero'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_website/')({ component: App })

function App() {
  return (
    <main className="flex min-h-screen flex-col">
      <Section spacing="lg" contained={false} aria-labelledby="hero-heading">
        <Hero />
      </Section>
    </main>
  )
}
