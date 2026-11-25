import { MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

export function WhatsAppButton({
  variant = 'solid',
  label = 'Chat on WhatsApp',
  className,
}: {
  variant?: 'solid' | 'outline' | 'onDark'
  label?: string
  className?: string
}) {
  return (
    <Button
      nativeButton={false}
      render={
        <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" />
      }
      variant={variant === 'outline' ? 'outline' : 'default'}
      className={cn(
        'h-11 rounded-full px-5 font-semibold',
        variant === 'outline' && 'border-primary/40 text-primary hover:bg-secondary',
        variant === 'onDark' &&
          'bg-primary-foreground text-primary hover:bg-primary-foreground/90',
        className,
      )}
    >
      <MessageCircle aria-hidden="true" />
      {label}
    </Button>
  )
}
