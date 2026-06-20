import React from "react";

interface CardProps{
    children :React.ReactNode;
    className?:string;
}

export const Card =({ children, className = '' }: CardProps) => {
  return (
    <div 
      className={`bg-white rounded-xl border border-gray-200 p-5 shadow-[0_2px_12px_rgba(108,99,255,0.08)] ${className}`}
    >
      {children}
    </div>
  );
};