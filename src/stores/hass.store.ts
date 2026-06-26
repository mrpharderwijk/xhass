import {
  Connection,
  HassConfig,
  HassEntities,
  HassEntity,
  HassServices,
  HassUser,
} from 'home-assistant-js-websocket'
import { create } from 'zustand'

interface HassStore {
  connection?: Connection
  entities: HassEntities
  services: HassServices
  config: Partial<HassConfig>
  user: HassUser | null
  person: HassEntity | null
}

export const useHassStore = create<HassStore>(() => ({
  entities: {},
  services: {},
  config: {},
  user: null,
  person: null,
}))
