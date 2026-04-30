import { Outlet, createRootRoute } from '@tanstack/react-router'
import { Navbar } from '../components/navbar'

import '../styles.css'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <Navbar />
      <div className="pt-36 pb-9 px-12 min-h-screen bg-background">
        <Outlet />
      </div>
    </>
  )
}
