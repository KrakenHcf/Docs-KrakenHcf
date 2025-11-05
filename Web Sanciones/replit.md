# KrakenHCF - Sistema de Sanciones

## Descripción del Proyecto
Plataforma web moderna para visualizar el sistema de sanciones extendido de KrakenHCF KitMap 1.8. La aplicación replica el diseño de referencia https://mgx-tcc9w8xtmr.mgx.world con un tema oscuro, efectos de neón/glow, y navegación por pestañas.

## Stack Tecnológico
- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Express.js (servidor estático)
- **Bundler**: Vite
- **UI Components**: Shadcn/UI con Radix UI
- **Icons**: Lucide React
- **Routing**: Wouter

## Estructura del Proyecto

### Frontend (`client/src/`)
- **pages/Home.tsx**: Página principal con toda la funcionalidad
- **components/**:
  - `StaffHierarchy.tsx`: Muestra la jerarquía del staff (Trial-Helper → Owner)
  - `TabNavigation.tsx`: Sistema de pestañas sticky para navegar entre categorías
  - `CategorySection.tsx`: Sección de categoría con título e icono
  - `SanctionCard.tsx`: Tarjeta individual de sanción con infracción, castigo, duración y responsable
  - `Footer.tsx`: Footer con "Made by" y "Explore More"
  - `GradientBackground.tsx`: Fondo con gradientes animados
- **data/sanctions.ts**: Datos de todas las sanciones organizadas por sección

### Schema (`shared/schema.ts`)
- Definición de tipos TypeScript para sanciones
- Lista de rangos del staff
- Interfaces para categorías y secciones

## Características Principales

### Diseño Visual
- **Tema Oscuro**: Colores oscuros con acentos púrpura (primary) y cyan (accent)
- **Efectos de Glow**: Fondos con gradientes animados y efectos de brillo
- **Animaciones Suaves**: Transiciones en tabs y hover states
- **Responsive**: Diseño adaptable a móvil, tablet y desktop

### Navegación
- **7 Pestañas**: Chat, PVP, Juego, Seguridad, Externo, Staff, Permisos
- **Navegación Sticky**: Las pestañas permanecen visibles al hacer scroll
- **Smooth Scrolling**: Desplazamiento suave entre secciones

### Visualización de Datos
- **191 Sanciones**: Organizadas en 24+ categorías
- **Indicadores Visuales**: Las sanciones severas (bans permanentes, blacklist) tienen indicador rojo pulsante
- **Información Completa**: Cada sanción muestra infracción, castigo, duración y rango responsable
- **Iconos por Categoría**: Cada categoría tiene su propio emoji/icono identificativo

### Secciones
1. **Chat**: Flood/spam, mayúsculas, toxicidad, provocación, publicidad, contenido inapropiado, faltas de respeto, suplantación
2. **PVP**: Hacks/cheats, screenshare, hacks específicos de KitMap
3. **Juego**: Bugs, trampas en eventos, TP traps, AFK farming, stream sniping, teaming, focus, kill boosting
4. **Seguridad**: VPN/proxy, evasión de sanciones, amenazas/ataques
5. **Externo**: Conducta fuera del servidor
6. **Staff**: Abuso de permisos, inactividad, faltas de respeto, filtración, conducta en reuniones
7. **Permisos**: Resumen de permisos por rango

## Paleta de Colores (Dark Mode)
- **Background**: `240 8% 6%` - Azul muy oscuro
- **Card**: `240 8% 9%` - Ligeramente más claro que el fondo
- **Primary**: `271 81% 50%` - Púrpura vibrante
- **Accent**: `186 82% 45%` - Cyan/turquesa
- **Destructive**: `0 84% 50%` - Rojo para sanciones severas
- **Foreground**: `240 5% 95%` - Texto casi blanco
- **Muted Foreground**: `240 5% 60%` - Texto secundario

## Scripts Disponibles
- `npm run dev`: Inicia servidor de desarrollo (frontend + backend)
- `npm run build`: Compila para producción

## Notas de Desarrollo
- La aplicación usa datos estáticos (no requiere base de datos)
- Todo el contenido está en español
- Diseño inspirado en plataformas gaming/tech modernas
- Enfoque en claridad y organización de información densa
- Accesibilidad mediante data-testid para testing

## Próximas Mejoras Potenciales
- Buscador de sanciones en tiempo real
- Filtros por severidad y rango de staff
- Modo claro/oscuro toggle
- Exportación a PDF
- Panel de administración para editar sanciones
