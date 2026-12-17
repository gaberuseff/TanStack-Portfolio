import { Section } from '#/components/layout'
import ContactChannels from '#/components/website/ContactChannels'
import { m } from '#/paraglide/messages'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_website/contacts/')({
  head: () => {
    const title = m.contact_page_title()
    const description = m.contact_description()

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
  component: ContactsPage,
})

function ContactsPage() {
  return (
    <Section spacing="md" contained={false} aria-labelledby="contact-heading">
      <ContactChannels />
    </Section>
  )
}
