import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-forest-deep text-white hover:bg-earth hover:shadow-md',
        destructive: 'bg-red-600 text-white hover:bg-red-700',
        outline: 'border-2 border-border text-text hover:bg-forest-deep hover:text-white',
        secondary: 'bg-forest-deep text-white hover:bg-earth',
        ghost: 'hover:bg-forest-light hover:text-forest-deep',
        link: 'text-forest-deep underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  href?: string;
}

const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ className, variant, size, asChild = false, href, ...props }, ref) => {
    const Comp = asChild ? 'a' : 'button';
    return (
      <Comp
        ref={ref}
        href={asChild ? href : undefined}
        className={cn(buttonVariants({ variant, size, className }))}
        {...(asChild ? {} : { type: 'button' })}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { buttonVariants, Button };
