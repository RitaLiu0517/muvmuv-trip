import { forwardRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const Button = forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  children, 
  ...props 
}, ref) => {
  const baseStyles = "inline-flex items-center justify-center rounded-2xl font-bold transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-muv-orange text-white hover:bg-[#E67A00] shadow-md hover:shadow-lg shadow-muv-orange/30",
    secondary: "bg-muv-pink text-white hover:bg-[#F2788D] shadow-sm hover:shadow-md shadow-muv-pink/30",
    outline: "border-2 border-muv-orange text-muv-orange hover:bg-muv-orange/5",
    ghost: "text-muv-brown hover:bg-muv-brown/5",
  };
  
  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-6 text-base",
    lg: "h-14 px-8 text-lg rounded-[20px]",
    icon: "h-11 w-11",
  };

  return (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
});
Button.displayName = 'Button';
