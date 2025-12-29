import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const medicalButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-medical hover:shadow-elevated hover:scale-105",
        medical: "bg-gradient-primary text-white shadow-medical hover:shadow-glow hover:scale-105",
        secondary: "bg-gradient-secondary text-secondary-foreground shadow-medical hover:shadow-elevated hover:scale-105",
        outline: "border-2 border-primary text-primary bg-background hover:bg-primary hover:text-primary-foreground shadow-medical",
        ghost: "text-primary hover:bg-primary/10 hover:text-primary",
        success: "bg-success text-success-foreground shadow-medical hover:shadow-elevated hover:scale-105",
        warning: "bg-warning text-warning-foreground shadow-medical hover:shadow-elevated hover:scale-105",
        destructive: "bg-destructive text-destructive-foreground shadow-medical hover:shadow-elevated hover:scale-105",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface MedicalButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof medicalButtonVariants> {
  asChild?: boolean
}

const MedicalButton = React.forwardRef<HTMLButtonElement, MedicalButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(medicalButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
MedicalButton.displayName = "MedicalButton"

export { MedicalButton, medicalButtonVariants }