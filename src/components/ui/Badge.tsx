import React from 'react';

// Define the allowed color variants
type BadgeVariant = 'purple' | 'green' | 'amber' | 'red' | 'blue' | 'gray';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

// Map each variant to its specific Tailwind background and text colors
const variants: Record<BadgeVariant, string> = {
  purple: 'bg-[#ede9ff] text-[#6c63ff]',
  green: 'bg-[#d1fae5] text-[#059669]',
  amber: 'bg-[#fef3c7] text-[#d97706]',
  red: 'bg-[#fee2e2] text-[#dc2626]',
  blue: 'bg-[#dbeafe] text-[#2563eb]',
  gray: 'bg-[#f3f4f6] text-[#6b7280]',
};

export const Badge = ({ children, variant = 'gray', className = '' }: BadgeProps) => {
  return (
    <span 
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};