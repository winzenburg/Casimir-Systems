import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-[120px] w-full rounded-[20px] border-[1.5px] border-[var(--cs-border-input)] bg-[var(--cs-elev-1)] px-4 py-3 text-sm text-[var(--cs-ink-primary)] transition-colors outline-none placeholder:text-[var(--cs-ink-secondary)] hover:border-[var(--cs-primary)] focus-visible:border-[var(--cs-primary)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--cs-focus-ring)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
