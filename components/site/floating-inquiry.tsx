'use client'

import { useCallback, useEffect, useState } from 'react'
import { MessageSquareText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { InquiryComplaintForm } from '@/components/forms/inquiry-complaint-form'
import { URGENT_DATE_REQUEST_EVENT } from '@/lib/urgent-date-request'

export function FloatingInquiry() {
  const [open, setOpen] = useState(false)
  const [urgentDate, setUrgentDate] = useState('')
  const [urgent, setUrgent] = useState(false)
  const close = useCallback(() => {
    setOpen(false)
    setUrgent(false)
    setUrgentDate('')
  }, [])
  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ eventDate: string }>).detail
      setUrgentDate(detail.eventDate)
      setUrgent(true)
      setOpen(true)
    }
    window.addEventListener(URGENT_DATE_REQUEST_EVENT, handler)
    return () => window.removeEventListener(URGENT_DATE_REQUEST_EVENT, handler)
  }, [])

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => nextOpen ? setOpen(true) : close()}>
      <DialogTrigger
        render={
          <Button className="fixed right-4 bottom-4 z-40 h-12 rounded-full px-5 font-semibold shadow-lg shadow-primary/30 sm:right-6 sm:bottom-6" />
        }
      >
        <MessageSquareText aria-hidden="true" />
        Inquiry / Complaint
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto bg-background sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-primary">
            Inquiry / Complaint
          </DialogTitle>
          <DialogDescription>
            Send Efe a question or let her know about a problem. She will reply on
            WhatsApp.
          </DialogDescription>
        </DialogHeader>
        <InquiryComplaintForm idPrefix="popup" onSent={close} initialKind={urgent ? 'urgent_date_request' : 'inquiry'} initialEventDate={urgentDate} />
      </DialogContent>
    </Dialog>
  )
}
