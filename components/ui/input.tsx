import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "min-h-[44px] w-full min-w-0 rounded-full border-[1.5px] border-[var(--cs-border-input)] bg-[var(--cs-elev-1)] px-4 py-2 text-sm text-[var(--cs-ink-primary)] transition-colors outline-none placeholder:text-[var(--cs-ink-secondary)] hover:border-[var(--cs-primary)] focus-visible:border-[var(--cs-primary)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--cs-focus-ring)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
