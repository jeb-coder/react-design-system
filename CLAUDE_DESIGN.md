# 🤖 Guía para Claude Design

Esta es la **guía principal** para usar este sistema de diseño con Claude Design.

## 🎯 Componentes Disponibles

### Button
```tsx
<Button 
  variant="primary" | "secondary" | "ghost"
  size="sm" | "md" | "lg"
  disabled={boolean}
  onClick={() => void}
>
  Texto del botón
</Button>
```

**Variantes:**
- `primary` - Azul, acción principal
- `secondary` - Púrpura, acción secundaria  
- `ghost` - Transparente, acción terciaria

**Tamaños:**
- `sm` - 32px altura
- `md` - 40px altura (default)
- `lg` - 48px altura

**Ejemplo:**
```tsx
<Button variant="primary" size="md">Guardar</Button>
<Button variant="secondary">Cancelar</Button>
<Button variant="ghost" size="sm">Ver más</Button>
```

---

### Input
```tsx
<Input 
  type="text" | "email" | "password" | "number"
  placeholder="string"
  value={string}
  onChange={(e) => void}
  error={boolean}
  disabled={boolean}
/>
```

**Estados:**
- Normal: Borde gris
- Focus: Borde azul primario
- Error: Borde rojo, texto de error opcional

**Ejemplo:**
```tsx
<Input 
  type="email" 
  placeholder="tu@email.com"
  error={!isValid}
/>
```

---

### Card
```tsx
<Card
  padding="sm" | "md" | "lg"
  shadow={boolean}
  border={boolean}
>
  {children}
</Card>
```

**Configuración:**
- `padding="sm"` - 16px
- `padding="md"` - 24px (default)
- `padding="lg"` - 32px
- `shadow` - Sombra suave
- `border` - Borde 1px gris claro

**Ejemplo:**
```tsx
<Card padding="lg" shadow>
  <h3>Título</h3>
  <p>Contenido de la tarjeta...</p>
</Card>
```

---

### Modal
```tsx
<Modal
  isOpen={boolean}
  onClose={() => void}
  title="string"
  size="sm" | "md" | "lg"
>
  {children}
</Modal>
```

**Características:**
- Overlay oscuro semi-transparente
- Cierre con ESC o click fuera
- Accesible (A11y) con trap focus
- Animación de entrada/salida

**Ejemplo:**
```tsx
<Modal 
  isOpen={showModal} 
  onClose={() => setShowModal(false)}
  title="Confirmar acción"
>
  <p>¿Estás seguro?</p>
  <Button onClick={handleConfirm}>Sí</Button>
</Modal>
```

---

### Badge
```tsx
<Badge
  variant="primary" | "secondary" | "success" | "danger" | "warning"
  size="sm" | "md"
>
  Texto
</Badge>
```

**Usos comunes:**
- Estados (activo, inactivo)
- Categorías
- Notificaciones
- Tags

**Ejemplo:**
```tsx
<Badge variant="success">Activo</Badge>
<Badge variant="danger">Urgente</Badge>
<Badge variant="primary" size="sm">Nuevo</Badge>
```

---

## 🎨 Tokens de Diseño

### Colores

```css
/* Primarios */
--color-primary: #3b82f6;        /* Azul principal */
--color-secondary: #8b5cf6;      /* Púrpura */

/* Estados */
--color-success: #10b981;        /* Verde */
--color-danger: #ef4444;         /* Rojo */
--color-warning: #f59e0b;        /* Amarillo */
--color-info: #06b6d4;           /* Cyan */

/* Neutrales */
--color-neutral-50: #f9fafb;
--color-neutral-100: #f3f4f6;
--color-neutral-200: #e5e7eb;
--color-neutral-300: #d1d5db;
--color-neutral-400: #9ca3af;
--color-neutral-500: #6b7280;
--color-neutral-600: #4b5563;
--color-neutral-700: #374151;
--color-neutral-800: #1f2937;
--color-neutral-900: #111827;

/* Fondo y texto */
--color-background: #ffffff;
--color-text: #111827;
--color-text-muted: #6b7280;
```

### Espaciado

Basado en múltiplos de 8px:

```css
--spacing-xs: 4px;    /* 0.5 unidades */
--spacing-sm: 8px;    /* 1 unidad */
--spacing-md: 16px;   /* 2 unidades */
--spacing-lg: 24px;   /* 3 unidades */
--spacing-xl: 32px;   /* 4 unidades */
--spacing-2xl: 48px;  /* 6 unidades */
--spacing-3xl: 64px;  /* 8 unidades */
```

**Uso recomendado:**
- Padding de componentes: `md` (16px)
- Spacing entre secciones: `xl` o `2xl`
- Margin entre elementos: `sm` o `md`

### Tipografía

```css
/* Familia de fuentes */
--font-sans: 'Inter', system-ui, -apple-system, sans-serif;
--font-mono: 'Fira Code', 'Courier New', monospace;

/* Tamaños */
--text-xs: 12px;      /* Notas pequeñas */
--text-sm: 14px;      /* Texto secundario */
--text-base: 16px;    /* Texto base */
--text-lg: 18px;      /* Subtítulos */
--text-xl: 20px;      /* Títulos H3 */
--text-2xl: 24px;     /* Títulos H2 */
--text-3xl: 30px;     /* Títulos H1 */
--text-4xl: 36px;     /* Hero titles */

/* Pesos */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;

/* Altura de línea */
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
```

