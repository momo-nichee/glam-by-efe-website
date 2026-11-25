import { Camera } from 'lucide-react'
import { cn } from '@/lib/utils'

export function PhotoPlaceholder({
  label,
  ratio = 'aspect-[4/5]',
  className,
}: {
  label: string
  ratio?: string
  className?: string
}) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={cn(
        'relative flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border-2 border-dashed border-primary/30 bg-gradient-to-br from-secondary via-muted to-secondary p-4 text-center',
        ratio,
        className,
      )}
    >
      <span className="flex size-11 items-center justify-center rounded-full bg-card text-primary shadow-sm">
        <Camera aria-hidden="true" className="size-5" />
      </span>
      <span className="text-[0.7rem] font-bold tracking-[0.18em] text-primary uppercase">
        Photo placeholder
      </span>
      <span className="max-w-[16rem] text-sm text-muted-foreground">{label}</span>
    </div>
  )
}
