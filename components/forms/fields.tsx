'use client'

import { useEffect, useState, type ReactNode, type SelectHTMLAttributes } from 'react'
import { AlertCircle, ChevronDown, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { todayInLagos } from '@/lib/validation'

export function Field({
  id,
  label,
  optional,
  hint,
  children,
}: {
  id: string
  label: string
  optional?: boolean
  hint?: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {optional && (
          <span className="font-normal text-muted-foreground"> (optional)</span>
        )}
      </Label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  )
}

export const inputClass =
  'h-11 rounded-lg border-input bg-card px-3 text-base md:text-sm'

export function HoneypotField() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-[-10000px] top-auto h-px w-px overflow-hidden"
    >
      <input name="company" type="text" autoComplete="off" tabIndex={-1} />
    </div>
  )
}

export function NativeSelect({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        {...props}
        className={cn(
          'h-11 w-full appearance-none rounded-lg border border-input bg-card px-3 pr-10 text-base text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:opacity-50 md:text-sm',
          className,
        )}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  )
}

export function FormError({ message }: { message: string | null }) {
  if (!message) return null
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
    >
      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <p>{message}</p>
    </div>
  )
}

export function SubmitButton({
  loading,
  children,
  loadingText = 'Sending…',
}: {
  loading: boolean
  children: ReactNode
  loadingText?: string
}) {
  return (
    <Button
      type="submit"
      disabled={loading}
      className="h-12 w-full rounded-full text-base font-semibold"
    >
      {loading ? (
        <>
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          {loadingText}
        </>
      ) : (
        children
      )}
    </Button>
  )
}

/** Today's date in Benin City, resolved after mount to avoid hydration drift. */
export function useToday(): string | undefined {
  const [today, setToday] = useState<string>()
  useEffect(() => setToday(todayInLagos()), [])
  return today
}

export function InfoNote({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="rounded-lg border border-primary/25 bg-secondary px-3.5 py-3 text-sm leading-relaxed text-secondary-foreground"
    >
      {children}
    </div>
  )
}
