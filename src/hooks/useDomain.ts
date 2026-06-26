import { pickBy } from 'lodash'

import { useHassStore } from '@/stores/hass.store'
import { HassEntitiesOpt } from '@/types'

// FIXME: pickBy ???
export function useDomain(domain: string): HassEntitiesOpt {
  const { entities } = useHassStore()

  return pickBy(entities, (_v, k) => k.startsWith(domain))
}
