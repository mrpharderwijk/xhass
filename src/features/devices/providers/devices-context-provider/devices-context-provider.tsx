'use client'

import {
  createContext,
  PropsWithChildren,
  ReactElement,
  useContext,
  useMemo,
} from 'react'

import { useDevices } from '@/features/devices/hooks/use-devices/use-devices'
import { Device, DeviceDisplay } from '@/types'

type DevicesContextState = {
  devices: Device[]
  devicesToDisplay: DeviceDisplay[]
  floor?: string
  room?: string
}

const DevicesContext = createContext<DevicesContextState>({
  devices: [],
  devicesToDisplay: [],
  floor: undefined,
  room: undefined,
})

type DevicesContextProviderProps = PropsWithChildren<
  Pick<DevicesContextState, 'floor' | 'room'>
>

export function DevicesContextProvider({
  children,
  floor,
  room,
}: DevicesContextProviderProps): ReactElement {
  const { devices, devicesToDisplay } = useDevices({
    floor,
    room,
  })

  const value = useMemo(
    () => ({
      devices,
      devicesToDisplay,
      floor,
      room,
    }),
    [devices, devicesToDisplay, floor, room],
  )

  return (
    <DevicesContext.Provider value={value}>{children}</DevicesContext.Provider>
  )
}

export function useDevicesContext(): DevicesContextState {
  const context = useContext(DevicesContext)

  if (!context) {
    throw new Error(
      'useDevicesContext must be used within a DevicesContextProvider',
    )
  }

  return context
}
