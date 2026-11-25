import { useRef, useState } from 'react'
import type { ComponentProps, CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import { ChevronsLeftRight } from 'lucide-react'
import { cn } from '../lib/utils'

export interface ImageCompareProps extends Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange' | 'role' | 'ref'> {
  beforeSrc: string
  afterSrc: string
  beforeAlt: string
  afterAlt: string
  /** Percentage of the before image revealed on the left, from 0 to 100. */
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  beforeLabel?: string
  afterLabel?: string
  aspectRatio?: CSSProperties['aspectRatio']
  /** Both images use the same fit and alignment, even with different source ratios. */
  fit?: 'cover' | 'contain'
  objectPosition?: CSSProperties['objectPosition']
  /** Localize the slider value; aria-label / aria-labelledby name the slider. */
  getValueText?: (value: number) => string
}

function clamp(value: number) {
  return Number.isNaN(value) ? 50 : Math.min(100, Math.max(0, value))
}

export function ImageCompare({ beforeSrc, afterSrc, beforeAlt, afterAlt,
  value, defaultValue = 50, onValueChange, beforeLabel, afterLabel,
  aspectRatio = '16 / 9', fit = 'cover', objectPosition = 'center', getValueText,
  'aria-label': ariaLabel = 'Porovnání obrázků', 'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby, className, style, ...props }: ImageCompareProps) {
  const root = useRef<HTMLDivElement>(null)
  const thumb = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: number; offset: number } | null>(null)
  const [uncontrolledValue, setUncontrolledValue] = useState(() => clamp(defaultValue))
  const [dragging, setDragging] = useState(false)
  const position = clamp(value ?? uncontrolledValue)

  function change(nextValue: number) {
    const next = clamp(nextValue)
    if (next === position) return
    if (value === undefined) setUncontrolledValue(next)
    onValueChange?.(next)
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return
    const rect = root.current?.getBoundingClientRect()
    if (!rect?.width) return
    event.preventDefault()
    thumb.current?.focus({ preventScroll: true })
    event.currentTarget.setPointerCapture(event.pointerId)
    // Preserve the grip point instead of snapping the divider under the pointer.
    drag.current = { id: event.pointerId, offset: event.clientX - rect.left - rect.width * position / 100 }
    setDragging(true)
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return
    const rect = root.current?.getBoundingClientRect()
    if (rect?.width) change((event.clientX - rect.left - drag.current.offset) / rect.width * 100)
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return
    drag.current = null
    setDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.shiftKey ? 10 : 1
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? 100
      : ['ArrowRight', 'ArrowUp'].includes(event.key) ? position + step
      : ['ArrowLeft', 'ArrowDown'].includes(event.key) ? position - step : undefined
    if (next === undefined) return
    event.preventDefault()
    change(next)
  }

  return <div {...props} ref={root} data-slot="image-compare" data-dragging={dragging || undefined}
    className={cn('axo-image-compare', className)}
    style={{ aspectRatio, ...style, '--axo-compare-position': `${position}%` } as CSSProperties}>
    <div className="axo-image-compare-viewport">
      <img className="axo-image-compare-image" src={afterSrc} alt={afterAlt} draggable={false} style={{ objectFit: fit, objectPosition }} />
      <div className="axo-image-compare-before">
        <img className="axo-image-compare-image" src={beforeSrc} alt={beforeAlt} draggable={false} style={{ objectFit: fit, objectPosition }} />
      </div>
      {beforeLabel && <span className="axo-image-compare-label axo-image-compare-label-before">{beforeLabel}</span>}
      {afterLabel && <span className="axo-image-compare-label axo-image-compare-label-after">{afterLabel}</span>}
      <div className="axo-image-compare-divider" aria-hidden="true" />
    </div>
    <div className="axo-image-compare-rail" onPointerDown={start} onPointerMove={move}
      onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}>
      <div ref={thumb} className="axo-image-compare-thumb" role="slider" tabIndex={0}
        aria-label={ariaLabelledby ? undefined : ariaLabel} aria-labelledby={ariaLabelledby} aria-describedby={ariaDescribedby}
        aria-orientation="horizontal" aria-valuemin={0} aria-valuemax={100} aria-valuenow={position}
        aria-valuetext={getValueText?.(position) ?? `${Math.round(position)} %`}
        onKeyDown={keyboard}>
        <ChevronsLeftRight aria-hidden="true" focusable="false" />
      </div>
    </div>
  </div>
}
