'use client'

import { ArrowUpDown, BatteryFull, BatteryLow, Lock } from 'lucide-react'
import React, { ReactElement } from 'react'

import { BatteryState } from '@/components/device-table/battery-state'
import { useDevicesContext } from '@/features/devices/providers/devices-context-provider/devices-context-provider'
import { cn } from '@/utils/cn'

export function DeviceTable(): ReactElement {
  const { devicesToDisplay } = useDevicesContext()

  if (!devicesToDisplay?.length) {
    return (
      <div className="w-full overflow-hidden rounded-xl border border-white/5 bg-[#16181d] p-8 text-center">
        <p className="text-gray-400">No devices found</p>
      </div>
    )
  }

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/5 bg-[#16181d]">
      <table className="w-full text-left text-sm text-gray-400">
        <thead className="bg-[#1a1d24] text-gray-200 font-medium">
          <tr>
            <Th>Name</Th>
            <Th>Zone</Th>
            <Th>Type</Th>
            <Th>Manufacturer</Th>
            <Th>State</Th>
            <Th>Battery status</Th>
            <Th>Batteries</Th>
            <Th>Energy</Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {devicesToDisplay.map((device) => (
            <tr
              key={device.id}
              className="hover:bg-white/5 transition-colors group"
            >
              <td className="p-4 flex items-center gap-3 text-gray-300">
                {/* Status/Icon Container */}
                <div className="relative">
                  {device.isLocked && (
                    <div className="absolute -left-4 -top-0 bg-pink-500 w-8 h-8 flex items-center justify-center rounded-r-full text-white z-10 clip-diagonal transform -translate-x-2">
                      <Lock size={12} className="ml-1" />
                    </div>
                  )}
                  {/* Pink triangle overlay for locked items in image is tricky, simplified here */}

                  <div
                    className={cn(
                      'w-8 h-8 rounded-lg flex items-center justify-center border border-white/10',
                      device.isLocked
                        ? 'bg-pink-500/10 text-pink-500 border-pink-500/20'
                        : 'bg-white/5 text-gray-400',
                    )}
                  >
                    {device.icon}
                  </div>
                </div>
                <span className="font-medium">{device.name}</span>
              </td>
              <td className="p-4">{device.zone}</td>
              <td className="p-4">{device.type}</td>
              <td className="p-4">{device.manufacturer}</td>
              <td className="p-4">
                {device.state !== null ? (
                  <div
                    className={cn(
                      'w-10 h-5 rounded-full relative transition-colors cursor-pointer',
                      device.state ? 'bg-white' : 'bg-gray-600',
                    )}
                  >
                    <div
                      className={cn(
                        'absolute top-1 bottom-1 w-3 h-3 rounded-full transition-all bg-black',
                        device.state ? 'right-1' : 'left-1',
                      )}
                    />
                  </div>
                ) : (
                  <span className="text-gray-600">-</span>
                )}
              </td>
              <td className="p-4">
                {device.batteryLevel ? (
                  <BatteryState state={device.batteryLevel} />
                ) : (
                  <span>-</span>
                )}
              </td>
              <td className="p-4">{device.batteries || '-'}</td>
              <td className="p-4">{device.energy || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const Th = ({ children }: { children: React.ReactNode }): ReactElement => (
  <th className="p-4 font-normal text-xs uppercase tracking-wider text-gray-400 cursor-pointer hover:text-white transition-colors select-none">
    <div className="flex items-center gap-2">
      {children}
      <ArrowUpDown size={12} className="opacity-0 group-hover:opacity-100" />
    </div>
  </th>
)

const BatteryIcon = ({ level }: { level: 'OK' | 'LOW' }): ReactElement => {
  if (level === 'OK')
    return <BatteryFull size={16} className="text-green-500" />
  return <BatteryLow size={16} className="text-gray-500" />
}
