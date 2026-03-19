import { forwardRef } from 'react';
import { cn } from './Button';

export const Card = forwardRef(({ className, children, ...props }, ref) => (
  <div 
    ref={ref} 
    className={cn("bg-white rounded-[24px] border border-muv-brown/5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] p-5", className)} 
    {...props}
  >
    {children}
  </div>
));
Card.displayName = 'Card';
