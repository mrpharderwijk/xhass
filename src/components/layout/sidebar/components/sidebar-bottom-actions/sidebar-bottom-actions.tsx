import { Plus, Settings } from 'lucide-react'
import React, { ReactElement } from 'react'

import { cn } from '@/utils/cn'

interface SidebarBottomActionsProps {
  isCompact?: boolean
}

export function SidebarBottomActions({
  isCompact = false,
}: SidebarBottomActionsProps): ReactElement {
  return (
    <div
      className={cn(
        'border-t border-white/[0.06] space-y-2',
        isCompact ? 'p-3 pt-4' : 'p-4',
      )}
    >
      {!isCompact && (
        <button className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors w-full px-3 py-2.5 rounded-lg hover:bg-white/[0.06]">
          <Plus size={18} className="shrink-0" />
          <span className="text-sm font-medium">New Zone</span>
        </button>
      )}
      <button
        className={cn(
          'flex items-center gap-3 text-gray-400 hover:text-white transition-colors w-full rounded-lg hover:bg-white/[0.06]',
          isCompact ? 'justify-center p-3' : 'px-3 py-2.5',
        )}
      >
        <Settings size={18} className="shrink-0" />
        {!isCompact && <span className="text-sm font-medium">Settings</span>}
      </button>
    </div>
  )
}
