import { useEffect, useState } from 'react'

import { useHassStore } from '@/stores/hass.store'
import { Area } from '@/types'

export function useFetchRooms(): Area[] {
  const { connection } = useHassStore()
  const [rooms, setRooms] = useState<Area[]>([])

  useEffect(() => {
    if (!connection) {
      return
    }

    async function fetchRooms(): Promise<void> {
      try {
        const result: Area[] = await connection.sendMessagePromise({
          type: 'config/area_registry/list',
        })
        setRooms(result)
      } catch (err) {
        console.error('Failed to fetch areas:', err)
      }
    }

    fetchRooms()
  }, [connection])

  return rooms
}
