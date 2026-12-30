import { BinIcon } from '@/components/bin-icon'
import { Card, CardContent } from '@/components/ui/card'
import { BINS, daysBetween, relativeDay, type Collection } from '@/lib/calendar'
import { cn } from '@/lib/utils'

const longDate = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

function tip(days: number, now: Date, count: number): string | null {
  const them = count === 1 ? 'it' : 'them'
  if (days === 1) return `Put ${them} out tonight.`
  if (days === 0 && now.getHours() < 7) return `Last chance — get ${them} out now.`
  return null
}

export function NextCollection({ collection, now }: { collection: Collection; now: Date }) {
  const days = daysBetween(now, collection.date)
  const hint = tip(days, now, collection.bins.length)

  return (
    <section>
      <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">Next collection</p>
      <h1 className="mt-1 text-5xl font-extrabold tracking-tight">{relativeDay(days)}</h1>
      <p className="mt-1 text-lg text-muted-foreground">{longDate.format(collection.date)}</p>

      <div className={cn('mt-6 grid gap-3', collection.bins.length > 1 ? 'grid-cols-2' : 'grid-cols-1')}>
        {collection.bins.map((bin) => (
          <Card key={bin} className="overflow-hidden pt-0">
            <div className={cn('h-1.5', BINS[bin].className)} />
            <CardContent className="flex flex-col items-center pt-4 text-center">
              <BinIcon className={cn('mb-3 h-22 w-18', BINS[bin].text)} />
              <p className="text-xl font-bold">{BINS[bin].label}</p>
              <p className="text-sm text-muted-foreground">{BINS[bin].what}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {hint && (
        <p className="mt-4 rounded-2xl bg-bin-green/15 px-4 py-3 text-[15px] font-medium">{hint}</p>
      )}
    </section>
  )
}
