import { ReactElement, useMemo } from 'react'

import { cn } from '@/utils/cn'

interface BatteryStateProps {
  state: string | number | null
}

export function BatteryState({ state }: BatteryStateProps): ReactElement {
  const batteryLevel: number | null = useMemo(() => {
    if (state === undefined || state === null) {
      return null
    }

    if (typeof state !== 'number') {
      return state === 'on' ? 0 : 100
    }

    if (typeof state === 'number') {
      return state
    }

    return null
  }, [state])

  const batteryTitle: string = useMemo(() => {
    if (state === undefined || state === null) {
      return '-'
    }

    if (typeof state !== 'number') {
      return state === 'on' ? 'LOW' : 'OK'
    }

    if (typeof state === 'number') {
      return `${state}%`
    }

    return '-'
  }, [state])

  const batteryLevelClassNames = cn(
    'm-px rounded-tl-xs rounded-bl-xs h-[calc(100%-2px)] transition-all duration-300',
    {
      'rounded-tr-xs rounded-br-xs': batteryLevel === 100,
      'bg-gray-400 w-[2px]': batteryLevel === null,
      'bg-red-500': batteryLevel <= 20,
      'bg-yellow-400': batteryLevel > 20 && batteryLevel <= 80,
      'bg-green-500': batteryLevel > 80,
    },
  )

  return (
    <div className="flex items-center gap-2">
      <div className="inline-flex relative w-6 h-3 rounded border border-[#58595D] after:content-[''] after:absolute after:h-1 after:w-0.5 after:bg-[#58595D] after:rounded-tr-[10px] after:rounded-br-[10px] after:left-full after:top-1/2 after:-translate-y-1/2 after:translate-x-[2px]">
        <div
          className={batteryLevelClassNames}
          style={{
            width: batteryLevel === 0 ? '3px' : `${batteryLevel}px`,
          }}
        />
      </div>
      <span className="text-xs">{batteryTitle}</span>
    </div>
  )
}
