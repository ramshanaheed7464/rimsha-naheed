interface BadgeProps {
  label: string;
  className?: string;
}

export function Badge({ label, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#27272a] text-[#a1a1aa] border border-[#3f3f46] ${className}`}
    >
      {label}
    </span>
  );
}
