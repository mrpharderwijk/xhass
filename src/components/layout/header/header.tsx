'use client'

import {
  Bell,
  ExternalLink,
  Grid,
  Home,
  LayoutGrid,
  List,
  LogOut,
  Moon,
  Plus,
  Search,
} from 'lucide-react'
import { ReactElement, useEffect, useRef } from 'react'

import { useUserInfo } from '@/hooks/use-user-info/use-user-info'
import { useAuthContext } from '@/providers/auth-context-provider/auth-context-provider'
import { useDropDownContext } from '@/providers/drop-down-context-provider/drop-down-context-provider'
import { useHassStore } from '@/stores/hass.store'

export function Header(): ReactElement {
  const { connection } = useHassStore()
  const { logout } = useAuthContext()
  const { currentOpenDropDown, openDropDown, closeDropDown } =
    useDropDownContext()
  const { name, avatar } = useUserInfo()
  console.log(name, avatar)

  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent): void {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeDropDown('user-dropdown')
      }
    }

    if (currentOpenDropDown === 'user-dropdown') {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return (): void => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [currentOpenDropDown, closeDropDown])

  return (
    <header className="flex items-center justify-between p-4 bg-[#111318] text-gray-200">
      {/* Left: View Toggles */}
      <div className="flex items-center gap-1 bg-[#1a1d24] p-1 rounded-xl border border-white/5">
        <button className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
          <List size={20} />
        </button>
        <button className="p-2 hover:bg-white/5 text-gray-400 hover:text-white rounded-lg transition-colors">
          <LayoutGrid size={20} />
        </button>
        <button className="p-2 hover:bg-white/5 text-gray-400 hover:text-white rounded-lg transition-colors">
          <Grid size={20} />
        </button>
      </div>

      {/* Right: Search & Actions */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            size={18}
          />
          <input
            type="text"
            placeholder="Search..."
            className="bg-[#1a1d24] border border-white/5 rounded-full py-2 pl-10 pr-4 w-64 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
          />
        </div>

        {/* Add Button */}
        <button className="w-10 h-10 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center transition-colors shadow-lg shadow-blue-500/20">
          <Plus size={24} />
        </button>

        {/* Notifications */}
        <button className="w-10 h-10 rounded-full bg-[#1a1d24] border border-white/5 hover:bg-white/5 text-gray-400 hover:text-white flex items-center justify-center transition-colors">
          <Bell size={20} />
        </button>

        {/* Theme Toggle */}
        <button className="w-10 h-10 rounded-full bg-[#1a1d24] border border-white/5 hover:bg-white/5 text-gray-400 hover:text-white flex items-center justify-center transition-colors">
          <Moon size={20} />
        </button>

        {/* User Avatar with Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => openDropDown('user-dropdown')}
            className="w-10 h-10 rounded-full bg-linear-to-br from-red-500 to-yellow-500 overflow-hidden border-2 border-[#1a1d24] hover:border-white/20 transition-colors"
          >
            <img src={avatar} alt={avatar} />
          </button>

          {/* Dropdown Menu */}
          {currentOpenDropDown === 'user-dropdown' && (
            <div
              className="absolute right-0 mt-2 w-80 bg-[#1a1d24] border border-white/10 rounded-2xl shadow-2xl overflow-hidden origin-top-right animate-in fade-in zoom-in-95 duration-200"
              style={{
                animation: 'fadeIn 200ms ease-out',
              }}
            >
              {/* User Info */}
              <div className="p-6 border-b border-white/5">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {name}
                </h3>
                <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
                  <span>My Account</span>
                  <ExternalLink size={16} />
                </button>
              </div>

              {/* Home Section */}
              <div className="p-4 border-b border-white/5">
                <button className="flex items-center gap-3 w-full p-3 hover:bg-white/5 rounded-xl transition-colors">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center">
                    <Home size={20} className="text-white" />
                  </div>
                  <span className="text-white font-medium">Homey</span>
                </button>
              </div>

              {/* Log Out */}
              <div className="p-4">
                <button
                  onClick={() => connection && logout(connection)}
                  className="flex items-center gap-3 w-full p-3 hover:bg-white/5 rounded-xl transition-colors text-gray-300 hover:text-white"
                >
                  <span className="font-medium">Log Out</span>
                  <LogOut size={20} className="ml-auto" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
