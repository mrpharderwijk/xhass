import { ForecastDay } from '@/hooks/use-fetch-weather/use-fetch-weather'

export function extractForecastFromResponse(
  response: unknown,
  weatherEntity: {
    attributes: { forecast?: ForecastDay[] }
  },
): ForecastDay[] {
  // Fallback to entity attributes if response is not an object
  if (!response || typeof response !== 'object') {
    return (
      (weatherEntity.attributes.forecast as ForecastDay[] | undefined) || []
    )
  }

  const responseObj = response as {
    context?: unknown
    response?: Record<string, { forecast?: ForecastDay[] }>
  }

  // Fallback to entity attributes if response structure is unexpected
  const serviceResponse = responseObj.response
  if (!serviceResponse) {
    return (
      (weatherEntity.attributes.forecast as ForecastDay[] | undefined) || []
    )
  }

  const entityKey = 'weather.buienradar'
  const weatherResponse = serviceResponse[entityKey]

  // Use forecast from service response if available
  if (weatherResponse?.forecast && Array.isArray(weatherResponse.forecast)) {
    return weatherResponse.forecast
  }

  // Fallback to entity attributes if service response doesn't have forecast
  return (weatherEntity.attributes.forecast as ForecastDay[] | undefined) || []
}