### Bordes y Sombras

```css
/* Border radius */
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-full: 9999px;

/* Sombras */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
```

---

## 📐 Patrones de Layout

### Container
Ancho máximo centrado con padding lateral:

```tsx
<div className="container">
  {/* Contenido se mantiene dentro de 1200px max */}
</div>
```

**Breakpoints:**
- Mobile: 100% ancho (padding 16px)
- Tablet: 768px
- Desktop: 1024px
- Large: 1200px max

### Grid System
Sistema de 12 columnas:

```tsx
<div className="grid grid-cols-12 gap-md">
  <div className="col-span-6">Mitad</div>
  <div className="col-span-6">Mitad</div>
</div>

<div className="grid grid-cols-12 gap-md">
  <div className="col-span-4">1/3</div>
  <div className="col-span-4">1/3</div>
  <div className="col-span-4">1/3</div>
</div>
```

### Flexbox
```tsx
{/* Centrado horizontal y vertical */}
<div className="flex items-center justify-center">
  <Button>Centrado</Button>
</div>

{/* Espacio entre elementos */}
<div className="flex justify-between items-center">
  <h2>Título</h2>
  <Button>Acción</Button>
</div>

{/* Stack vertical con gap */}
<div className="flex flex-col gap-md">
  <Card>Item 1</Card>
  <Card>Item 2</Card>
</div>
```

---

## 🎯 Patrones Comunes

### Formulario de Login
```tsx
<Card padding="lg" shadow>
  <h2 className="text-2xl font-bold mb-lg">Iniciar Sesión</h2>
  
  <div className="flex flex-col gap-md">
    <Input 
      type="email" 
      placeholder="Correo electrónico"
    />
    
    <Input 
      type="password" 
      placeholder="Contraseña"
    />
    
    <Button variant="primary" size="md">
      Ingresar
    </Button>
    
    <Button variant="ghost" size="sm">
      ¿Olvidaste tu contraseña?
    </Button>
  </div>
</Card>
```

### Dashboard Card con Métrica
```tsx
<Card padding="md" shadow>
  <div className="flex justify-between items-start">
    <div>
      <p className="text-sm text-muted">Usuarios Activos</p>
      <h3 className="text-3xl font-bold">2,458</h3>
    </div>
    <Badge variant="success">+12%</Badge>
  </div>
  <p className="text-xs text-muted mt-sm">vs. mes anterior</p>
</Card>
```

### Navbar
```tsx
<nav className="flex justify-between items-center p-md border-b">
  <div className="flex items-center gap-lg">
    <h1 className="text-xl font-bold">Logo</h1>
    <Button variant="ghost" size="sm">Inicio</Button>
    <Button variant="ghost" size="sm">Productos</Button>
    <Button variant="ghost" size="sm">Contacto</Button>
  </div>
  
  <div className="flex items-center gap-sm">
    <Button variant="secondary" size="sm">Login</Button>
    <Button variant="primary" size="sm">Registro</Button>
  </div>
</nav>
```

### Hero Section
```tsx
<section className="container text-center py-3xl">
  <h1 className="text-4xl font-bold mb-md">
    Construye productos increíbles
  </h1>
  
  <p className="text-lg text-muted mb-xl max-w-2xl mx-auto">
    El mejor sistema de diseño para crear aplicaciones modernas
    rápidamente.
  </p>
  
  <div className="flex gap-md justify-center">
    <Button variant="primary" size="lg">Comenzar gratis</Button>
    <Button variant="secondary" size="lg">Ver demo</Button>
  </div>
</section>
```

---

## 📂 Ejemplos Completos

Ver carpeta `/examples` para implementaciones completas:

1. **Dashboard.tsx** - Panel de administración con métricas
2. **LoginForm.tsx** - Formulario de autenticación
3. **LandingPage.tsx** - Página de aterrizaje
4. **EcommercePage.tsx** - Listado de productos

---

## ✅ Checklist para Diseños

Cuando uses este sistema:

- [ ] Usar componentes del sistema (no crear desde cero)
- [ ] Usar tokens CSS para colores (no hex directo)
- [ ] Espaciado en múltiplos de 8px
- [ ] Tipografía de la escala definida
- [ ] Componentes accesibles (labels, aria-*)
- [ ] Responsive (mobile-first)
- [ ] Hover states en elementos interactivos
- [ ] Estados de loading cuando aplique

---

## 🚀 Tips para Claude Design

1. **Combina componentes**: Card + Input + Button es mejor que crear todo custom
2. **Usa los ejemplos**: Copia patrones de `/examples` y modifica
3. **Tokens primero**: Siempre usa variables CSS, no valores hardcoded
4. **Mobile-first**: Diseña para móvil y luego escala a desktop
5. **Consistencia**: Mantén el mismo espaciado y colores en todo el diseño

---

## 🔗 Referencias Rápidas

- Todos los componentes: `/src/components/index.ts`
- Tokens CSS: `/src/styles/tokens.css`
- Tokens TypeScript: `/src/styles/theme.ts`
- Ejemplos: `/examples/`
