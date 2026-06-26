'use client'

import { ReactElement } from 'react'

import { WidgetTile } from '@/components/widgets/widget-tile'
import { useHassStore } from '@/stores/hass.store'

export function UserAvatarWidget(): ReactElement {
  const { user, person, config } = useHassStore()
  const userName = person?.attributes.friendly_name ?? user?.name ?? 'User'
  const userAvatar = person?.attributes.entity_picture
    ? `${config?.external_url}${person.attributes.entity_picture}`
    : `https://ui-avatars.com/api/?name=${user?.name ?? 'User'}&background=random`

  return (
    <WidgetTile size="small">
      <div className="flex flex-col gap-4">
        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/10">
          <img
            src={userAvatar}
            alt={userName}
            className="w-full h-full object-cover"
          />
        </div>
        <span className="text-white text-sm">{userName}</span>
      </div>
    </WidgetTile>
  )
}
