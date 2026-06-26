'use client'

import Fuse from 'fuse.js'
import React, {
  PropsWithChildren,
  ReactElement,
  useContext,
  useEffect,
  useRef,
} from 'react'
import { createContext } from 'react'

import { useHassStore } from '@/stores/hass.store'

const SearchContext = createContext<Fuse<any> | undefined>(undefined)

export function SearchContextProvider({
  children,
}: PropsWithChildren): ReactElement {
  const { entities } = useHassStore()

  const fuse = useRef<Fuse<any> | undefined>(
    new Fuse([], {
      keys: ['entity_id', 'friendly_name'],
      threshold: 0.2,
    }),
  )

  useEffect(() => {
    fuse.current.setCollection(
      Object.values(entities).map(
        ({ entity_id, attributes: { friendly_name } }) => ({
          entity_id,
          friendly_name,
        }),
      ),
    )
  }, [entities])

  return (
    <SearchContext.Provider value={fuse.current}>
      {children}
    </SearchContext.Provider>
  )
}

export function useSearchContext(): Fuse<any> | undefined {
  const context = useContext(SearchContext)

  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider')
  }

  return context
}
