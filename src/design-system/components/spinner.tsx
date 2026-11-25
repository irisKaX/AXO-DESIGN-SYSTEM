import { cn } from "cn"
import { Loader2Icon } from "lucide-react"

type SpinnerProps = React.ComponentProps<"svg"> & {
  variant?: "default" | "three-body"
  size?: "default" | "sm" | "lg"
}

const spinnerSizes = { default: "size-4", sm: "size-3", lg: "size-8" }
const threeBodySizes = { default: "size-9", sm: "size-6", lg: "size-12" }

function Spinner({ className, variant = "default", size = "default", children, ...props }: SpinnerProps) {
  if (variant === "three-body") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 36 36"
        data-slot="spinner"
        data-variant={variant}
        data-size={size}
        role="status"
        aria-label="Načítání"
        focusable="false"
        className={cn("shrink-0 fill-current text-primary", threeBodySizes[size], className)}
        {...props}
      >
        {children}
        <g className="axo-spinner-orbit" aria-hidden="true">
          {[0, 120, 240].map(angle => (
            <g key={angle} transform={`rotate(${angle} 18 18)`}>
              <circle className="axo-spinner-dot" cx="18" cy="8" r="4" />
            </g>
          ))}
        </g>
      </svg>
    )
  }

  return (
    <Loader2Icon data-slot="spinner" role="status" aria-label="Loading" className={cn(spinnerSizes[size], "animate-spin", className)} {...props}>{children}</Loader2Icon>
  )
}

export { Spinner }
export type { SpinnerProps }
