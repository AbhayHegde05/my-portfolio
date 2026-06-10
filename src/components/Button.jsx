import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  asChild,
  ...props 
}) => {
  const variants = {
    primary: "bg-mint text-black hover:shadow-[0_0_30px_rgba(0,255,191,0.5)]",
    secondary: "bg-slate text-white hover:shadow-[0_0_30px_rgba(106,90,205,0.5)]",
    outline: "border border-white/10 text-white hover:bg-white/5",
    ghost: "bg-transparent text-white hover:bg-white/5"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
    xl: "px-10 py-5 text-sm tracking-widest"
  };

  return (
    <button 
      className={cn(
        "rounded-full font-black uppercase transition-all duration-500 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
