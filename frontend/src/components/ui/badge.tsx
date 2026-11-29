import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-border text-text bg-ivory',
        secondary: 'border-border text-textMuted bg-ivory-deep',
        destructive: 'border-red-600 text-red-600 bg-red-50',
        outline: 'text-text border-border',
        success: 'border-green-600 text-green-600 bg-green-50',
        warning: 'border-amber-600 text-amber-600 bg-amber-50',
        forest: 'border-forest-deep text-forest-deep bg-ivory',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };