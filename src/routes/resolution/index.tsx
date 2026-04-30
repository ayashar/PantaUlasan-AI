import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/resolution/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/resolution/"!</div>
}
