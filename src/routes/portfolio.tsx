import { createFileRoute } from '@tanstack/react-router'
import { KeyboardHero } from '../components'

function Portfolio() {
  return <KeyboardHero />
}

export const Route = createFileRoute('/portfolio')({
  component: Portfolio,
})
