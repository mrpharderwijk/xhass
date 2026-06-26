import { HassEntity } from 'home-assistant-js-websocket'

import { useHassStore } from '@/stores/hass.store'

export function useEntity(entityId: string): HassEntity | undefined {
  const { entities } = useHassStore()

  return entities ? entities[entityId] : undefined
}
