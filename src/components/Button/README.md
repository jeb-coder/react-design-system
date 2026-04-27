# Button Component

Componente de botón reutilizable con múltiples variantes y tamaños.

## Uso

```tsx
import { Button } from './components/Button';

function MyComponent() {
  return (
    <>
      <Button variant="primary" size="md" onClick={handleClick}>
        Guardar
      </Button>
      
      <Button variant="secondary">
        Cancelar
      </Button>
      
      <Button variant="ghost" size="sm">
        Ver más
      </Button>
    </>
  );
}
```

## Props

| Prop | Type | Default | Descripción |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost'` | `'primary'` | Variante visual del botón |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tamaño del botón |
| `children` | `ReactNode` | - | Contenido del botón |
| `onClick` | `(event) => void` | - | Handler para el click |
| `disabled` | `boolean` | `false` | Deshabilitar el botón |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Tipo HTML del botón |
| `fullWidth` | `boolean` | `false` | Ocupar el ancho completo |
| `className` | `string` | `''` | Clase CSS adicional |

## Variantes

### Primary
Acción principal, color azul.
```tsx
<Button variant="primary">Guardar</Button>
```

### Secondary
Acción secundaria, color púrpura.
```tsx
<Button variant="secondary">Editar</Button>
```

### Ghost
Acción terciaria, fondo transparente con borde.
```tsx
<Button variant="ghost">Cancelar</Button>
```

## Tamaños

### Small (sm)
32px de altura, ideal para espacios compactos.
```tsx
<Button size="sm">Pequeño</Button>
```

### Medium (md)
40px de altura, tamaño por defecto.
```tsx
<Button size="md">Mediano</Button>
```

### Large (lg)
48px de altura, para CTAs destacados.
```tsx
<Button size="lg">Grande</Button>
```

## Estados

### Disabled
```tsx
<Button disabled>No disponible</Button>
```

### Full Width
```tsx
<Button fullWidth>Ancho completo</Button>
```

## Ejemplos

### Botones en formulario
```tsx
<form>
  <Input type="email" />
  <div className="flex gap-sm">
    <Button type="submit" variant="primary">
      Enviar
    </Button>
    <Button type="button" variant="ghost" onClick={handleCancel}>
      Cancelar
    </Button>
  </div>
</form>
```

### Call to Action
```tsx
<Button variant="primary" size="lg" fullWidth>
  Comenzar ahora
</Button>
```
