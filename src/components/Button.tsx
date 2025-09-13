import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large' | 'xl';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  'aria-label'?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'large',
  disabled = false,
  loading = false,
  className = '',
  'aria-label': ariaLabel,
  type = 'button'
}: ButtonProps) {
  // Base classes for consistent touch targets and accessibility
  const baseClasses = 'font-bold rounded-2xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none focus:outline-none focus:ring-4 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'bg-primary-500 hover:bg-primary-600 text-white focus:ring-primary-300',
    secondary: 'bg-secondary-500 hover:bg-secondary-600 text-white focus:ring-secondary-300',
    outline: 'bg-transparent border-4 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white focus:ring-primary-300',
    ghost: 'bg-transparent text-primary-600 hover:bg-primary-50 focus:ring-primary-300'
  };
  
  const sizeClasses = {
    small: 'py-3 px-4 text-lg min-h-[44px] min-w-[120px]',
    medium: 'py-4 px-6 text-xl min-h-[56px] min-w-[160px]',
    large: 'py-6 px-8 text-2xl min-h-[72px] min-w-[200px]',
    xl: 'py-8 px-12 text-3xl min-h-[88px] min-w-[280px]'
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  
  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      aria-disabled={disabled || loading}
    >
      {loading ? (
        <div className="flex items-center justify-center space-x-2">
          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
} 