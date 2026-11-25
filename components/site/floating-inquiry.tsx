'use client'

import { useCallback, useState } from 'react'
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

export function FloatingInquiry() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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
        <InquiryComplaintForm idPrefix="popup" onSent={close} />
      </DialogContent>
    </Dialog>
  )
}
