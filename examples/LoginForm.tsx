import React, { useState } from 'react';
import { Card, Button, Input } from '../src/components';

/**
 * Ejemplo de Formulario de Login
 * 
 * Muestra:
 * - Formulario centrado
 * - Validación de inputs
 * - Estados de error
 * - Layout responsive
 */

export const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación simple
    if (!email.includes('@')) {
      setEmailError(true);
      return;
    }
    
    console.log('Login attempt:', { email, password });
  };

  return (
    <div className="flex items-center justify-center" style={{ minHeight: '100vh', backgroundColor: 'var(--color-neutral-50)' }}>
      <div style={{ width: '100%', maxWidth: '400px', padding: 'var(--spacing-md)' }}>
        {/* Logo / Brand */}
        <div className="text-center mb-xl">
          <h1 className="text-4xl font-bold" style={{ color: 'var(--color-primary)' }}>
            MiApp
          </h1>
          <p className="text-muted mt-sm">Sistema de Diseño React</p>
        </div>

        {/* Card de Login */}
        <Card padding="lg" shadow>
          <h2 className="text-2xl font-bold mb-md text-center">
            Iniciar Sesión
          </h2>
          
          <p className="text-sm text-muted text-center mb-lg">
            Ingresa tus credenciales para continuar
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-md">
            <div>
              <label htmlFor="email" className="text-sm font-medium mb-xs" style={{ display: 'block' }}>
                Correo Electrónico
              </label>
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError(false);
                }}
                error={emailError}
                errorMessage="Por favor ingresa un email válido"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="text-sm font-medium mb-xs" style={{ display: 'block' }}>
                Contraseña
              </label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-xs">
                <input type="checkbox" />
                <span>Recordarme</span>
              </label>
              <a href="#" style={{ color: 'var(--color-primary)' }}>
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth>
              Ingresar
            </Button>

            <div className="text-center">
              <span className="text-sm text-muted">¿No tienes cuenta? </span>
              <a href="#" style={{ color: 'var(--color-primary)', fontSize: 'var(--text-sm)' }}>
                Regístrate gratis
              </a>
            </div>
          </form>
        </Card>

        {/* Footer */}
        <div className="text-center mt-lg">
          <p className="text-xs text-muted">
            Al continuar, aceptas nuestros{' '}
            <a href="#" style={{ color: 'var(--color-primary)' }}>Términos</a>
            {' '}y{' '}
            <a href="#" style={{ color: 'var(--color-primary)' }}>Privacidad</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
