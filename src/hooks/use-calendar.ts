import { useCallback, useEffect, useState } from 'react'
import { fetchCalendar, type CalendarEntry } from '@/lib/calendar'

export function useCalendar() {
  const [calendar, setCalendar] = useState<CalendarEntry[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  // Bumped on refresh so "Tomorrow"/"Today" stay right when the app is reopened.
  const [now, setNow] = useState(() => new Date())

  const load = useCallback(async () => {
    setNow(new Date())
    try {
      setCalendar(await fetchCalendar())
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    }
  }, [])

  useEffect(() => {
    load()
    // iOS keeps home-screen apps suspended rather than reloading them.
    const onVisible = () => document.visibilityState === 'visible' && load()
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [load])

  return { calendar, error, now }
}
