import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  // Base styles: Applied 12px border radius token (rounded-brand) and font-inter
  'inline-flex items-center justify-center gap-4 whitespace-nowrap rounded-brand text-sm font-medium font-inter transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        // Solid brand color mappings with interaction overrides
        default:
          'bg-brand-primary text-white hover:bg-brand-medium active:scale-[0.98] active:brightness-95',
        destructive: 
          'bg-red-500 text-white hover:bg-red-600 active:scale-[0.98]',
        outline:
          'border border-brand-primary bg-transparent text-brand-primary hover:bg-brand-primary hover:text-white active:scale-[0.98]',
        secondary: 
          'bg-brand-sky text-brand-navy hover:bg-brand-primary/20 active:scale-[0.98]',
      },
      size: {
        // Matches Figma layout specs: v padding 8px and h padding 12px (with dynamic override fallback)
        default: 'py-brand-v px-[var(--Padding,var(--spacing-brand-h))]',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-11 rounded-lg px-8',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };