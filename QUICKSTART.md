# 🚀 Inicio Rápido

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/react-design-system.git
cd react-design-system

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El proyecto estará disponible en `http://localhost:5173`

## Estructura del Proyecto

```
react-design-system/
├── CLAUDE_DESIGN.md          # 📖 Guía principal para Claude Design
├── README.md                 # Documentación general
├── QUICKSTART.md            # Esta guía
├── src/
│   ├── components/           # Componentes React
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
│   └── App.tsx              # Aplicación principal
├── examples/                # 🎨 Ejemplos completos
│   ├── Dashboard.tsx
│   ├── LoginForm.tsx
│   └── LandingPage.tsx
```

## Para Claude Design

### 1. Lee primero
- **CLAUDE_DESIGN.md** - Guía completa de componentes, tokens y patrones

### 2. Explora los ejemplos
- `/examples/Dashboard.tsx` - Panel con métricas
- `/examples/LoginForm.tsx` - Formulario de login
- `/examples/LandingPage.tsx` - Landing page completa

### 3. Usa los componentes

```tsx
import { Button, Card, Input, Badge } from './src/components';

function MiComponente() {
  return (
    <Card padding="lg" shadow>
      <h2>Título</h2>
      <Input type="email" placeholder="Email" />
      <Button variant="primary">Enviar</Button>
    </Card>
  );
}
```

## Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo

# Producción
npm run build        # Compilar para producción
npm run preview      # Previsualizar build

# Linting
npm run lint         # Revisar código
```

## Próximos Pasos

1. **Explora los componentes**: Revisa `/src/components`
2. **Lee la documentación**: Abre `CLAUDE_DESIGN.md`
3. **Prueba los ejemplos**: Navega en la app en desarrollo
4. **Personaliza**: Modifica `/src/styles/tokens.css`

## Publicar en GitHub

```bash
# Inicializar git
git init
git add .
git commit -m "Initial commit: React Design System"

# Conectar con GitHub
git remote add origin https://github.com/tu-usuario/react-design-system.git
git branch -M main
git push -u origin main
```

Luego usa la URL del repositorio con Claude Design:
```
https://github.com/tu-usuario/react-design-system
```

## Recursos

- [Documentación de Vite](https://vitejs.dev/)
- [React Docs](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)

---

¿Problemas? Abre un issue en GitHub o revisa la documentación completa en README.md
