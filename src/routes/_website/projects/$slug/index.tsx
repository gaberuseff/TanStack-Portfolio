import { Section } from '#/components/layout'
import { WorkDetail, workBySlugQueryOptions } from '#/features/works'
import { m } from '#/paraglide/messages'
import { getLocale } from '#/paraglide/runtime'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_website/projects/$slug/')({
  loader: async ({ context, params }) => {
    const work = await context.queryClient
      .fetchQuery(workBySlugQueryOptions(params.slug))
      .catch(() => null)

    return { work }
  },
  head: ({ loaderData }) => {
    const work = loaderData?.work
    const isArabic = getLocale() === 'ar'
    const workTitle = work ? (isArabic ? work.title_ar : work.title_en) : null
    const title = workTitle
      ? `${workTitle} — ${m.brand_name()}`
      : m.projects_page_title()
    const description = work
      ? isArabic
        ? work.description_ar
        : work.description_en
      : m.projects_page_description()

    return {
      meta: [
        { title },
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        ...(work?.image
          ? [
              { property: 'og:image', content: work.image },
              { name: 'twitter:card', content: 'summary_large_image' },
              { name: 'twitter:image', content: work.image },
            ]
          : []),
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
      ],
    }
  },
  component: ProjectDetailPage,
})

function ProjectDetailPage() {
  const { slug } = Route.useParams()

  return (
    <Section
      spacing="md"
      contained={false}
      aria-labelledby="work-detail-heading"
    >
      <WorkDetail slug={slug} />
    </Section>
  )
}
