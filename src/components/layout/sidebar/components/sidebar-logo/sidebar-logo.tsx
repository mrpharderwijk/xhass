import React, { ReactElement } from 'react'

import { cn } from '@/utils/cn'

interface SidebarLogoProps {
  isCompact?: boolean
}

export function SidebarLogo({
  isCompact = false,
}: SidebarLogoProps): ReactElement {
  return (
    <div
      className={cn(
        'flex items-center gap-3 mb-6',
        isCompact ? 'justify-center py-6' : 'px-5 pt-6',
      )}
    >
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 flex items-center justify-center shrink-0 shadow-lg">
        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-yellow-300 to-orange-400" />
      </div>
      {!isCompact && (
        <span className="font-semibold text-lg text-white">Devices</span>
      )}
    </div>
  )
}
