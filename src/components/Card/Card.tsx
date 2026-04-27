import React from 'react';
import './Card.css';

/**
 * Componente Card para contenedores de contenido
 * 
 * @example
 * <Card padding="lg" shadow>
 *   <h3>Título</h3>
 *   <p>Contenido de la tarjeta</p>
 * </Card>
 */

export interface CardProps {
  /** Tamaño del padding interno */
  padding?: 'sm' | 'md' | 'lg';
  /** Mostrar sombra */
  shadow?: boolean;
  /** Mostrar borde */
  border?: boolean;
  /** Contenido del card */
  children: React.ReactNode;
  /** Clase CSS adicional */
  className?: string;
  /** Handler para click (convierte en clickeable) */
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  padding = 'md',
  shadow = false,
  border = true,
  children,
  className = '',
  onClick,
}) => {
  const classes = [
    'card',
    `card-padding-${padding}`,
    shadow ? 'card-shadow' : '',
    border ? 'card-border' : '',
    onClick ? 'card-clickable' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} onClick={onClick}>
      {children}
    </div>
  );
};
