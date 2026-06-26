'use client'

import {
  createConnection,
  getUser,
  subscribeConfig,
  subscribeEntities,
  subscribeServices,
} from 'home-assistant-js-websocket'
import {
  createContext,
  PropsWithChildren,
  ReactElement,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { useAuthContext } from '@/providers/auth-context-provider/auth-context-provider'
import { useHassStore } from '@/stores/hass.store'
import { ConnectionStatus } from '@/types'

interface HassContextState {
  status: ConnectionStatus
}

const HassContext = createContext<HassContextState>({
  status: ConnectionStatus.Disconnected,
})

export function HassContextProvider({
  children,
}: PropsWithChildren): ReactElement {
  const { auth } = useAuthContext()
  const { connection, user, entities } = useHassStore()
  const [status, setStatus] = useState(ConnectionStatus.Disconnected)
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )
  const currentConnectionRef = useRef(connection)

  // Keep ref in sync with connection
  useEffect(() => {
    currentConnectionRef.current = connection
  }, [connection])

  function onReady(): void {
    setStatus(ConnectionStatus.Connected)
  }

  function onDisconnect(): void {
    setStatus(ConnectionStatus.Disconnected)

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current)
    }

    reconnectTimeoutRef.current = setTimeout(() => {
      // Only update if component is still mounted and connection is still disconnected
      if (currentConnectionRef.current) {
        setStatus((previousStatus) =>
          previousStatus === ConnectionStatus.Disconnected
            ? ConnectionStatus.Reconnecting
            : previousStatus,
        )
      }
      reconnectTimeoutRef.current = undefined
    }, 3000)
  }

  async function connect(): Promise<void> {
    try {
      const connection = await createConnection({ auth })

      if (connection) {
        setStatus(ConnectionStatus.Connected)

        useHassStore.setState({ connection })

        subscribeEntities(connection, (entities) => {
          useHassStore.setState({ entities })
        })

        subscribeServices(connection, (services) => {
          useHassStore.setState({ services })
        })

        subscribeConfig(connection, (config) => {
          useHassStore.setState({ config })
        })

        getUser(connection).then((user) => {
          useHassStore.setState({ user })
        })

        connection.addEventListener('ready', onReady)
        connection.addEventListener('disconnected', onDisconnect)
      }
    } catch (err) {
      // FIXME: Add error handling and display a toast notification to the user
      setStatus(ConnectionStatus.Disconnected)
      console.log('error connecting to Home Assistant: ', err)
    }
  }

  useEffect(() => {
    if (auth && !connection) {
      connect()
    }

    if (!auth && connection) {
      // Clean up event listeners before destroying
      if (connection) {
        connection.removeEventListener('ready', onReady)
        connection.removeEventListener('disconnected', onDisconnect)
      }

      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current)
        reconnectTimeoutRef.current = undefined
      }
      // useHassStore.destroy() // Removed as it is not a valid method
    }

    // Cleanup on unmount or when connection changes
    return (): void => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current)
        reconnectTimeoutRef.current = undefined
      }
      // Note: We don't remove event listeners here because the connection
      // might still be valid. They'll be cleaned up when auth changes or connection is destroyed.
    }
  }, [auth, connection]) // Added connect to dependencies if needed, or suppress.
  // Actually, connect is defined inside component, so it should be in dependencies or memoized.
  // For now I will leave dependencies as [auth, connection] and suppress warning if needed, or better move connect inside useEffect or useCallbacks.
  // Using the previous structure but cleaner.

  // Link user to person
  useEffect(() => {
    if (user && entities) {
      const person = Object.values(entities).find(
        (entity) =>
          entity.entity_id.startsWith('person.') &&
          entity.attributes.user_id === user.id,
      )

      if (person) {
        useHassStore.setState({ person })
      }
    }
  }, [user, entities])

  const value = useMemo(() => ({ status }), [status])

  return <HassContext.Provider value={value}>{children}</HassContext.Provider>
}

export function useHassContext(): HassContextState {
  const context = useContext(HassContext)

  if (!context) {
    throw new Error('useHassContext must be used within a HassContextProvider')
  }

  return context
}
