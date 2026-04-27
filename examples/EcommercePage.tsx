import React, { useState } from 'react';
import { Card, Button, Badge, Input } from '../src/components';

/**
 * Ejemplo de Página de E-commerce
 * 
 * Muestra:
 * - Grid de productos
 * - Filtros y búsqueda
 * - Cards de producto
 * - Carrito de compras
 */

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  badge?: string;
}

const products: Product[] = [
  { id: 1, name: 'Laptop Pro 15"', price: 1299, category: 'tech', image: '💻', badge: 'Nuevo' },
  { id: 2, name: 'Auriculares Bluetooth', price: 199, category: 'tech', image: '🎧', badge: 'Popular' },
  { id: 3, name: 'Smartwatch', price: 349, category: 'tech', image: '⌚' },
  { id: 4, name: 'Cámara 4K', price: 899, category: 'tech', image: '📷', badge: 'Oferta' },
  { id: 5, name: 'Teclado Mecánico', price: 149, category: 'tech', image: '⌨️' },
  { id: 6, name: 'Mouse Inalámbrico', price: 79, category: 'tech', image: '🖱️' },
];

export const EcommercePage: React.FC = () => {
  const [cart, setCart] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Navbar */}
      <nav className="border-b" style={{ position: 'sticky', top: 0, backgroundColor: 'var(--color-background)', zIndex: 1000 }}>
        <div className="container">
          <div className="flex justify-between items-center py-md">
            <h1 className="text-xl font-bold" style={{ color: 'var(--color-primary)' }}>
              🛍️ TechStore
            </h1>
            
            <div className="flex items-center gap-md">
              <Button variant="ghost" size="sm">Productos</Button>
              <Button variant="ghost" size="sm">Ofertas</Button>
              <Button variant="ghost" size="sm">Contacto</Button>
              <Button variant="primary" size="sm">
                🛒 Carrito ({cart.length})
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero / Header */}
      <section className="py-xl" style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}>
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-md">
            Encuentra la tecnología perfecta
          </h1>
          <p className="text-lg mb-lg" style={{ opacity: 0.9 }}>
            Los mejores productos al mejor precio
          </p>
          
          <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <Input
              type="search"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Productos */}
      <section className="container py-xl">
        <div className="flex justify-between items-center mb-lg">
          <div>
            <h2 className="text-2xl font-bold">Productos Destacados</h2>
            <p className="text-muted">{filteredProducts.length} productos encontrados</p>
          </div>
          
          <div className="flex gap-sm">
            <Button variant="ghost" size="sm">Menor precio</Button>
            <Button variant="ghost" size="sm">Mayor precio</Button>
            <Button variant="ghost" size="sm">Más popular</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {filteredProducts.map((product) => (
            <Card key={product.id} padding="lg" shadow>
              <div className="text-center mb-md">
                <div className="text-6xl mb-md">{product.image}</div>
                
                {product.badge && (
                  <Badge 
                    variant={
                      product.badge === 'Nuevo' ? 'primary' :
                      product.badge === 'Popular' ? 'success' :
                      'warning'
                    }
                  >
                    {product.badge}
                  </Badge>
                )}
              </div>

              <h3 className="text-xl font-bold mb-sm">{product.name}</h3>
              
              <div className="flex justify-between items-center mb-md">
                <span className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>
                  ${product.price}
                </span>
                <span className="text-sm text-muted">Envío gratis</span>
              </div>

              <div className="flex gap-sm">
                <Button 
                  variant="primary" 
                  size="md" 
                  fullWidth
                  onClick={() => addToCart(product.id)}
                >
                  Agregar al carrito
                </Button>
                <Button variant="ghost" size="md">
                  ❤️
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-xl" style={{ backgroundColor: 'var(--color-neutral-50)' }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <div className="text-center">
              <div className="text-4xl mb-md">🚚</div>
              <h3 className="text-xl font-bold mb-sm">Envío Gratis</h3>
              <p className="text-muted">En compras mayores a $50</p>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-md">🔒</div>
              <h3 className="text-xl font-bold mb-sm">Pago Seguro</h3>
              <p className="text-muted">Encriptación SSL</p>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-md">↩️</div>
              <h3 className="text-xl font-bold mb-sm">Devolución Fácil</h3>
              <p className="text-muted">30 días de garantía</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container py-xl">
        <Card padding="xl" shadow style={{ textAlign: 'center', backgroundColor: 'var(--color-primary-light)' }}>
          <h2 className="text-3xl font-bold mb-md">Suscríbete a nuestro newsletter</h2>
          <p className="text-lg text-muted mb-lg">
            Recibe ofertas exclusivas y novedades
          </p>
          
          <div className="flex gap-md justify-center" style={{ maxWidth: '500px', margin: '0 auto' }}>
            <Input type="email" placeholder="tu@email.com" />
            <Button variant="primary" size="md">
              Suscribirse
            </Button>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-xl" style={{ backgroundColor: 'var(--color-neutral-50)' }}>
        <div className="container text-center">
          <p className="text-sm text-muted">
            © 2024 TechStore. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default EcommercePage;
