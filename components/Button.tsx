import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  ...props 
}) => {
  const baseStyles = "px-6 py-3 transition-all duration-300 font-sans tracking-wide text-sm uppercase font-medium disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-stone-900 text-white hover:bg-gold-500 hover:text-white border border-transparent",
    secondary: "bg-gold-500 text-white hover:bg-gold-600 border border-transparent",
    outline: "bg-transparent border border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white",
    ghost: "bg-transparent text-stone-600 hover:text-gold-600",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
