import {
  Bath,
  Bed,
  Flower2,
  Home,
  Sofa,
  Utensils,
  Warehouse,
} from 'lucide-react'
import { ReactElement } from 'react'

export const getAreaIcon = (areaName: string): ReactElement => {
  const name = areaName.toLowerCase()
  if (name.includes('bathroom') || name.includes('bath')) {
    return <Bath size={16} />
  }
  if (name.includes('bedroom') || name.includes('bed')) {
    return <Bed size={16} />
  }
  if (name.includes('living') || name.includes('lounge')) {
    return <Sofa size={16} />
  }
  if (name.includes('kitchen') || name.includes('dining')) {
    return <Utensils size={16} />
  }
  if (name.includes('garden') || name.includes('yard')) {
    return <Flower2 size={16} />
  }
  if (
    name.includes('shed') ||
    name.includes('garage') ||
    name.includes('storage')
  ) {
    return <Warehouse size={16} />
  }

  // Default icon
  return <Home size={16} />
}
