import React from 'react';
import './Badge.css';

/**
 * Componente Badge para etiquetas y estados
 * 
 * @example
 * <Badge variant="success">Activo</Badge>
 * <Badge variant="danger">Urgente</Badge>
 */

export interface BadgeProps {
  /** Variante del badge */
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
  /** Tamaño del badge */
  size?: 'sm' | 'md';
  /** Contenido del badge */
  children: React.ReactNode;
  /** Clase CSS adicional */
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
}) => {
  const classes = [
    'badge',
    `badge-${variant}`,
    `badge-${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{children}</span>;
};
