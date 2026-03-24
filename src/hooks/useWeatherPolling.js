/**
 * 날씨 폴링 훅
 * TODO: 기상청 API 또는 OpenWeatherMap으로 교체
 *       setInterval(fetchWeather, POLLING.WEATHER_INTERVAL_MS)
 */
export function useWeatherPolling() {
  return { condition: null, temperature: null, updatedAt: null }
}
