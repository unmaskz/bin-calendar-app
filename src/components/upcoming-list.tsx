import { Card } from '@/components/ui/card'
import { BINS, daysBetween, relativeDay, type Collection } from '@/lib/calendar'
import { cn } from '@/lib/utils'

const shortDate = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

export function UpcomingList({ collections, now }: { collections: Collection[]; now: Date }) {
  if (collections.length === 0) return null

  return (
    <section className="mt-9">
      <h2 className="mb-2.5 text-xs font-semibold tracking-widest text-muted-foreground uppercase">Coming up</h2>
      <Card className="gap-0 py-0">
        <ol className="divide-y">
          {collections.map((c) => (
            <li key={c.date.getTime()} className="flex items-center justify-between gap-3 px-4 py-3.5">
              <div>
                <p className="font-semibold">{shortDate.format(c.date)}</p>
                <p className="text-sm text-muted-foreground">{relativeDay(daysBetween(now, c.date))}</p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                {c.bins.map((bin) => (
                  <span
                    key={bin}
                    className="inline-flex items-center gap-1.5 rounded-full bg-muted py-1 pr-2.5 pl-2 text-[13px] font-semibold"
                  >
                    <span className={cn('size-2.5 rounded-full', BINS[bin].className)} />
                    {bin}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Card>
    </section>
  )
}
