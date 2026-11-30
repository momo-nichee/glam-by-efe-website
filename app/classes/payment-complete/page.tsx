import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { verifyAndProcessEnrolment, type EnrolmentRecord } from '@/lib/class-enrolment'

export const metadata: Metadata = {
  title: 'Class payment status',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

export default async function ClassPaymentCompletePage({
  searchParams,
}: {
  searchParams: Promise<{ reference?: string }>
}) {
  const { reference } = await searchParams
  let record: EnrolmentRecord | null = null
  if (reference) {
    try { record = await verifyAndProcessEnrolment(reference) } catch (error) {
      console.error('[glam-by-efe] payment verification failed', error)
    }
  }

  const paid = record?.status === 'paid_pending_review'
  const whatsappMessage = `Hello Efe, my name is ${record?.name ?? ''}. I have a question about class enrolment reference ${reference ?? ''}.`
  const whatsappHref = `https://wa.me/2349030734625?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center px-4 py-16 text-center sm:px-6 md:py-24">
      <h1 className="text-3xl font-bold text-balance text-primary sm:text-4xl">
        {paid ? 'Payment received' : 'Payment not completed'}
      </h1>
      {paid ? (
        <>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Payment received. Your registration is pending Efe&apos;s review. You will get an email once it is confirmed.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">Payment reference: <strong className="break-all text-foreground">{record?.reference}</strong></p>
          <Button nativeButton={false} render={<a href={whatsappHref} target="_blank" rel="noopener noreferrer" />} className="mt-8 h-12 rounded-full px-6 font-semibold">
            Questions? Message Efe on WhatsApp
          </Button>
        </>
      ) : (
        <>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Your payment was not completed or could not be verified. Nothing has been marked as paid.
          </p>
          {reference && <p className="mt-4 text-sm text-muted-foreground">Payment reference: <strong className="break-all text-foreground">{reference}</strong></p>}
          <Button nativeButton={false} render={<Link href="/classes#class-levels" />} className="mt-8 h-12 rounded-full px-8 font-semibold">Try again</Button>
        </>
      )}
    </section>
  )
}
