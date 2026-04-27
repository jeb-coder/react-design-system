# React Design System

Sistema de componentes React listo para usar con **Claude Design** (https://claude.ai/design)

## 🎯 Optimizado para Claude Design

Este proyecto está específicamente estructurado para que Claude Design pueda:
- ✅ Entender rápidamente los componentes disponibles
- ✅ Usar los tokens de diseño de forma consistente
- ✅ Ver ejemplos completos de implementación
- ✅ Generar nuevos diseños siguiendo los patrones establecidos

## 🚀 Inicio Rápido

### Para Claude Design

1. **Lee primero**: `CLAUDE_DESIGN.md` - Guía completa de componentes y tokens
2. **Revisa ejemplos**: Carpeta `/examples` con implementaciones listas
3. **Componentes**: Todos en `/src/components` con documentación inline

### Para Desarrollo Local

```bash
npm install
npm run dev
```

## 📦 Componentes Disponibles

### Componentes UI
- **Button** - 3 variantes (primary, secondary, ghost), 3 tamaños
- **Input** - Validación integrada, estados de error
- **Card** - Layout flexible con padding y sombras
- **Modal** - Accesible (A11y), con overlay
- **Badge** - Etiquetas de estado y categorías

### Layout
- **Container** - Ancho máximo responsive
- **Grid** - Sistema de 12 columnas
- **Flex** - Utilidades de flexbox

### Hooks Personalizados
- `useForm` - Manejo de formularios
- `useTheme` - Cambio de tema claro/oscuro
- `useMediaQuery` - Responsive helpers

## 🎨 Sistema de Diseño

### Tokens de Color
```css
--color-primary: #3b82f6
--color-secondary: #8b5cf6
--color-success: #10b981
--color-danger: #ef4444
--color-warning: #f59e0b
```

### Espaciado
Sistema basado en múltiplos de 8px:
```css
--spacing-xs: 4px
--spacing-sm: 8px
--spacing-md: 16px
--spacing-lg: 24px
--spacing-xl: 32px
--spacing-2xl: 48px
```

### Tipografía
- **Fuente principal**: Inter (sans-serif)
- **Fuente monospace**: Fira Code
- Escala tipográfica: 12px - 48px

## 📁 Estructura del Proyecto

```
react-design-system/
├── CLAUDE_DESIGN.md          # 📖 Guía para Claude Design
├── README.md                 # Este archivo
├── src/
│   ├── components/           # Componentes React
│   │   ├── index.ts         # Exportaciones centralizadas
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Card/
│   │   ├── Modal/
│   │   └── Badge/
│   ├── styles/              # Sistema de diseño
│   │   ├── tokens.css       # Variables CSS
│   │   ├── theme.ts         # Tokens TypeScript
│   │   └── globals.css      # Estilos globales
│   ├── hooks/               # Custom hooks
│   └── utils/               # Utilidades
├── examples/                # 🎨 Ejemplos completos
│   ├── Dashboard.tsx
│   ├── LoginForm.tsx
│   ├── LandingPage.tsx
│   └── EcommercePage.tsx
└── public/                  # Assets estáticos
```

## 🔧 Tecnologías

- **React 18** - UI Library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **CSS Variables** - Theming

## 📚 Ejemplos

### Ejemplo Básico
```tsx
import { Button, Card, Input } from './src/components';

function App() {
  return (
    <Card padding="lg" shadow>
      <h2>Formulario de Contacto</h2>
      <Input type="email" placeholder="tu@email.com" />
      <Button variant="primary" size="md">
        Enviar
      </Button>
    </Card>
  );
}
```

### Ver Más Ejemplos
Revisa la carpeta `/examples` para implementaciones completas de:
- Dashboard con gráficos
- Landing page
- Formulario de login
- Página de e-commerce

## 🤝 Para Contribuir

1. Todos los componentes deben tener TypeScript types
2. Documenta props con JSDoc
3. Incluye ejemplo de uso en el README del componente
4. Usa los tokens de diseño (no valores hardcoded)
5. Mantén componentes pequeños y composables

## 📝 Licencia

MIT

---

**¿Nuevo componente?** Copia la estructura de `Button/` y actualiza `CLAUDE_DESIGN.md`
