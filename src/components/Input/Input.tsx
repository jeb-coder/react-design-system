import React from 'react';
import './Input.css';

/**
 * Componente Input con validación y estados
 * 
 * @example
 * <Input 
 *   type="email" 
 *   placeholder="tu@email.com"
 *   error={!isValid}
 * />
 */

export interface InputProps {
  /** Tipo de input */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
  /** Texto placeholder */
  placeholder?: string;
  /** Valor del input */
  value?: string;
  /** Handler para cambios */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Estado de error */
  error?: boolean;
  /** Mensaje de error */
  errorMessage?: string;
  /** Deshabilitar input */
  disabled?: boolean;
  /** Input requerido */
  required?: boolean;
  /** Nombre del input */
  name?: string;
  /** ID del input */
  id?: string;
  /** Ancho completo */
  fullWidth?: boolean;
  /** Clase CSS adicional */
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  placeholder,
  value,
  onChange,
  error = false,
  errorMessage,
  disabled = false,
  required = false,
  name,
  id,
  fullWidth = true,
  className = '',
}) => {
  const classes = [
    'input',
    error ? 'input-error' : '',
    fullWidth ? 'input-full-width' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="input-wrapper">
      <input
        type={type}
        id={id}
        name={name}
        className={classes}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
      />
      {error && errorMessage && (
        <span className="input-error-message">{errorMessage}</span>
      )}
    </div>
  );
};
