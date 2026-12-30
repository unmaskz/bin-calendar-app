import { useState } from 'react'
import type { Weekday } from '@/lib/calendar'

const KEY = 'bin-day'

function read(): Weekday | null {
  try {
    const value = Number(localStorage.getItem(KEY))
    return value >= 1 && value <= 5 ? (value as Weekday) : null
  } catch {
    return null
  }
}

/** The user's collection weekday, remembered on this device. */
export function useBinDay() {
  const [weekday, setWeekday] = useState<Weekday | null>(read)

  function save(value: Weekday) {
    setWeekday(value)
    try {
      localStorage.setItem(KEY, String(value))
    } catch {
      // Private mode etc. — still works for this session.
    }
  }

  return [weekday, save] as const
}
