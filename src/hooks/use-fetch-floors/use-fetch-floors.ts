import { useEffect, useState } from 'react'

import { useHassStore } from '@/stores/hass.store'
import { Floor } from '@/types'

export function useFetchFloors(): Floor[] {
  const { connection } = useHassStore()
  const [floors, setFloors] = useState<Floor[]>([])

  useEffect(() => {
    if (!connection) {
      return
    }

    async function fetchFloors(): Promise<void> {
      try {
        const result: Floor[] = await connection.sendMessagePromise({
          type: 'config/floor_registry/list',
        })
        // Sort by level descending (highest floor first)
        setFloors(result.sort((a, b) => b.level - a.level))
      } catch (err) {
        console.error('Failed to fetch floors:', err)
        // Gracefully handle if floors aren't supported
        setFloors([])
      }
    }

    fetchFloors()
  }, [connection])

  return floors
}
