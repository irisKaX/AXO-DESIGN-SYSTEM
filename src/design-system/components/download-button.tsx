import { useRef } from 'react'
import type { ComponentProps, MouseEvent } from 'react'
import { MoveDown } from 'lucide-react'
import { cn } from 'cn'
import { Button } from './button'

export type DownloadStatus = 'idle' | 'downloading' | 'done' | 'error'

export interface DownloadButtonMessages {
  downloading: string
  done: string
  error: string
  retry: string
}

export interface DownloadButtonProps extends Omit<ComponentProps<typeof Button>,
  'asChild' | 'children' | 'variant' | 'size' | 'type' | 'onClick' |
  'aria-label' | 'aria-labelledby' | 'aria-busy' | 'aria-disabled'> {
  /** The host sets downloading on activation and reports the real outcome. */
  status: DownloadStatus
  onDownload: () => void
  size?: 'default' | 'lg'
  label?: string
  messages?: Partial<DownloadButtonMessages>
  /** Layout customization belongs to the stable outer frame. */
  frameClassName?: string
}

const defaultMessages: DownloadButtonMessages = {
  downloading: 'Stahování probíhá',
  done: 'Staženo',
  error: 'Stahování se nezdařilo. Zkuste to znovu.',
  retry: 'Znovu',
}

export function DownloadButton({ status, onDownload, size = 'default', label = 'Download', messages,
  disabled = false, className, frameClassName, ...props }: DownloadButtonProps) {
  const activated = useRef(false)
  const text = {
    downloading: messages?.downloading ?? defaultMessages.downloading,
    done: messages?.done ?? defaultMessages.done,
    error: messages?.error ?? defaultMessages.error,
    retry: messages?.retry ?? defaultMessages.retry,
  }
  const compact = status === 'downloading' || status === 'done'
  const unavailable = disabled || compact
  const accessibleName = status === 'downloading' ? text.downloading
    : status === 'done' ? text.done : status === 'error' ? text.retry : label
  const announcement = status === 'idle' ? '' : text[status]

  function activate(event: MouseEvent<HTMLButtonElement>) {
    if (unavailable || activated.current) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    activated.current = true
    try { onDownload() }
    finally {
      // Guard one activation turn, including React-batched immediate errors.
      // Committed downloading/done states provide the ongoing operation lock.
      queueMicrotask(() => { activated.current = false })
    }
  }

  return <span className={cn('axo-download-frame', frameClassName)} data-size={size} data-status={status} data-disabled={disabled || undefined}>
    <Button
      {...props}
      type="button"
      variant="ghost"
      disabled={disabled}
      aria-label={accessibleName}
      aria-busy={status === 'downloading'}
      aria-disabled={unavailable || undefined}
      data-download-status={status}
      onClick={activate}
      className={cn('axo-download-button absolute start-0 top-0 h-full p-0 border-0 bg-transparent text-(color:--axo-download-foreground) hover:bg-transparent hover:text-(color:--axo-download-foreground) transition-[width] duration-(--axo-effect-download-morph-duration) ease-(--axo-effect-easing) active:not-aria-[haspopup]:translate-y-0 cursor-pointer aria-disabled:cursor-default', className)}
    >
      <span className="axo-download-surface" aria-hidden="true">
        <span className="axo-download-disc">
          <span className="axo-download-fill" />
          <MoveDown className="axo-download-arrow size-full" />
          <span className="axo-download-square" />
        </span>
        <span className="axo-download-label">{status === 'error' ? text.retry : label}</span>
      </span>
      <span className="axo-download-orbit" aria-hidden="true"><span className="axo-download-dot" /></span>
    </Button>
    <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</span>
  </span>
}
