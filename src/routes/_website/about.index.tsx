import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_website/about/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_website/about/"!</div>
}
