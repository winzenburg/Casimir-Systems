import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all duration-[220ms] ease-[cubic-bezier(0.22,1.35,0.36,1)] outline-none select-none focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--cs-focus-ring)] hover:-translate-y-0.5 active:scale-[0.96] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-[#0947CD] shadow-[0_2px_8px_rgba(37,99,235,0.28)]",
        outline:
          "border-[var(--cs-border-strong)] bg-[var(--cs-elev-1)] text-[var(--cs-ink-primary)] hover:border-primary hover:bg-[color-mix(in_srgb,var(--cs-primary)_5%,var(--cs-elev-1))]",
        secondary:
          "bg-secondary text-secondary-foreground hover:opacity-90",
        ghost:
          "hover:bg-[var(--cs-state-hover)] text-foreground",
        destructive:
          "bg-[var(--cs-danger-solid)] text-[var(--cs-danger-on-solid)] hover:opacity-90",
        link: "text-primary underline-offset-4 hover:underline hover:translate-y-0",
      },
      size: {
        default: "min-h-[44px] gap-2 px-5 py-2.5",
        xs: "h-7 gap-1 px-3 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-9 gap-1.5 px-4 text-[0.8125rem] [&_svg:not([class*='size-'])]:size-3.5",
        lg: "min-h-[48px] gap-2 px-7 py-3 text-[15px]",
        icon: "size-11",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
