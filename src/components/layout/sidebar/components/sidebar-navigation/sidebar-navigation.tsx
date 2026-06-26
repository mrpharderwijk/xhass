import { BarChart3, GitGraph, Home, LayoutGrid } from 'lucide-react'
import { usePathname } from 'next/navigation'
import React, { ReactElement, useState } from 'react'

import { NavItem } from '@/components/layout/sidebar/components/sidebar-nav-item/sidebar-nav-item'
import { TreeItem } from '@/components/layout/sidebar/components/sidebar-tree-item/sidebar-tree-item'
import { useSidebarData } from '@/components/layout/sidebar/hooks/use-sidebar-data/use-sidebar-data'
import { getAreaIcon } from '@/components/layout/sidebar/utils/get-icon.util'
import {
  hasActiveChild,
  isActive,
} from '@/components/layout/sidebar/utils/is-active.util'
import { cn } from '@/utils/cn'
import { encodeParam } from '@/utils/url'

interface SidebarNavigationProps {
  isCompact?: boolean
}

export function SidebarNavigation({
  isCompact = false,
}: SidebarNavigationProps): ReactElement {
  const pathname = usePathname()
  const {
    floors,
    floorGroups,
    ungroupedAreas,
    deviceCountsByRoom,
    deviceCountsByFloor,
    totalDevicesWithLocation,
  } = useSidebarData()

  const [homeExpanded, setHomeExpanded] = useState(true)

  return (
    <nav
      className={cn(
        'flex-1 overflow-y-auto',
        isCompact ? 'px-3' : 'flex gap-0',
      )}
    >
      {/* Left Column - Navigation Icons */}
      <div
        className={cn(
          'flex flex-col gap-3',
          isCompact ? '' : 'px-3 py-0 border-r border-white/[0.06]',
        )}
      >
        <NavItem
          icon={<Home size={22} />}
          active={pathname === '/'}
          href="/"
          isCompact={isCompact}
        />
        <NavItem
          icon={<LayoutGrid size={22} />}
          active={pathname?.startsWith('/devices')}
          href="/devices"
          isCompact={isCompact}
        />
        <NavItem icon={<GitGraph size={22} />} href="#" isCompact={isCompact} />
        <NavItem
          icon={<BarChart3 size={22} />}
          href="#"
          isCompact={isCompact}
        />
      </div>

      {/* Right Column - Tree View (Only show when not compact) */}
      {!isCompact && (
        <div className="flex-1 px-4 py-0 overflow-y-auto">
          <TreeItem
            id="home"
            label="Home"
            icon={<Home size={16} />}
            expanded={homeExpanded}
            onToggle={() => setHomeExpanded(!homeExpanded)}
            active={
              isActive(pathname, '/devices') &&
              !hasActiveChild(pathname, '/devices')
            }
            href="/devices"
            badge={totalDevicesWithLocation}
          >
            {/* Render floors with their areas */}
            {floors.map((floor) => {
              const floorPath = `/devices/${encodeParam(floor.name)}`
              return (
                <TreeItem
                  key={floor.floor_id}
                  label={floor.name}
                  icon={<Home size={16} />}
                  level={1}
                  active={isActive(pathname, floorPath)}
                  href={floorPath}
                  expanded={true}
                  badge={deviceCountsByFloor[floor.floor_id] || 0}
                >
                  {floorGroups[floor.floor_id]?.map((area) => {
                    const areaPath = `${floorPath}/${encodeParam(area.name)}`
                    return (
                      <TreeItem
                        key={area.area_id}
                        label={area.name}
                        icon={getAreaIcon(area.name)}
                        level={2}
                        active={isActive(pathname, areaPath)}
                        href={areaPath}
                        badge={deviceCountsByRoom[area.area_id] || 0}
                      />
                    )
                  })}
                </TreeItem>
              )
            })}

            {/* Render ungrouped areas */}
            {ungroupedAreas.map((area) => {
              const areaPath = `/devices/${encodeParam(area.name)}`
              return (
                <TreeItem
                  key={area.area_id}
                  label={area.name}
                  icon={getAreaIcon(area.name)}
                  level={1}
                  active={isActive(pathname, areaPath)}
                  href={areaPath}
                  badge={deviceCountsByRoom[area.area_id] || 0}
                />
              )
            })}
          </TreeItem>
        </div>
      )}
    </nav>
  )
}
