import { Section } from '#/components/layout'
import { AllWorks, worksQueryOptions } from '#/features/works'
import { m } from '#/paraglide/messages'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_website/projects/')({
  head: () => {
    const title = m.projects_page_title()
    const description = m.projects_page_description()

    return {
      meta: [
        { title },
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
      ],
    }
  },
  loader: ({ context }) =>
    context.queryClient.prefetchQuery(worksQueryOptions()),
  component: ProjectsPage,
})

function ProjectsPage() {
  return (
    <Section
      spacing="md"
      contained={false}
      aria-labelledby="all-projects-heading"
    >
      <AllWorks />
    </Section>
  )
}
