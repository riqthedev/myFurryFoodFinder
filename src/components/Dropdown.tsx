import React, { useState, useRef, useEffect } from 'react';

interface DropdownProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  disabled?: boolean;
  'aria-describedby'?: string;
  error?: string;
}

export function Dropdown({ 
  options, 
  value, 
  onChange, 
  placeholder, 
  label,
  disabled = false,
  'aria-describedby': ariaDescribedBy,
  error
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleEscapeKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, []);

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
    // Focus back to button for accessibility
    buttonRef.current?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsOpen(!isOpen);
    }
  };

  const dropdownId = `dropdown-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const menuId = `${dropdownId}-menu`;

  return (
    <div className="w-full max-w-md relative" ref={dropdownRef}>
      <label 
        htmlFor={dropdownId}
        className="block text-xl font-semibold text-neutral-700 mb-3"
      >
        {label}
      </label>
      
      <div className="relative">
        <button
          id={dropdownId}
          ref={buttonRef}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={`${dropdownId}-label`}
          aria-describedby={ariaDescribedBy}
          className={`w-full bg-white border-4 rounded-2xl px-6 py-4 text-left text-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200 ${
            isOpen ? 'border-primary-400 ring-4 ring-primary-200' : 'border-neutral-300 hover:border-neutral-400'
          } ${disabled ? 'opacity-50 cursor-not-allowed bg-neutral-50' : 'cursor-pointer'} focus:outline-none focus:ring-4 focus:ring-primary-300 focus:ring-offset-2`}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-label={`${label}: ${value || placeholder}`}
        >
          <span className={value ? 'text-neutral-900' : 'text-neutral-500'}>
            {value || placeholder}
          </span>
          <span className="absolute inset-y-0 right-0 flex items-center pr-6">
            <svg
              className={`h-8 w-8 text-neutral-400 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </button>

        {/* Error message */}
        {error && (
          <p className="mt-2 text-sm text-red-600" id={`${dropdownId}-error`}>
            {error}
          </p>
        )}

        {/* Dropdown menu with bulletproof positioning */}
        {isOpen && (
          <div 
            className="absolute z-[9999] w-full mt-2 bg-white border-4 border-neutral-300 rounded-2xl shadow-2xl overflow-hidden"
            style={{ top: '100%' }}
            role="listbox"
            aria-labelledby={`${dropdownId}-label`}
            id={menuId}
          >
            <div className="max-h-56 overflow-y-auto">
              {options.length === 0 ? (
                <div className="px-6 py-4 text-neutral-500 text-center">
                  No options available
                </div>
              ) : (
                options.map((option, index) => (
                  <button
                    key={option}
                    type="button"
                    className={`w-full px-6 py-4 text-left text-xl hover:bg-primary-50 transition-colors duration-150 focus:outline-none focus:bg-primary-50 focus:ring-2 focus:ring-primary-300 ${
                      value === option ? 'bg-primary-100 text-primary-600 font-semibold' : 'text-neutral-700'
                    }`}
                    onClick={() => handleSelect(option)}
                    role="option"
                    aria-selected={value === option}
                    tabIndex={0}
                  >
                    {option}
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 