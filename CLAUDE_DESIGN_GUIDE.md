# 🤖 Cómo usar con Claude Design

## Paso 1: Publicar en GitHub

1. **Crea un nuevo repositorio en GitHub**
   - Ve a https://github.com/new
   - Nombra tu repositorio (ej: `react-design-system`)
   - Márcalo como **Público** (importante para Claude Design)
   - NO inicialices con README (ya lo tenemos)

2. **Sube el código**
   ```bash
   cd react-design-system
   git init
   git add .
   git commit -m "feat: Initial setup - React Design System optimizado para Claude Design"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/react-design-system.git
   git push -u origin main
   ```

## Paso 2: Usar con Claude Design

1. **Ve a Claude Design**
   - Abre https://claude.ai/design

2. **Proporciona la URL del repositorio**
   ```
   https://github.com/TU-USUARIO/react-design-system
   ```

3. **Claude leerá automáticamente:**
   - ✅ `CLAUDE_DESIGN.md` - Guía principal con componentes y tokens
   - ✅ `README.md` - Documentación general
   - ✅ `/src/components/` - Todos los componentes disponibles
   - ✅ `/examples/` - Ejemplos completos de implementación
   - ✅ `/src/styles/tokens.css` - Tokens de diseño

## Paso 3: Pedir diseños

### ✅ Ejemplos de prompts efectivos:

**Dashboard:**
```
Usando mi repositorio react-design-system, crea un dashboard 
para gestión de proyectos con:
- Tabla de proyectos activos
- Gráfico de progreso semanal
- Lista de tareas pendientes
```

**Landing Page:**
```
Crea una landing page para una app de fitness usando los 
componentes de mi design system. Incluye hero, features, 
testimonios y pricing.
```

**Formulario:**
```
Diseña un formulario de checkout para e-commerce con validación,
resumen del pedido y botón de pago usando mis componentes.
```

**App Completa:**
```
Construye una app de gestión de tareas estilo Trello con:
- Columnas drag & drop
- Cards de tareas
- Modal para crear/editar
Usa mi design system como base.
```

### ❌ Prompts que NO funcionan bien:

```
"Haz algo bonito"  → Muy vago
"Crea una app"     → Sin especificar qué tipo
"Mejora el diseño" → Sin referencia específica
```

## Tips para mejores resultados

### 1. Sé específico
✅ "Dashboard con 4 métricas principales, gráfico de líneas y tabla de usuarios recientes"
❌ "Dashboard bonito"

### 2. Menciona componentes cuando sea relevante
✅ "Usa Cards con shadow para cada métrica, y el Badge component para estados"
❌ "Pon las métricas en cajas"

### 3. Especifica colores usando los tokens
✅ "Usa color-primary para el botón principal y color-success para confirmaciones"
❌ "Hazlo azul y verde"

### 4. Aprovecha los ejemplos
✅ "Similar al Dashboard.tsx pero para ventas en vez de usuarios"
❌ "Un dashboard desde cero"

## Estructura de Prompt Ideal

```
[CONTEXTO]
Usando mi repositorio: https://github.com/TU-USUARIO/react-design-system

[QUÉ NECESITAS]
Crea una [tipo de página/componente]

[REQUISITOS ESPECÍFICOS]
- Feature 1
- Feature 2
- Feature 3

[COMPONENTES A USAR] (opcional)
Usa los componentes Card, Button, Input, Badge

[REFERENCIA] (opcional)
Similar al ejemplo Dashboard.tsx pero con [diferencias]
```

## Ejemplo Completo

```
Usando mi repositorio: https://github.com/TU-USUARIO/react-design-system

Crea una página de perfil de usuario para una red social profesional

Requisitos:
- Header con foto, nombre, título profesional
- Sección de estadísticas (conexiones, posts, vistas)
- Timeline de actividad reciente
- Sidebar con skills y contacto

Componentes:
- Usa Card para cada sección
- Badge para los skills
- Button para "Conectar" y "Mensaje"

Diseño:
- Layout de 2 columnas (main content + sidebar)
- Colores usando los tokens del design system
- Mobile responsive
```

## Ventajas de este approach

✅ **Consistencia**: Claude usa tus componentes y tokens exactos
✅ **Rapidez**: No necesita crear componentes desde cero
✅ **Calidad**: Los componentes ya están probados y son accesibles
✅ **Mantenibilidad**: Todo el código sigue los mismos patrones
✅ **Documentación**: Claude entiende el propósito de cada componente

## Troubleshooting

**Claude no encuentra mi repo:**
- Asegúrate que el repo sea público
- Verifica la URL (debe incluir tu usuario de GitHub)

**Claude no usa mis componentes:**
- Menciona explícitamente el repositorio al inicio
- Pide que use los componentes específicos por nombre

**El diseño no se ve como esperaba:**
- Sé más específico en los requisitos
- Referencia ejemplos existentes como base
- Especifica el layout deseado

## Siguientes Pasos

1. **Personaliza el design system**
   - Modifica colores en `/src/styles/tokens.css`
   - Ajusta espaciado y tipografía
   - Push los cambios a GitHub

2. **Agrega más componentes**
   - Copia la estructura de `Button/`
   - Actualiza `CLAUDE_DESIGN.md`
   - Push a GitHub

3. **Crea más ejemplos**
   - Agrega nuevos archivos en `/examples/`
   - Documenta patrones comunes
   - Push a GitHub

---

¿Dudas? Abre un issue en tu repositorio o consulta README.md
