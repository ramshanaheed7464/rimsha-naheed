import { type ReactNode, type ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'outline' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  as?: 'button' | 'a';
  href?: string;
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[#6366f1] hover:bg-[#4f46e5] text-white border border-[#6366f1] hover:border-[#4f46e5]',
  outline:
    'bg-transparent border border-[#3f3f46] text-[#d4d4d8] hover:border-[#6366f1] hover:text-white',
  ghost:
    'bg-transparent border border-transparent text-[#a1a1aa] hover:text-[#fafafa] hover:bg-[#27272a]',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3 text-base gap-2',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  as = 'button',
  href,
  className = '',
  ...rest
}: ButtonProps) {
  const base = `inline-flex items-center justify-center rounded-lg font-medium cursor-pointer transition-all duration-150 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (as === 'a' && href) {
    return <a href={href} className={base}>{children}</a>;
  }

  return <button className={base} {...rest}>{children}</button>;
}
