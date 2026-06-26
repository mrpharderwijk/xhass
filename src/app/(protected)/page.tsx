import { ReactElement } from 'react'

import { GreetingWidget } from '@/components/widgets/greeting-widget/greeting-widget'
import { UserAvatarWidget } from '@/components/widgets/user-avatar-widget/user-avatar-widget'
import { WeatherWidget } from '@/components/widgets/weather-widget/weather-widget'

export default function Home(): ReactElement {
  return (
    <main className="flex-1 overflow-y-auto p-8 bg-[#111318]">
      <div className="flex flex-col gap-10">
        <GreetingWidget />

        <div className="grid grid-cols-1 md:grid-cols-8 gap-4">
          <div className="col-span-2 row-span-2">
            <WeatherWidget />
          </div>

          <div className="col-span-1 row-span-1">
            <UserAvatarWidget />
          </div>
          <div className="col-span-1 col-start-3 row-span-1 row-start-2">
            <UserAvatarWidget />
          </div>
        </div>
      </div>

      {/* Favorite Devices */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">
          Favorite Devices
        </h2>
        <p className="text-gray-400 text-sm">
          You don't have any favorite devices yet.
        </p>
      </div>

      {/* Favorite Flows */}
      <div>
        <h2 className="text-xl font-semibold text-white mb-3">
          Favorite Flows
        </h2>
        <p className="text-gray-400 text-sm">
          You don't have any favorite Flows yet.
        </p>
      </div>
    </main>
  )
}
