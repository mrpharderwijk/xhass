import { useMemo } from 'react'

import { useSearchContext } from '@/providers/search-context-provider/search-context-provider'
import { useHassStore } from '@/stores/hass.store'
import { HassEntitiesOpt } from '@/types'

export function useSearchEntitiesQuery(query: string): HassEntitiesOpt {
  const { entities } = useHassStore()
  const fuse = useSearchContext()

  const results = useMemo(() => {
    if (!fuse) {
      return []
    }
    return fuse.search(query)
  }, [fuse, query])

  return Object.fromEntries(
    results.map(({ item: { entity_id } }) => [entity_id, entities[entity_id]]),
  )
}
