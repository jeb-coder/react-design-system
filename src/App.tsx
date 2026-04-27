import React, { useState } from 'react';
import { Button } from './components';

// Importar ejemplos
import Dashboard from '../examples/Dashboard';
import LoginForm from '../examples/LoginForm';
import LandingPage from '../examples/LandingPage';
import EcommercePage from '../examples/EcommercePage';

type Example = 'dashboard' | 'login' | 'landing' | 'ecommerce' | 'home';

function App() {
  const [currentView, setCurrentView] = useState<Example>('home');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'login':
        return <LoginForm />;
      case 'landing':
        return <LandingPage />;
      case 'ecommerce':
        return <EcommercePage />;
      default:
        return <HomePage setView={setCurrentView} />;
    }
  };

  return <>{renderView()}</>;
}

// Página de inicio con navegación a ejemplos
const HomePage: React.FC<{ setView: (view: Example) => void }> = ({ setView }) => {
  return (
    <div className="container py-3xl">
      <div className="text-center mb-2xl">
        <h1 className="text-5xl font-bold mb-md" style={{ color: 'var(--color-primary)' }}>
          React Design System
        </h1>
        <p className="text-xl text-muted mb-lg">
          Optimizado para Claude Design
        </p>
        <p className="text-lg text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Sistema de componentes profesional listo para usar con Claude Design.
          Explora los ejemplos para ver los componentes en acción.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div 
          className="p-xl border rounded-lg text-center"
          style={{ 
            cursor: 'pointer',
            transition: 'all 200ms',
            ':hover': { transform: 'translateY(-4px)' }
          }}
          onClick={() => setView('dashboard')}
        >
          <div className="text-4xl mb-md">📊</div>
          <h3 className="text-xl font-bold mb-sm">Dashboard</h3>
          <p className="text-sm text-muted mb-md">
            Panel de administración con métricas, gráficos y tablas
          </p>
          <Button variant="primary" size="sm">Ver Ejemplo</Button>
        </div>

        <div 
          className="p-xl border rounded-lg text-center"
          style={{ cursor: 'pointer' }}
          onClick={() => setView('login')}
        >
          <div className="text-4xl mb-md">🔐</div>
          <h3 className="text-xl font-bold mb-sm">Login Form</h3>
          <p className="text-sm text-muted mb-md">
            Formulario de autenticación con validación
          </p>
          <Button variant="primary" size="sm">Ver Ejemplo</Button>
        </div>

        <div 
          className="p-xl border rounded-lg text-center"
          style={{ cursor: 'pointer' }}
          onClick={() => setView('landing')}
        >
          <div className="text-4xl mb-md">🚀</div>
          <h3 className="text-xl font-bold mb-sm">Landing Page</h3>
          <p className="text-sm text-muted mb-md">
            Página de aterrizaje completa con hero, features y pricing
          </p>
          <Button variant="primary" size="sm">Ver Ejemplo</Button>
        </div>

        <div 
          className="p-xl border rounded-lg text-center"
          style={{ cursor: 'pointer' }}
          onClick={() => setView('ecommerce')}
        >
          <div className="text-4xl mb-md">🛍️</div>
          <h3 className="text-xl font-bold mb-sm">E-commerce</h3>
          <p className="text-sm text-muted mb-md">
            Tienda online con productos, carrito y búsqueda
          </p>
          <Button variant="primary" size="sm">Ver Ejemplo</Button>
        </div>
      </div>

      <div className="text-center mt-2xl">
        <h2 className="text-2xl font-bold mb-md">📚 Documentación</h2>
        <p className="text-muted mb-lg">
          Lee <code style={{ 
            backgroundColor: 'var(--color-neutral-100)', 
            padding: '2px 8px', 
            borderRadius: '4px',
            fontFamily: 'monospace'
          }}>CLAUDE_DESIGN.md</code> para la guía completa
        </p>
        
        <div className="flex gap-sm justify-center flex-wrap">
          <Button variant="secondary" size="sm">Ver README.md</Button>
          <Button variant="ghost" size="sm">Ver Componentes</Button>
        </div>
      </div>
    </div>
  );
};

export default App;
