'use client'

import React, { PropsWithChildren, ReactElement } from 'react'

import { AuthContextProvider } from '@/providers/auth-context-provider/auth-context-provider'
import { DropDownContextProvider } from '@/providers/drop-down-context-provider/drop-down-context-provider'
import { HassContextProvider } from '@/providers/hass-context-provider/hass-context-provider'
import { SearchContextProvider } from '@/providers/search-context-provider/search-context-provider'

interface AppProviderProps extends PropsWithChildren {}

export function AppProvider({ children }: AppProviderProps): ReactElement {
  return (
    <AuthContextProvider>
      <HassContextProvider>
        <DropDownContextProvider>
          <SearchContextProvider>{children}</SearchContextProvider>
        </DropDownContextProvider>
      </HassContextProvider>
    </AuthContextProvider>
  )
}
