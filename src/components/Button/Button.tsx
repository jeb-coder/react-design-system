import React from 'react';
import './Button.css';

/**
 * Componente Button reutilizable
 * 
 * @example
 * // Botón primario
 * <Button variant="primary" size="md" onClick={handleClick}>
 *   Guardar
 * </Button>
 * 
 * @example
 * // Botón secundario pequeño
 * <Button variant="secondary" size="sm">
 *   Cancelar
 * </Button>
 * 
 * @example
 * // Botón ghost grande
 * <Button variant="ghost" size="lg" disabled>
 *   Deshabilitado
 * </Button>
 */

export interface ButtonProps {
  /** Variante visual del botón */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** Tamaño del botón */
  size?: 'sm' | 'md' | 'lg';
  /** Contenido del botón */
  children: React.ReactNode;
  /** Función a ejecutar al hacer click */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Deshabilitar el botón */
  disabled?: boolean;
  /** Tipo de botón HTML */
  type?: 'button' | 'submit' | 'reset';
  /** Ancho completo */
  fullWidth?: boolean;
  /** Clase CSS adicional */
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  disabled = false,
  type = 'button',
  fullWidth = false,
  className = '',
}) => {
  const classes = [
    'btn',
    `btn-${variant}`,
    `btn-${size}`,
    fullWidth ? 'btn-full-width' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
