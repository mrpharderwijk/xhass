import { ReadonlyHeaders } from 'next/dist/server/web/spec-extension/adapters/headers'

export function getPathnameFromHeaders(headersList: ReadonlyHeaders): string {
  const url = headersList.get('x-url') || headersList.get('referer') || ''
  try {
    // Try parse as full URL, fallback to empty string if not available
    if (url.startsWith('http')) {
      return new URL(url).pathname
    }
    // If url is just a path
    if (url.startsWith('/')) {
      return url
    }
    return ''
  } catch {
    return ''
  }
}
