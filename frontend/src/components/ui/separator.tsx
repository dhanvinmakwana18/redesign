import * as React from 'react';
import { cn } from '@/lib/utils';

interface SeparatorProps
  extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
  decorative?: boolean;
  className?: string;
}

function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  ...props
}: SeparatorProps) {
  return (
    <hr
      className={cn(
        'shrink-0 border-border',
        orientation === 'horizontal'
          ? 'h-[1px] w-full'
          : 'w-[1px] h-full',
        className
      )}
      aria-orientation={orientation}
      aria-hidden={decorative ? true : undefined}
      {...props}
    />
  );
}

export { Separator };