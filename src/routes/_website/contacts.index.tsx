import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_website/contacts/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_website/contacts/"!</div>
}
