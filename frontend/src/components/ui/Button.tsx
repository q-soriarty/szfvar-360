import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const base = 'min-h-[44px] px-4 py-2 rounded-lg font-body text-sm transition-colors duration-200 cursor-pointer';

  const variants = {
    primary: 'bg-accent text-bg hover:bg-accent/90',
    secondary: 'bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20',
    ghost: 'text-text-muted hover:text-text hover:bg-card',
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
