'use client'

import {
  Auth,
  Connection,
  ERR_CANNOT_CONNECT,
  ERR_CONNECTION_LOST,
  ERR_HASS_HOST_REQUIRED,
  ERR_INVALID_AUTH,
  ERR_INVALID_HTTPS_TO_HTTP,
  getAuth,
} from 'home-assistant-js-websocket'
import { useRouter } from 'next/navigation'
import {
  createContext,
  PropsWithChildren,
  ReactElement,
  useContext,
  useEffect,
  useState,
} from 'react'

import useAuthStore from '@/stores/auth.store'
import { useHassStore } from '@/stores/hass.store'
import { HomeAssistantInstance } from '@/types'

export interface AuthContextValues {
  auth: Auth | undefined
  connect(
    instance: HomeAssistantInstance,
    preferExternal?: boolean,
  ): Promise<Auth | undefined>
  logout(connection: Connection): void
}

const AuthContext = createContext<AuthContextValues>({
  auth: undefined,
  connect: async () => undefined,
  logout: () => {},
})

export function AuthContextProvider({
  children,
}: PropsWithChildren): ReactElement {
  const router = useRouter()
  const saveAuthData = useAuthStore((state) => state.saveAuthData)
  const loadAuthData = useAuthStore((state) => state.loadAuthData)
  const [auth, setAuth] = useState<Auth | undefined>(undefined)
  const [loading, setLoading] = useState(false)

  async function connect(
    instance: HomeAssistantInstance,
    preferExternal?: boolean,
  ): Promise<Auth | undefined> {
    const { internalUrl, externalUrl } = instance

    try {
      const a = await getAuth({
        hassUrl: preferExternal ? externalUrl || internalUrl : internalUrl,
        saveTokens: saveAuthData,
        loadTokens: loadAuthData,
      })

      if (a && a.accessToken) {
        setAuth(a)
        router.push('/')
      } else {
        console.warn(
          'Auth successful but no access token or auth object returned',
        )
      }

      return a
    } catch (e) {
      console.error('Connection failed:', e)
      throw e
    }
  }

  function logout(): void {
    useHassStore.setState({
      connection: undefined,
      entities: {},
      services: {},
      config: {},
    })
    saveAuthData(null)
    localStorage.clear()
    setAuth(undefined)
    router.push('/auth')
  }

  async function _getAuth(): Promise<void> {
    setLoading(true)
    try {
      const auth = await getAuth({
        saveTokens: saveAuthData,
        loadTokens: loadAuthData,
      })

      if (auth && auth.accessToken) {
        setAuth(auth)
      }
    } catch (err) {
      switch (err) {
        case ERR_HASS_HOST_REQUIRED:
          router.push('/auth')
          break
        case ERR_INVALID_AUTH:
          console.log('Invalid auth.')
          break
        case ERR_CANNOT_CONNECT:
          console.log("Can't connect.")
          break
        case ERR_INVALID_HTTPS_TO_HTTP:
          console.log('Invalid HTTPS to HTTP.')
          break
        case ERR_CONNECTION_LOST:
          console.log('Connection lost.')
          break
        default:
          break
      }
    }
    setLoading(false)
  }

  useEffect(() => {
    _getAuth()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return loading ? null : (
    <AuthContext.Provider
      value={{
        auth: auth,
        connect,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext(): AuthContextValues {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuthContext must be used within a AuthContextProvider')
  }

  return context
}
