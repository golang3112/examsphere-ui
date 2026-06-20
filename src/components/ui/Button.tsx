import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'danger';
  size?: 'sm' | 'md';
  children: React.ReactNode;
}

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props // captures onClick, disabled, type, etc.
}: ButtonProps) => {
  
  // Base classes applied to EVERY button
  const baseClasses = "inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1";
  
  // Size variations
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-[13px]"
  };
  
  // Color variations
  const variants = {
    primary: "bg-[#6c63ff] hover:bg-[#5b52e0] text-white focus:ring-[#6c63ff]",
    outline: "bg-white text-slate-800 border border-gray-200 hover:bg-slate-50 focus:ring-gray-200",
    danger: "bg-[#ef4444] hover:bg-red-600 text-white focus:ring-[#ef4444]"
  };

  return (
    <button 
      className={`${baseClasses} ${sizes[size]} ${variants[variant]} disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};