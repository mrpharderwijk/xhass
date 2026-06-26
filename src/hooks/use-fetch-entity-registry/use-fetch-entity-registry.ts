import { useEffect, useState } from 'react'

import { useHassStore } from '@/stores/hass.store'

export interface EntityRegistryEntry {
  entity_id: string
  name: string | null
  icon: string | null
  platform: string
  config_entry_id: string | null
  device_id: string | null
  area_id: string | null
  disabled_by: string | null
  entity_category: string | null
  hidden_by: string | null
  has_entity_name: boolean
  options: Record<string, unknown>
  original_name: string | null
  unique_id: string
}

export function useFetchEntityRegistry(): EntityRegistryEntry[] {
  const { connection } = useHassStore()
  const [entityRegistry, setEntityRegistry] = useState<EntityRegistryEntry[]>(
    [],
  )

  useEffect(() => {
    if (!connection) {
      return
    }

    async function fetchEntityRegistry(): Promise<void> {
      try {
        const result: EntityRegistryEntry[] =
          await connection.sendMessagePromise({
            type: 'config/entity_registry/list',
          })
        setEntityRegistry(result)
      } catch (err) {
        console.error('Failed to fetch entity registry:', err)
        setEntityRegistry([])
      }
    }

    fetchEntityRegistry()
  }, [connection])

  return entityRegistry
}
