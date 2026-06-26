'use client'

import { usePathname } from 'next/navigation'
import React, { ReactElement } from 'react'

import { SidebarBottomActions } from '@/components/layout/sidebar/components/sidebar-bottom-actions/sidebar-bottom-actions'
import { SidebarLogo } from '@/components/layout/sidebar/components/sidebar-logo/sidebar-logo'
import { SidebarNavigation } from '@/components/layout/sidebar/components/sidebar-navigation/sidebar-navigation'
import { cn } from '@/utils/cn'

interface SidebarProps {
  className?: string
  isCompact?: boolean
}

export function Sidebar(): ReactElement {
  const pathname = usePathname()
  const isCompact = pathname === '/'
  return (
    <div
      className={cn(
        'bg-[#1a1d24] h-screen flex flex-col transition-all duration-300 ease-in-out',
        isCompact ? 'w-[72px]' : 'w-[300px]',
      )}
    >
      <SidebarLogo isCompact={isCompact} />
      <SidebarNavigation isCompact={isCompact} />
      <SidebarBottomActions isCompact={isCompact} />
    </div>
  )
}
