import * as React from 'react';
import { cn } from '@/lib/utils';

interface AvatarProps
  extends React.HTMLAttributes<HTMLImageElement> {
  src: string;
  alt?: string;
  className?: string;
}

function Avatar({ src, alt, className, ...props }: AvatarProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={cn('rounded-full', className)}
      {...props}
    />
  );
}

export { Avatar };
