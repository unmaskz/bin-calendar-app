import { Settings2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { BinIcon } from '@/components/bin-icon'
import { DayPicker } from '@/components/day-picker'
import { NextCollection } from '@/components/next-collection'
import { UpcomingList } from '@/components/upcoming-list'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { useBinDay } from '@/hooks/use-bin-day'
import { useCalendar } from '@/hooks/use-calendar'
import { collectionsFor, WEEKDAYS } from '@/lib/calendar'

const UPCOMING_COUNT = 8

export default function App() {
  const [weekday, setWeekday] = useBinDay()
  const { calendar, error, now } = useCalendar()
  const [settingsOpen, setSettingsOpen] = useState(false)

  const collections = useMemo(
    () => (calendar && weekday ? collectionsFor(calendar, weekday, now) : []),
    [calendar, weekday, now],
  )
  const [next, ...rest] = collections
  const dayName = WEEKDAYS.find((d) => d.value === weekday)?.long

  return (
    <main className="mx-auto max-w-md px-5 pt-[calc(env(safe-area-inset-top)+1.75rem)] pb-[calc(env(safe-area-inset-bottom)+1.75rem)]">
      {!weekday ? (
        <Welcome onPick={setWeekday} />
      ) : (
        <>
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{dayName} collections</p>
            <Button variant="ghost" size="icon" aria-label="Change bin day" onClick={() => setSettingsOpen(true)}>
              <Settings2 />
            </Button>
          </div>

          {next ? (
            <NextCollection collection={next} now={now} />
          ) : calendar ? (
            <Empty title="No dates yet" body="The calendar needs updating for the new year." />
          ) : error ? (
            <Empty title="Offline" body={error} />
          ) : (
            <p className="text-muted-foreground">Loading…</p>
          )}

          <UpcomingList collections={rest.slice(0, UPCOMING_COUNT)} now={now} />

          <Sheet open={settingsOpen} onOpenChange={setSettingsOpen}>
            <SheetContent side="bottom" className="rounded-t-3xl pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
              <SheetHeader>
                <SheetTitle>Your bin day</SheetTitle>
                <SheetDescription>Which day are your bins collected?</SheetDescription>
              </SheetHeader>
              <div className="px-4">
                <DayPicker
                  value={weekday}
                  onChange={(day) => {
                    setWeekday(day)
                    setSettingsOpen(false)
                  }}
                />
              </div>
            </SheetContent>
          </Sheet>
        </>
      )}
    </main>
  )
}

function Welcome({ onPick }: { onPick: Parameters<typeof DayPicker>[0]['onChange'] }) {
  return (
    <section className="flex min-h-[70svh] flex-col justify-center">
      <div className="mb-6 flex gap-2">
        <BinIcon className="h-11 w-9 text-bin-grey" />
        <BinIcon className="h-11 w-9 text-bin-blue" />
        <BinIcon className="h-11 w-9 text-bin-green" />
        <BinIcon className="h-11 w-9 text-bin-brown" />
      </div>
      <h1 className="text-4xl font-extrabold tracking-tight">Bin Day</h1>
      <p className="mt-2 mb-8 text-lg text-muted-foreground">Which day are your bins collected?</p>
      <DayPicker value={null} onChange={onPick} />
    </section>
  )
}

function Empty({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h1 className="text-4xl font-extrabold tracking-tight">{title}</h1>
      <p className="mt-2 text-muted-foreground">{body}</p>
    </section>
  )
}
