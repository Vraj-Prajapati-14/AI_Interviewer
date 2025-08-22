import React, { forwardRef } from 'react';
import './Input.css';

const Input = forwardRef(({
  label,
  error,
  helperText,
  required = false,
  disabled = false,
  fullWidth = false,
  size = 'medium',
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  onFocus,
  className = '',
  ...props
}, ref) => {
  const inputId = props.id || `input-${Math.random().toString(36).substr(2, 9)}`;
  
  const baseClass = 'input-wrapper';
  const sizeClass = `input-wrapper--${size}`;
  const widthClass = fullWidth ? 'input-wrapper--full-width' : '';
  const errorClass = error ? 'input-wrapper--error' : '';
  const disabledClass = disabled ? 'input-wrapper--disabled' : '';
  
  const wrapperClass = `${baseClass} ${sizeClass} ${widthClass} ${errorClass} ${disabledClass} ${className}`.trim();

  return (
    <div className={wrapperClass}>
      {label && (
        <label htmlFor={inputId} className="input__label">
          {label}
          {required && <span className="input__required">*</span>}
        </label>
      )}
      
      <div className="input__container">
        <input
          ref={ref}
          id={inputId}
          type={type}
          className="input__field"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={onFocus}
          disabled={disabled}
          required={required}
          {...props}
        />
        
        {error && (
          <div className="input__error-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
        )}
      </div>
      
      {(error || helperText) && (
        <div className={`input__message ${error ? 'input__message--error' : 'input__message--helper'}`}>
          {error || helperText}
        </div>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
