import { ReactElement } from 'react'

import { cn } from '@/utils/cn'

type WidgetTileProps = {
  children: ReactElement
  size: 'small' | 'medium' | 'large'
  className?: string
  color?: 'primary' | 'secondary'
  fullHeight?: boolean
}

export function WidgetTile({
  children,
  size,
  color = 'primary',
  className,
  fullHeight = false,
}: WidgetTileProps): ReactElement {
  const sizeClasses = {
    small: fullHeight ? '!w-[150px] !h-full' : '!w-[150px] !h-[150px]',
    medium: fullHeight ? '!w-[332px] !h-full' : '!w-[332px] !h-[280px]',
  }

  const colorClasses = {
    primary: 'bg-[#1a1d24]',
    secondary: 'bg-secondary',
  }

  const hasBackgroundClassname = className?.includes('bg-')

  const widgetClassNames = cn(
    className,
    '!rounded-2xl p-6 text-white flex flex-col justify-between',
    sizeClasses[size],
    color && !hasBackgroundClassname && colorClasses[color],
  )

  return <div className={widgetClassNames}>{children}</div>
}
