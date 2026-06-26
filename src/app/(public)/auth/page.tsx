'use client'

import { useRouter } from 'next/navigation'
import { ReactElement, useEffect, useState } from 'react'

import { AuthPage } from '@/components/layout/auth-page/auth-page'
import { useDiscovery } from '@/hooks/use-discovery/use-discovery'
import { useAuthContext } from '@/providers/auth-context-provider/auth-context-provider'
import { HomeAssistantInstance } from '@/types'

export default function Page(): ReactElement {
  const router = useRouter()
  const { connect, auth } = useAuthContext()
  const { instances, loading } = useDiscovery(1)

  useEffect(() => {
    if (auth) {
      router.push('/')
    }
  }, [auth, router])

  const [url] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleLogin = async (): Promise<void> => {
    if (url) {
      try {
        // Construct a temporary instance object
        const instance: HomeAssistantInstance = {
          locationName: 'Manual',
          uuid: 'manual',
          version: '0.0.0',
          externalUrl: url,
          internalUrl: url,
          baseUrl: url,
          requiresApiPassword: false, // Assume false or handle otherwise
        }
        await connect(instance)
      } catch (e: any) {
        console.error(e)
        setError(e.message || 'Failed to connect')
      }
    }
  }

  return (
    <AuthPage>
      {loading && <div>Loading...</div>}
      {!loading && (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="w-full max-w-md p-6 bg-white rounded shadow-lg">
            {Object.keys(instances).length === 0 && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 rounded border border-red-200">
                No Home Assistant instances found
              </div>
            )}

            {Object.keys(instances).length > 0 && (
              <div>
                <h1 className="text-2xl font-bold mb-4 text-center">
                  Choose an instance
                </h1>
                <div className="flex flex-col gap-4">
                  {instances.map((instance) => (
                    <button
                      key={instance.uuid}
                      onClick={() => connect(instance)}
                      className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-medium"
                    >
                      {instance.locationName}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* {!loading && Object.keys(instances).length > 0 && (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="w-full max-w-md p-6 bg-white rounded shadow-lg">
            <h1 className="text-2xl font-bold mb-4 text-center">
              Connect to Home Assistant
            </h1>

            {error && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 rounded border border-red-200">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="url"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Home Assistant URL
                </label>
                <input
                  id="url"
                  type="text"
                  placeholder="http://homeassistant.local:8123"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <button
                onClick={handleLogin}
                className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-medium"
              >
                Connect
              </button>
            </div>
          </div>
        </div>
      )} */}
    </AuthPage>
  )
}
