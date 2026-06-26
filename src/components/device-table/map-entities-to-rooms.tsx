import { HassEntity } from 'home-assistant-js-websocket'
import { Lock, Speaker, Thermometer, Tv } from 'lucide-react'
import React, { ReactElement } from 'react'

import { EntityRegistryEntry } from '@/hooks/use-fetch-entity-registry/use-fetch-entity-registry'
import {
  Area,
  Device as DeviceType,
  DeviceDisplay,
  HassEntitiesOpt,
} from '@/types'

interface GroupedRoom {
  room: Area
  devices: DeviceDisplay[]
  entities: HassEntity[]
}

// Helper function to get icon for device based on domain
const getDeviceIcon = (domain: string): ReactElement => {
  switch (domain) {
    case 'media_player':
      return <Speaker size={16} />
    case 'climate':
    case 'thermostat':
      return <Thermometer size={16} />
    case 'lock':
      return <Lock size={16} />
    case 'tv':
      return <Tv size={16} />
    default:
      return <Speaker size={16} />
  }
}

// Helper function to determine if state is on/off/null
const getState = (state: string, domain: string): boolean | null => {
  if (domain === 'climate' || domain === 'sensor' || domain === 'thermostat') {
    return null // These don't have on/off states
  }
  if (state === 'unavailable' || state === 'unknown') {
    return null
  }
  return state === 'on'
}

// Helper function to transform device and entities into DeviceDisplay model
const transformToDeviceDisplay = (
  device: DeviceType,
  entities: HassEntity[],
  areaName: string,
): DeviceDisplay => {
  // Find primary entity (prefer switch, light, or first entity with state)
  const primaryEntity =
    entities.find(
      (entity) =>
        entity.entity_id.startsWith('switch.') ||
        entity.entity_id.startsWith('light.') ||
        entity.entity_id.startsWith('climate.'),
    ) ||
    entities.find(
      (entity) => entity.state !== 'unavailable' && entity.state !== 'unknown',
    ) ||
    entities[0]

  const hasBattery = entities.some((entity) =>
    entity.attributes.device_class?.toLowerCase().includes('battery'),
  )

  // Get domain from primary entity or first entity
  const domain = primaryEntity?.entity_id.split('.')[0] || 'unknown'

  // Determine if device is locked
  const isLocked = entities.some((e) => e.entity_id.startsWith('lock.'))

  // Get state from primary entity
  const state = primaryEntity ? getState(primaryEntity.state, domain) : null

  // Get battery level from entities (check all entities for battery info)
  let batteryLevel: string | null = null
  let batteries: string | null = null
  if (hasBattery) {
    const batteryEntity = entities.find((entity) =>
      entity.attributes.device_class?.toLowerCase().includes('battery'),
    )
    if (batteryEntity) {
      batteryLevel = batteryEntity?.state
    }
  }

  // Get energy from entities
  let energy: string | null = null
  for (const entity of entities) {
    if (
      entity.attributes.unit_of_measurement === 'kWh' ||
      entity.entity_id.includes('energy')
    ) {
      const energyValue = entity.attributes.state || entity.state
      if (
        energyValue &&
        energyValue !== 'unavailable' &&
        energyValue !== 'unknown'
      ) {
        energy = `${energyValue} ${
          entity.attributes.unit_of_measurement || ''
        }`.trim()
        break
      }
    }
  }

  // Get device name (prefer name_by_user, fallback to name)
  const name = device.name_by_user || device.name

  // Get type (prefer model, fallback to domain)
  const type = domain || device.model

  // if (
  //   device?.id?.startsWith('5f7f125cd7b0a7c30ac78576503540d4') &&
  //   device?.area_id === 'entryway'
  // ) {
  //   console.log(
  //     'device/entites/primaryEntity/hasBattery/batteryEntity: ',
  //     device,
  //     entities,
  //     primaryEntity,
  //     hasBattery,
  //     entities.find((entity) =>
  //       entity.attributes.device_class?.toLowerCase().includes('battery'),
  //     ),
  //   )
  //   console.log('batteryLevel: ', batteryLevel)
  // }

  return {
    id: device.id,
    name,
    zone: areaName,
    type,
    manufacturer: device.manufacturer,
    state,
    batteryLevel,
    batteries,
    energy,
    icon: getDeviceIcon(domain),
    isLocked,
    entities,
  }
}

/**
 * Maps entities to rooms (areas) by grouping devices by their area_id.
 * Only includes devices with valid area_id and maps their entities.
 *
 * @param entities - Object mapping entity_id to HassEntity
 * @param devices - Array of devices
 * @param rooms - Array of areas/rooms
 * @param entityRegistry - Array of entity registry entries (contains device_id links)
 * @returns Array of grouped rooms with their devices and entities
 */
export function mapEntitiesToRooms(
  entities: HassEntitiesOpt,
  devices: DeviceType[],
  rooms: Area[],
  entityRegistry: EntityRegistryEntry[],
): GroupedRoom[] {
  // Early return if no entities or devices
  if (!entities || Object.keys(entities).length === 0) {
    return []
  }

  if (!devices || devices.length === 0) {
    return []
  }

  // Filter devices to only include those with valid area_id
  const devicesWithArea = devices.filter(
    (device) =>
      device.area_id &&
      device.area_id !== null &&
      device.area_id !== undefined &&
      device.area_id !== '',
  )

  // Create a map of entity_id -> HassEntity for quick lookup
  const entityMap = new Map<string, HassEntity>()
  Object.entries(entities).forEach(([entityId, entity]) => {
    if (entity) {
      entityMap.set(entityId, entity)
    }
  })

  // Create a map of device_id -> entity registry entries
  const deviceEntityRegistryMap = new Map<string, EntityRegistryEntry[]>()
  entityRegistry.forEach((entry) => {
    if (entry.device_id) {
      const existing = deviceEntityRegistryMap.get(entry.device_id) || []
      existing.push(entry)
      deviceEntityRegistryMap.set(entry.device_id, existing)
    }
  })

  // Group devices by room (area_id)
  return rooms.map((room) => {
    // Find all devices in this room
    const devicesInRoom = devicesWithArea.filter(
      (device) => device.area_id === room.area_id,
    )

    // Map each device to DeviceDisplay
    const deviceDisplays: DeviceDisplay[] = devicesInRoom.map((device) => {
      // Get entity registry entries for this device
      const deviceEntityRegistryEntries =
        deviceEntityRegistryMap.get(device.id) || []

      // Map entity registry entries to actual HassEntity objects
      const deviceEntities: HassEntity[] = []
      deviceEntityRegistryEntries.forEach((registryEntry) => {
        const entity = entityMap.get(registryEntry.entity_id)
        if (entity) {
          deviceEntities.push(entity)
        }
      })

      // Transform device and entities to DeviceDisplay
      return transformToDeviceDisplay(device, deviceEntities, room.name)
    })

    const roomEntities = Object.values(entities).filter(
      (entity) => entity?.attributes?.area_id === room.area_id,
    )

    return {
      room,
      devices: deviceDisplays,
      entities: roomEntities,
    }
  })
}
