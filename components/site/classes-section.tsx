'use client'

import { useRef, useState } from 'react'
import { Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ClassRequestForm } from '@/components/forms/class-request-form'
import { ClassEnrolmentForm } from '@/components/forms/class-enrolment-form'
import { CLASS_LEVELS } from '@/lib/site'
import { cn } from '@/lib/utils'

export function ClassesSection() {
  const [level, setLevel] = useState('')
  const [enrolmentLevel, setEnrolmentLevel] = useState('')
  const formRef = useRef<HTMLDivElement>(null)
  const enrolmentRef = useRef<HTMLDivElement>(null)

  function choose(next: string) {
    setLevel(next)
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function enrol(next: string) {
    setEnrolmentLevel(next === 'Mastery' ? 'Masterclass' : next)
    window.setTimeout(() => enrolmentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
  }

  return (
    <>
      <ul id="class-levels" className="grid gap-5 md:grid-cols-3">
        {CLASS_LEVELS.map((item) => (
          <li
            key={item.level}
            className={cn(
              'flex flex-col gap-4 rounded-2xl border bg-card p-6 shadow-sm transition-colors',
              level === item.level ? 'border-primary ring-2 ring-primary/30' : 'border-border',
            )}
          >
            <h3 className="text-xl font-bold text-primary">{item.level}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.blurb}</p>
            <p className="text-3xl font-bold text-foreground">{item.price}</p>
            <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Clock aria-hidden="true" className="size-4" />
              {item.duration}
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => enrol(item.level)}
              className="h-11 w-full rounded-full font-semibold"
            >
              Enrol and pay
              <span className="sr-only"> : {item.level}</span>
            </Button>
            <Button
              type="button"
              onClick={() => choose(item.level)}
              className="mt-auto h-11 w-full rounded-full font-semibold"
            >
              Request this class
              <span className="sr-only"> : {item.level}</span>
            </Button>
          </li>
        ))}
      </ul>

      {enrolmentLevel && <div
        ref={enrolmentRef}
        id="class-enrolment"
        className="mx-auto mt-12 max-w-xl scroll-mt-24 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8"
      >
        <h2 className="text-2xl font-bold">Enrol and pay</h2>
        <p className="mt-2 mb-6 text-muted-foreground">Complete the form to pay for {enrolmentLevel}.</p>
        <ClassEnrolmentForm level={enrolmentLevel} />
      </div>}

      <div
        ref={formRef}
        id="class-request"
        className="mx-auto mt-12 max-w-xl scroll-mt-24 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8"
      >
        <h2 className="text-2xl font-bold">Request a class</h2>
        <p className="mt-2 mb-6 text-muted-foreground">
          Send your details and Efe will contact you personally on WhatsApp.
        </p>
        <ClassRequestForm level={level} onLevelChange={setLevel} />
      </div>
    </>
  )
}
