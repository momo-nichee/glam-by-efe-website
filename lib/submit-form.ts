'use client'

import { useCallback, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { FormType } from '@/lib/validation'

export type SubmitPayload = { formType: FormType } & Record<string, string>

type SubmitFormHandlers = {
  setLoading: (loading: boolean) => void
  setError: (message: string | null) => void
  onSuccess: (formType: FormType) => void
}

const GENERIC_ERROR =
  'Something went wrong and your message was not sent. Please try again, or message Efe on WhatsApp.'

/**
 * Single entry point for every form on the site: posts JSON to /api/submit,
 * drives the loading/error state and hands off to /thank-you on success.
 */
export async function submitForm(
  payload: SubmitPayload,
  { setLoading, setError, onSuccess }: SubmitFormHandlers,
): Promise<void> {
  setLoading(true)
  setError(null)
  try {
    const response = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const result = (await response.json().catch(() => null)) as {
      ok?: boolean
      error?: string
    } | null

    if (!response.ok || !result?.ok) {
      setError(result?.error ?? GENERIC_ERROR)
      setLoading(false)
      return
    }
    onSuccess(payload.formType)
  } catch {
    setError(GENERIC_ERROR)
    setLoading(false)
  }
}

export function useSubmitForm(afterSuccess?: () => void) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const send = useCallback(
    (payload: SubmitPayload) =>
      submitForm(payload, {
        setLoading,
        setError,
        onSuccess: (formType) => {
          afterSuccess?.()
          router.push(`/thank-you?type=${formType}`)
          // keep loading true so the button stays disabled until navigation completes
        },
      }),
    [router, afterSuccess],
  )

  return { send, loading, error, setError }
}
