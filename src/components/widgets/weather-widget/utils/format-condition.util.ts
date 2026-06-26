export function formatCondition(condition?: string): string {
  if (!condition) {
    return 'Unknown'
  }

  const normalized = condition.toLowerCase()

  if (normalized.includes('clear')) {
    return 'Clear Sky'
  }
  if (normalized.includes('sunny')) {
    return 'Sunny'
  }
  if (normalized.includes('partlycloudy')) {
    return 'Partly Cloudy'
  }
  if (normalized.includes('cloudy')) {
    return 'Cloudy'
  }
  if (normalized.includes('rain')) {
    return 'Rainy'
  }
  if (normalized.includes('shower')) {
    return 'Showers'
  }
  if (normalized.includes('snow')) {
    return 'Snowy'
  }
  if (normalized.includes('fog')) {
    return 'Foggy'
  }

  return condition
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
