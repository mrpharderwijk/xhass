import { useMemo } from 'react'

import { useFetchDevices } from '@/hooks/use-fetch-devices/use-fetch-devices'
import { useFetchFloors } from '@/hooks/use-fetch-floors/use-fetch-floors'
import { useFetchRooms } from '@/hooks/use-fetch-rooms/use-fetch-rooms'
import { Area } from '@/types'

export const useSidebarData = () => {
  const floors = useFetchFloors()
  const areas = useFetchRooms()
  const devices = useFetchDevices()

  // Group areas by floor
  const { floorGroups, ungroupedAreas } = useMemo(() => {
    const groups: Record<string, Area[]> = {}
    const ungrouped: Area[] = []

    areas.forEach((area) => {
      if (area.floor_id) {
        if (!groups[area.floor_id]) {
          groups[area.floor_id] = []
        }
        groups[area.floor_id].push(area)
      } else {
        ungrouped.push(area)
      }
    })

    return { floorGroups: groups, ungroupedAreas: ungrouped }
  }, [areas])

  // Calculate device counts per room
  const deviceCountsByRoom = useMemo(() => {
    const counts: Record<string, number> = {}
    areas.forEach((area) => {
      counts[area.area_id] = devices.filter(
        (device) => device.area_id === area.area_id,
      ).length
    })
    return counts
  }, [areas, devices])

  // Calculate device counts per floor
  const deviceCountsByFloor = useMemo(() => {
    const counts: Record<string, number> = {}
    floors.forEach((floor) => {
      const roomsOnFloor = floorGroups[floor.floor_id] || []
      counts[floor.floor_id] = roomsOnFloor.reduce(
        (total, room) => total + (deviceCountsByRoom[room.area_id] || 0),
        0,
      )
    })
    return counts
  }, [floors, floorGroups, deviceCountsByRoom])

  // Calculate total devices with room or floor assigned
  const totalDevicesWithLocation = useMemo(() => {
    return devices.filter(
      (device) =>
        device.area_id &&
        device.area_id !== null &&
        device.area_id !== undefined &&
        device.area_id !== '',
    ).length
  }, [devices])

  return {
    floors,
    areas,
    devices,
    floorGroups,
    ungroupedAreas,
    deviceCountsByRoom,
    deviceCountsByFloor,
    totalDevicesWithLocation,
  }
}
