import React, { PropsWithChildren, ReactElement } from 'react'

import { StatusToast } from '@/components/status-toast/status-toast'

export function AuthPage({ children }: PropsWithChildren): ReactElement {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 w-full">
      {children}
      <StatusToast />
    </div>
  )
}
