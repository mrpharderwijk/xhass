import Link from 'next/link'
import React, { ReactElement } from 'react'

import { cn } from '@/utils/cn'

interface TreeItemProps {
  id?: string
  label: string
  icon?: React.ReactNode
  level?: number
  children?: React.ReactNode
  expanded?: boolean
  onToggle?: () => void
  active?: boolean
  href?: string
  badge?: number
}

export const TreeItem = ({
  label,
  icon,
  level = 0,
  children,
  expanded,
  onToggle,
  active,
  href,
  badge,
}: TreeItemProps): ReactElement => {
  const hasChildren = Boolean(children)
  const isClickable = Boolean(href)

  const content = (
    <>
      {icon && (
        <div
          className={cn(
            'shrink-0 flex items-center justify-center',
            active
              ? 'text-blue-400'
              : 'text-gray-400 group-hover:text-gray-300',
          )}
        >
          {icon}
        </div>
      )}
      <span className="text-[15px] font-normal truncate flex-1">{label}</span>
      {badge !== undefined && badge > 0 && (
        <span
          className={cn(
            'shrink-0 px-2 py-0.5 rounded-full text-xs font-medium',
            active
              ? 'bg-blue-500/20 text-blue-400'
              : 'bg-white/10 text-gray-400 group-hover:text-gray-300',
          )}
        >
          {badge}
        </span>
      )}
    </>
  )

  return (
    <div>
      {isClickable ? (
        <Link
          href={href}
          className={cn(
            'flex items-center gap-2.5 py-2 px-2 rounded-lg cursor-pointer transition-all duration-150 group',
            active
              ? 'text-blue-400 bg-blue-500/[0.1]'
              : 'text-gray-300 hover:text-white hover:bg-white/[0.04]',
          )}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
        >
          {content}
        </Link>
      ) : (
        <div
          className={cn(
            'flex items-center gap-2.5 py-2 px-2 rounded-lg cursor-pointer transition-all duration-150 group',
            active
              ? 'text-blue-400'
              : 'text-gray-300 hover:text-white hover:bg-white/[0.04]',
          )}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
          onClick={hasChildren ? onToggle : undefined}
        >
          {content}
        </div>
      )}
      {hasChildren && expanded && <div className="mt-0.5">{children}</div>}
    </div>
  )
}
