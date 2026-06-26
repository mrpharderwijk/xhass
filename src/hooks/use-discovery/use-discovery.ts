/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from 'react'

import { HomeAssistantInstance } from '@/types'

async function getInstance(): Promise<HomeAssistantInstance> {
  const res = await fetch('/api/discover')
  return res.json()
}

type UseDiscoveryReturnType = {
  loading: boolean
  instances: HomeAssistantInstance[]
}

export function useDiscovery(max?: number): UseDiscoveryReturnType {
  const id = useRef<any>(undefined)
  const [instances, setInstances] = useState<
    Record<string, HomeAssistantInstance>
  >({})

  async function findInstance(): Promise<void> {
    const res = await getInstance()

    if (res.uuid) {
      setInstances((i) => ({
        ...i,
        [res.uuid]: res,
      }))
    }
  }

  useEffect(() => {
    id.current = setInterval(findInstance, 250)
    return (): void => (id.current ? clearInterval(id.current) : null)
  }, [])

  useEffect(() => {
    if (max && Object.keys(instances).length >= max) {
      clearInterval(id.current)
    }
  }, [instances])

  return {
    loading: max ? Object.keys(instances).length < max : true,
    instances: Object.values(instances),
  }
}
