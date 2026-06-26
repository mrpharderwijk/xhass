import { pick } from 'lodash'

import { useHassStore } from '@/stores/hass.store'
import { HassEntitiesOpt } from '@/types'

export function useEntities(entityIds?: string[]): HassEntitiesOpt {
  const { entities } = useHassStore()

  return entityIds ? pick(entities, entityIds) : entities
}
