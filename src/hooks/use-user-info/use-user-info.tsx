import { useHassStore } from '@/stores/hass.store'

export function useUserInfo(): { name: string; avatar: string } {
  const { user, person, config } = useHassStore()

  const name = person?.attributes.friendly_name ?? user?.name ?? 'User'
  const avatar = person?.attributes.entity_picture
    ? `${config?.external_url}${person.attributes.entity_picture}`
    : `https://ui-avatars.com/api/?name=${user?.name ?? 'User'}&background=random`

  return {
    name,
    avatar,
  }
}
