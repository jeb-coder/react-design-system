import React from 'react';
import { Button, Card, Badge } from '../src/components';

/**
 * Ejemplo de Landing Page
 * 
 * Muestra:
 * - Hero section
 * - Features grid
 * - Pricing cards
 * - CTA section
 */

export const LandingPage: React.FC = () => {
  return (
    <div>
      {/* Navbar */}
      <nav className="border-b" style={{ position: 'sticky', top: 0, backgroundColor: 'var(--color-background)', zIndex: 1000 }}>
        <div className="container">
          <div className="flex justify-between items-center py-md">
            <div className="flex items-center gap-lg">
              <h1 className="text-xl font-bold" style={{ color: 'var(--color-primary)' }}>
                MiApp
              </h1>
              <div className="flex gap-md">
                <Button variant="ghost" size="sm">Características</Button>
                <Button variant="ghost" size="sm">Precios</Button>
                <Button variant="ghost" size="sm">Docs</Button>
              </div>
            </div>
            
            <div className="flex items-center gap-sm">
              <Button variant="ghost" size="sm">Ingresar</Button>
              <Button variant="primary" size="sm">Comenzar Gratis</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container text-center py-3xl">
        <Badge variant="primary" className="mb-lg">Nuevo: Versión 2.0 disponible</Badge>
        
        <h1 className="text-5xl font-bold mb-md" style={{ maxWidth: '800px', margin: '0 auto' }}>
          Construye productos increíbles más rápido
        </h1>
        
        <p className="text-lg text-muted mb-xl" style={{ maxWidth: '600px', margin: '0 auto var(--spacing-xl)' }}>
          El sistema de diseño React más completo para crear aplicaciones
          modernas con componentes hermosos y accesibles.
        </p>
        
        <div className="flex gap-md justify-center flex-wrap">
          <Button variant="primary" size="lg">
            Comenzar Gratis
          </Button>
          <Button variant="secondary" size="lg">
            Ver Demo en Vivo
          </Button>
        </div>

        <p className="text-sm text-muted mt-md">
          Sin tarjeta de crédito requerida • Gratis para siempre
        </p>
      </section>

      {/* Features */}
      <section className="py-3xl" style={{ backgroundColor: 'var(--color-neutral-50)' }}>
        <div className="container">
          <div className="text-center mb-2xl">
            <h2 className="text-4xl font-bold mb-md">Todo lo que necesitas</h2>
            <p className="text-lg text-muted">
              Componentes profesionales listos para producción
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <Card padding="lg" shadow>
              <div className="text-4xl mb-md">⚡</div>
              <h3 className="text-2xl font-bold mb-sm">Super Rápido</h3>
              <p className="text-muted">
                Optimizado para rendimiento. Construye interfaces que cargan
                instantáneamente.
              </p>
            </Card>

            <Card padding="lg" shadow>
              <div className="text-4xl mb-md">🎨</div>
              <h3 className="text-2xl font-bold mb-sm">Totalmente Personalizable</h3>
              <p className="text-muted">
                Tokens de diseño flexibles. Adapta cada componente a tu marca.
              </p>
            </Card>

            <Card padding="lg" shadow>
              <div className="text-4xl mb-md">♿</div>
              <h3 className="text-2xl font-bold mb-sm">Accesible</h3>
              <p className="text-muted">
                WCAG AA compliant. Construido con accesibilidad como prioridad.
              </p>
            </Card>

            <Card padding="lg" shadow>
              <div className="text-4xl mb-md">📱</div>
              <h3 className="text-2xl font-bold mb-sm">Responsive</h3>
              <p className="text-muted">
                Mobile-first. Se ve perfecto en cualquier dispositivo.
              </p>
            </Card>

            <Card padding="lg" shadow>
              <div className="text-4xl mb-md">🔧</div>
              <h3 className="text-2xl font-bold mb-sm">TypeScript</h3>
              <p className="text-muted">
                Completamente tipado. Menos bugs, mejor DX.
              </p>
            </Card>

            <Card padding="lg" shadow>
              <div className="text-4xl mb-md">📚</div>
              <h3 className="text-2xl font-bold mb-sm">Bien Documentado</h3>
              <p className="text-muted">
                Ejemplos claros y guías completas para cada componente.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="container py-3xl">
        <div className="text-center mb-2xl">
          <h2 className="text-4xl font-bold mb-md">Precios simples</h2>
          <p className="text-lg text-muted">
            Comienza gratis, escala cuando necesites
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <Card padding="lg" border>
            <h3 className="text-2xl font-bold mb-sm">Gratis</h3>
            <div className="mb-lg">
              <span className="text-4xl font-bold">$0</span>
              <span className="text-muted">/mes</span>
            </div>
            <ul className="flex flex-col gap-sm mb-lg text-sm">
              <li>✓ Todos los componentes</li>
              <li>✓ Documentación completa</li>
              <li>✓ Uso ilimitado</li>
              <li>✓ Actualizaciones gratuitas</li>
            </ul>
            <Button variant="ghost" size="md" fullWidth>
              Comenzar Gratis
            </Button>
          </Card>

          <Card padding="lg" shadow style={{ border: '2px solid var(--color-primary)' }}>
            <div className="flex justify-between items-start mb-sm">
              <h3 className="text-2xl font-bold">Pro</h3>
              <Badge variant="primary">Popular</Badge>
            </div>
            <div className="mb-lg">
              <span className="text-4xl font-bold">$29</span>
              <span className="text-muted">/mes</span>
            </div>
            <ul className="flex flex-col gap-sm mb-lg text-sm">
              <li>✓ Todo en Gratis</li>
              <li>✓ Componentes premium</li>
              <li>✓ Soporte prioritario</li>
              <li>✓ Figma design system</li>
              <li>✓ Actualizaciones anticipadas</li>
            </ul>
            <Button variant="primary" size="md" fullWidth>
              Comenzar Ahora
            </Button>
          </Card>

          <Card padding="lg" border>
            <h3 className="text-2xl font-bold mb-sm">Enterprise</h3>
            <div className="mb-lg">
              <span className="text-4xl font-bold">Custom</span>
            </div>
            <ul className="flex flex-col gap-sm mb-lg text-sm">
              <li>✓ Todo en Pro</li>
              <li>✓ Componentes personalizados</li>
              <li>✓ Soporte dedicado</li>
              <li>✓ Training del equipo</li>
              <li>✓ SLA garantizado</li>
            </ul>
            <Button variant="secondary" size="md" fullWidth>
              Contactar Ventas
            </Button>
          </Card>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-3xl" style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}>
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-md">
            ¿Listo para empezar?
          </h2>
          <p className="text-lg mb-xl" style={{ opacity: 0.9 }}>
            Únete a miles de desarrolladores que construyen con nuestro sistema
          </p>
          <Button 
            variant="secondary" 
            size="lg"
            style={{ backgroundColor: 'white', color: 'var(--color-primary)' }}
          >
            Comenzar Gratis Ahora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-xl">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-lg mb-lg">
            <div>
              <h3 className="font-bold mb-sm">Producto</h3>
              <div className="flex flex-col gap-xs text-sm text-muted">
                <a href="#">Características</a>
                <a href="#">Precios</a>
                <a href="#">Changelog</a>
              </div>
            </div>
            <div>
              <h3 className="font-bold mb-sm">Recursos</h3>
              <div className="flex flex-col gap-xs text-sm text-muted">
                <a href="#">Documentación</a>
                <a href="#">Guías</a>
                <a href="#">Blog</a>
              </div>
            </div>
            <div>
              <h3 className="font-bold mb-sm">Empresa</h3>
              <div className="flex flex-col gap-xs text-sm text-muted">
                <a href="#">Sobre Nosotros</a>
                <a href="#">Contacto</a>
                <a href="#">Careers</a>
              </div>
            </div>
            <div>
              <h3 className="font-bold mb-sm">Legal</h3>
              <div className="flex flex-col gap-xs text-sm text-muted">
                <a href="#">Privacidad</a>
                <a href="#">Términos</a>
                <a href="#">Licencia</a>
              </div>
            </div>
          </div>
          <div className="text-center text-sm text-muted border-t pt-lg">
            © 2024 MiApp. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
