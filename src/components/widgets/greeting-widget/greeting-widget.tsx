'use client'

import { ReactElement } from 'react'

import { useGreeting } from '@/components/widgets/greeting-widget/hooks/use-greeting'
import { useHassStore } from '@/stores/hass.store'

export function GreetingWidget(): ReactElement {
  const { user, person } = useHassStore()
  const greeting = useGreeting()
  const userName = person?.attributes.friendly_name ?? user?.name ?? 'User'
  const firstName = userName.split(' ')[0]

  return (
    <h1 className="text-3xl font-semibold text-white">
      👋🏻 {greeting}, {firstName}!
    </h1>
  )
}
