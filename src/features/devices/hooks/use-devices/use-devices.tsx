import { useMemo } from 'react'

import { mapEntitiesToRooms } from '@/components/device-table/map-entities-to-rooms'
import { useFetchDevices } from '@/hooks/use-fetch-devices/use-fetch-devices'
import { useFetchEntityRegistry } from '@/hooks/use-fetch-entity-registry/use-fetch-entity-registry'
import { useFetchFloors } from '@/hooks/use-fetch-floors/use-fetch-floors'
import { useFetchRooms } from '@/hooks/use-fetch-rooms/use-fetch-rooms'
import { useEntities } from '@/hooks/useEntities'
import { Device, DeviceDisplay } from '@/types'

type UseDevicesProps = {
  floor?: string
  room?: string
}

type UseDevicesReturnType = {
  devices: Device[]
  devicesToDisplay: DeviceDisplay[]
}

export function useDevices({
  floor,
  room,
}: UseDevicesProps): UseDevicesReturnType {
  const devices = useFetchDevices()
  const entities = useEntities()
  const rooms = useFetchRooms()
  const entityRegistry = useFetchEntityRegistry()
  const floors = useFetchFloors()

  const selectedFloor = floor
    ? floors.find((fetchedFloor) => fetchedFloor?.floor_id === floor)
    : null
  const selectedRoom = room
    ? rooms.find((fetchedRoom) => fetchedRoom?.area_id === room)
    : null

  const groupedRooms = useMemo(() => {
    return mapEntitiesToRooms(entities, devices, rooms, entityRegistry)
  }, [entities, devices, rooms, entityRegistry])

  const devicesToDisplay = useMemo<DeviceDisplay[]>(() => {
    // First, filter by floor if a floor is selected
    let filteredRooms = groupedRooms

    if (floor) {
      // Find the floor by name to get its floor_id

      if (selectedFloor) {
        // Filter rooms to only include those on the selected floor
        filteredRooms = groupedRooms.filter(
          (groupedRoom) => groupedRoom.room.floor_id === selectedFloor.floor_id,
        )
      }
    }

    // Then, filter by room if a room is selected
    if (!selectedRoom || selectedRoom.name === 'home') {
      return filteredRooms.flatMap((groupedRoom) => groupedRoom.devices)
    }

    const foundRoom = filteredRooms.find(
      (groupedRoom) => groupedRoom.room.area_id === selectedRoom.area_id,
    )
    return foundRoom?.devices ?? []
  }, [groupedRooms, floor, selectedRoom, selectedFloor])

  // const entitiesToDisplay = useMemo<EntityRegistryEntry[]>(() => {
  //   return entityRegistry.filter(
  //     (entity) => entity.area_id && entity.area_id === selectedRoom?.area_id,
  //   )
  // }, [entityRegistry, selectedRoom])
  // console.log('selectedRoom: ', selectedRoom)

  // console.log('entitiesToDisplay: ', entitiesToDisplay)

  return { devices, devicesToDisplay }
}
