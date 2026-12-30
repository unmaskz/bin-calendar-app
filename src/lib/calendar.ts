export const DATA_URL = 'https://unmaskz.github.io/bin-calendar-api/calendar.json'

export type BinColour = 'Grey' | 'Blue' | 'Green' | 'Brown'

export type CalendarEntry = { day: string; bins: BinColour[] }

export type Collection = { date: Date; bins: BinColour[] }

/** 1 = Monday … 5 = Friday, matching Date#getDay(). */
export type Weekday = 1 | 2 | 3 | 4 | 5

export const WEEKDAYS: { value: Weekday; short: string; long: string }[] = [
  { value: 1, short: 'Mon', long: 'Monday' },
  { value: 2, short: 'Tue', long: 'Tuesday' },
  { value: 3, short: 'Wed', long: 'Wednesday' },
  { value: 4, short: 'Thu', long: 'Thursday' },
  { value: 5, short: 'Fri', long: 'Friday' },
]

export const BINS: Record<BinColour, { label: string; what: string; className: string; text: string }> = {
  Grey: { label: 'Grey', what: 'General waste', className: 'bg-bin-grey', text: 'text-bin-grey' },
  Blue: { label: 'Blue', what: 'Paper & cardboard', className: 'bg-bin-blue', text: 'text-bin-blue' },
  Green: { label: 'Green', what: 'Plastic, glass & cans', className: 'bg-bin-green', text: 'text-bin-green' },
  Brown: { label: 'Brown', what: 'Food & garden', className: 'bg-bin-brown', text: 'text-bin-brown' },
}

const DAY_MS = 86_400_000

function parseDay(day: string): Date {
  const [d, m, y] = day.split('/').map(Number)
  return new Date(y, m - 1, d)
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/** Monday of the week containing `date`. */
function weekStart(date: Date): Date {
  const start = startOfDay(date)
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7))
  return start
}

export function daysBetween(from: Date, to: Date): number {
  return Math.round((startOfDay(to).getTime() - startOfDay(from).getTime()) / DAY_MS)
}

/**
 * The council rotation runs week by week: every street gets the same bins in a
 * given week, just on its own weekday. The calendar is published for Monday
 * collections, so shift each week to the chosen weekday.
 */
export function collectionsFor(calendar: CalendarEntry[], weekday: Weekday, today = new Date()): Collection[] {
  const from = startOfDay(today)
  const byWeek = new Map<number, BinColour[]>()

  for (const entry of calendar) {
    const week = weekStart(parseDay(entry.day)).getTime()
    // Holiday weeks can list a moved day as well as the Monday; keep the first.
    if (!byWeek.has(week)) byWeek.set(week, entry.bins)
  }

  return [...byWeek.entries()]
    .map(([week, bins]) => {
      const date = new Date(week)
      date.setDate(date.getDate() + (weekday - 1))
      return { date, bins }
    })
    .filter((c) => c.date >= from)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
}

export async function fetchCalendar(): Promise<CalendarEntry[]> {
  const response = await fetch(DATA_URL, { cache: 'no-cache' })
  if (!response.ok) throw new Error(`Couldn't load the calendar (HTTP ${response.status})`)
  const data: { calendar: CalendarEntry[] } = await response.json()
  return data.calendar
}

export function relativeDay(days: number): string {
  if (days === 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  return `In ${days} days`
}
