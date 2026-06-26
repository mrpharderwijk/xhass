import { HassEntity } from 'home-assistant-js-websocket'
import React from 'react'

export interface HomeAssistantInstance {
  locationName: string
  uuid: string
  version: string
  externalUrl: string
  internalUrl: string
  baseUrl: string
  requiresApiPassword: boolean
}

export interface Floor {
  floor_id: string
  name: string
  level: number
  icon: string | null
}

export interface Area {
  area_id: string
  name: string
  picture: string | null
  floor_id: string | null
}

export interface Device {
  id: string
  name: string
  area_id: string | null
  name_by_user: string | null
  manufacturer: string | null
  model: string | null
  identifiers: Array<[string, string]>
  connections: Array<[string, string]>
  via_device_id: string | null
  disabled_by: string | null
  entry_type: string | null
  configuration_url: string | null
  entities: string[] // Array of entity IDs that belong to this device
}

export enum ConnectionStatus {
  Disconnected,
  Reconnecting,
  Connected,
}

export type HassEntitiesOpt = {
  [entityId: string]: HassEntity | undefined
}

export interface DeviceDisplay {
  id: string
  name: string
  zone: string
  type: string
  manufacturer: string | null
  state: boolean | null // true = on, false = off, null = n/a
  batteryLevel: string | null
  batteries: string | null
  energy: string | null
  icon: React.ReactNode
  isLocked: boolean
  entities: HassEntity[]
}
