import { ReactElement } from 'react'

import { DeviceTable } from '@/components/device-table/device-table'
import { StatusToast } from '@/components/status-toast/status-toast'
import { DevicesContextProvider } from '@/features/devices/providers/devices-context-provider/devices-context-provider'

export type NextPageWithParams = {
  params: Promise<{ [key: string]: string | string[] | undefined }>
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function DevicesFilterPage({
  params,
}: NextPageWithParams): Promise<ReactElement> {
  const { slug } = await params

  const floor = slug?.[0] ?? undefined
  const room = slug?.[1] ?? undefined

  return (
    <main className="flex-1 overflow-y-auto p-6">
      <DevicesContextProvider floor={floor as string} room={room as string}>
        <DeviceTable />
      </DevicesContextProvider>
      <StatusToast />
    </main>
  )
}
