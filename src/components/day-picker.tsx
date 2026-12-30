import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { WEEKDAYS, type Weekday } from '@/lib/calendar'

export function DayPicker({ value, onChange }: { value: Weekday | null; onChange: (day: Weekday) => void }) {
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      size="lg"
      value={value ? String(value) : ''}
      onValueChange={(v) => v && onChange(Number(v) as Weekday)}
      className="w-full"
    >
      {WEEKDAYS.map((day) => (
        <ToggleGroupItem key={day.value} value={String(day.value)} aria-label={day.long} className="flex-1">
          {day.short}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
