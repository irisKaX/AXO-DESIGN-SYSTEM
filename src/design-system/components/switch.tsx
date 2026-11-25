"use client"

import * as React from "react"
import { cn } from "cn"
import { Switch as SwitchPrimitive } from "radix-ui"

const switchSizes = {
  default: "[--axo-switch-height:1.875rem]",
  sm: "[--axo-switch-height:var(--axo-space-6)]",
}

const switchTrackVariants = {
  default: "bg-input duration-(--axo-duration-slow) data-checked:bg-primary enabled:data-checked:hover:bg-(color:--axo-color-primary-hover) enabled:data-checked:active:bg-(color:--axo-color-primary-pressed)",
  "day-night": "axo-switch-day-night bg-(color:--axo-effect-day-night-moon-background) duration-(--axo-effect-day-night-duration) data-checked:bg-(color:--axo-effect-day-night-sun-background)",
}

const switchThumbVariants = {
  default: "bg-primary-foreground shadow-(--axo-effect-shadow-raised) duration-(--axo-duration-slow)",
  "day-night": "axo-switch-day-night-thumb relative bg-transparent duration-(--axo-effect-day-night-duration)",
}

function Switch({
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
  variant?: "default" | "day-night"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      data-variant={variant}
      className={cn(
        "peer group/switch relative inline-flex h-(--axo-switch-height) w-[calc(var(--axo-switch-height)_*_2)] [--axo-switch-thumb-size:calc(var(--axo-switch-height)_-_2_*_var(--axo-space-1))] shrink-0 items-center rounded-(--axo-radius-full) border-(length:--axo-space-1) border-transparent shadow-[inset_var(--axo-effect-shadow-raised)] transition-[background-color,box-shadow] ease-(--axo-effect-easing) outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 enabled:hover:shadow-[inset_var(--axo-effect-shadow-overlay)] enabled:active:[&_[data-slot=switch-thumb]]:scale-95 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        switchSizes[size],
        switchTrackVariants[variant],
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        aria-hidden={variant === "day-night" ? true : undefined}
        className={cn(
          "pointer-events-none block size-(--axo-switch-thumb-size) shrink-0 rounded-(--axo-radius-full) ring-0 transition-transform ease-(--axo-effect-easing) data-checked:translate-x-(--axo-switch-height) data-unchecked:translate-x-0",
          switchThumbVariants[variant]
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
