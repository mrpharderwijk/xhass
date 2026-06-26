import { PropsWithChildren, ReactElement } from 'react'

import { Header } from '@/components/layout/header/header'
import { Sidebar } from '@/components/layout/sidebar/sidebar'

export default function ProtectedLayout({
  children,
}: PropsWithChildren): ReactElement {
  return (
    <>
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <Header />
        {children}
      </div>
    </>
  )
}
