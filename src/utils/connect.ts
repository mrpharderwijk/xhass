import { Auth, getAuth } from 'home-assistant-js-websocket'

import useAuthStore from '@/stores/auth.store'
import { HomeAssistantInstance } from '@/types'

export async function connect(
  instance: HomeAssistantInstance,
  preferExternal?: boolean,
): Promise<Auth> {
  const { internalUrl, externalUrl } = instance

  return getAuth({
    hassUrl: preferExternal ? externalUrl || internalUrl : internalUrl,
    saveTokens: (data) => useAuthStore.getState().saveAuthData(data),
  })
}
