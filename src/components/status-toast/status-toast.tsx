'use client'

import React, { ReactElement, useRef, useState } from 'react'

import { useHassContext } from '@/providers/hass-context-provider/hass-context-provider'
import { ConnectionStatus } from '@/types'
import { cn } from '@/utils/cn'

const StatusText: Record<ConnectionStatus, string> = {
  [ConnectionStatus.Connected]: 'Connected',
  [ConnectionStatus.Disconnected]: 'Disconnected',
  [ConnectionStatus.Reconnecting]: 'Reconnecting',
}

export function StatusToast(): ReactElement {
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const { status } = useHassContext()
  const [showStatusToast, setShowStatusToast] = useState(true)
  const statusIndicatorPingClassNames = cn(
    '"absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"',
    {
      'bg-green-500': status === ConnectionStatus.Connected,
      'bg-red-500': status === ConnectionStatus.Disconnected,
      'bg-yellow-500': status === ConnectionStatus.Reconnecting,
    },
  )
  const indicatorInnerClassNames = cn(
    'relative inline-flex size-3 rounded-full',
    {
      'bg-green-500': status === ConnectionStatus.Connected,
      'bg-red-500': status === ConnectionStatus.Disconnected,
      'bg-yellow-500': status === ConnectionStatus.Reconnecting,
    },
  )
  const statusToastClassNames = cn(
    'fixed bottom-8 right-8 font-bold transition-all duration-250 ease-in-out z-50 p-4 bg-[#1a1d24] shadow-lg rounded-lg border border-white/6 flex items-center gap-2',
    {
      'opacity-100 translate-y-0': showStatusToast,
      'opacity-0 translate-y-full pointer-events-none': !showStatusToast,
    },
  )

  // useEffect(() => {
  //   if (timeout.current) {
  //     clearTimeout(timeout.current)
  //   }
  //   setShowStatusToast(true)

  //   if (status !== ConnectionStatus.Reconnecting) {
  //     timeout.current = setTimeout(() => {
  //       setShowStatusToast(false)
  //       timeout.current = undefined
  //     }, 3000)
  //   }

  //   return (): void => {
  //     if (timeout.current) {
  //       clearTimeout(timeout.current)
  //       timeout.current = undefined
  //     }
  //   }
  // }, [status])

  return (
    <div className={statusToastClassNames}>
      <div className="flex-initial">
        <span className="relative flex size-3">
          <span className={statusIndicatorPingClassNames} />
          <span className={indicatorInnerClassNames} />
        </span>
      </div>
      <span className="flex-auto text-gray-300 text-sm">
        {StatusText[status]}
      </span>
    </div>
  )
}
