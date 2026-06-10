import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const GlassCard = ({ children, className, glow = false, ...props }) => {
  return (
    <div className={cn(
      "glass rounded-[32px] p-8 relative overflow-hidden group transition-all duration-500",
      glow && "hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]",
      className
    )} {...props}>
      {children}
    </div>
  );
};
