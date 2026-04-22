import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`bg-[#18181b] border border-[#27272a] rounded-xl p-5 ${
        hover
          ? 'hover:border-[#3f3f46] transition-colors duration-200 cursor-pointer'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
