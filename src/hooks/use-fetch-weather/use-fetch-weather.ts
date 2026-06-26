'use client'

import { callService } from 'home-assistant-js-websocket'
import { useEffect, useState } from 'react'

import { extractForecastFromResponse } from '@/hooks/use-fetch-weather/utils/extract-forecast-from-response'
import { useHassStore } from '@/stores/hass.store'

export type ForecastDay = {
  datetime: string
  condition: string
  temperature: number
  templow: number
}

export enum BuienradarConditionEnum {
  CLEAR = 'clear',
  CLOUDY = 'cloudy',
  FOG = 'fog',
  RAINY = 'rainy',
  SNOWY = 'snowy',
  LIGHTNING = 'lightning',
}

export type WeatherData = {
  temperature: number | null
  condition: BuienradarConditionEnum | string | null // For buienradar this can be clear, cloudy, fog, rainy, snowy, lightning
  forecast: ForecastDay[]
}

export function useFetchWeather(): WeatherData {
  const { connection, entities } = useHassStore()
  const [weatherData, setWeatherData] = useState<WeatherData>({
    temperature: null,
    condition: null,
    forecast: [],
  })

  useEffect(() => {
    if (!connection || !entities) {
      return
    }

    async function fetchWeatherData(): Promise<void> {
      // Get weather entity (specifically buienradar)
      const weatherEntity = entities['weather.buienradar']
      if (!weatherEntity) {
        return
      }

      // Get temperature from weather entity attributes
      const temperature =
        weatherEntity.attributes.temperature !== undefined
          ? Math.round(weatherEntity.attributes.temperature)
          : null

      // Get weather condition from weather entity state
      const condition = weatherEntity.state ?? null

      // Fetch forecast data using weather.get_forecasts service
      try {
        const response = await callService(
          connection,
          'weather',
          'get_forecasts',
          {
            type: 'daily',
          },
          {
            entity_id: ['weather.buienradar'],
          },
          true,
        )

        // Extract forecast from service response
        // Response structure: { context: {...}, response: { "weather.buienradar": { forecast: [...] } } }
        const forecastData = extractForecastFromResponse(
          response,
          weatherEntity,
        )

        setWeatherData({
          temperature,
          condition,
          forecast: forecastData.slice(0, 5), // limit to 5 days forecast
        })
      } catch (error) {
        // Fallback to forecast from entity attributes if service call fails
        console.error('Error fetching weather forecast:', error)
        const forecastFromAttributes =
          (weatherEntity.attributes.forecast as ForecastDay[] | undefined) || []

        setWeatherData({
          temperature,
          condition,
          forecast: forecastFromAttributes.slice(0, 5),
        })
      }
    }

    fetchWeatherData()
  }, [connection, entities])

  return weatherData
}
