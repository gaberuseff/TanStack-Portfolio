import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_website/projects/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_website/projects/"!</div>
}
