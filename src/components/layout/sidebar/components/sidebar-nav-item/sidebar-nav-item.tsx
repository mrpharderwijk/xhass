import Link from 'next/link'
import React, { ReactElement } from 'react'

import { cn } from '@/utils/cn'

interface NavItemProps {
  icon: React.ReactNode
  active?: boolean
  href: string
  isCompact?: boolean
}

export function NavItem({
  icon,
  active,
  href,
  isCompact,
}: NavItemProps): ReactElement {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center justify-center rounded-xl transition-all duration-200',
        isCompact ? 'w-12 h-12' : 'w-12 h-12',
        active
          ? 'text-blue-400 bg-blue-500/[0.15] shadow-lg shadow-blue-500/20'
          : 'text-gray-500 hover:text-gray-300 hover:bg-white/[0.06]',
      )}
    >
      {icon}
    </Link>
  )
}
