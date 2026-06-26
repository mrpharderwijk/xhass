import { useEffect, useState } from 'react'

import { useHassStore } from '@/stores/hass.store'
import { Device } from '@/types'

export function useFetchDevices(): Device[] {
  const { connection } = useHassStore()
  const [devices, setDevices] = useState<Device[]>([])

  useEffect(() => {
    if (!connection) {
      return
    }

    async function fetchDevices(): Promise<void> {
      try {
        const result: Device[] = await connection.sendMessagePromise({
          type: 'config/device_registry/list',
        })
        setDevices(result)
      } catch (err) {
        console.error('Failed to fetch devices:', err)
        setDevices([])
      }
    }

    fetchDevices()
  }, [connection])

  return devices
}
