# Kevin Barzola — Dashboard

![Angular](https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-12-F69220?logo=pnpm&logoColor=white)

> Última actualización: **Octubre 2026** (proyecto en desarrollo — layout de dashboard con sidebar, top bar y lazy routing)

Dashboard construido con **Angular 22** (standalone components) y **TailwindCSS v4**. Diseño de layout con barra lateral fija, top bar, enrutamiento con lazy load y página de inicio con tarjetas de métricas y actividad reciente.

![Kevin Barzola — Dashboard](https://github.com/Kevin-Steven/dashboard/blob/5d913a1468343d834c28d0b24c86283442cf6eb9/public/mockup/dashboard.png)

---

## Stack Tecnológico

| Capa | Tecnología | Detalle |
|---|---|---|
| **Framework** | Angular 22 | Standalone components, signals, nuevo control flow (`@if`, `@for`, `@switch`) |
| **Router** | Angular Router | Lazy `loadComponent`, rutas hijas con layout anidado |
| **Estilos** | TailwindCSS v4 | Configuración via PostCSS (`@tailwindcss/postcss`) — sin `tailwind.config.*` |
| **Lenguaje** | TypeScript 6.0 | Strict mode |
| **Package manager** | pnpm 12 | Lockfile `pnpm-lock.yaml`, config en `pnpm-workspace.yaml` |
| **Iconografía** | Heroicons | SVG inline (`h-5 w-5`) |

---

## Requisitos

- **Node.js** (recomendado LTS)
- **pnpm** (`npm install -g pnpm` o Corepack)

---

## Guía de Instalación

### 1) Instalar dependencias

```bash
pnpm install
```

### 2) Entorno de desarrollo

```bash
pnpm start            # http://localhost:4200
```

### 3) Build de producción

```bash
pnpm build            # Output en dist/
```

---

## Arquitectura

### Estructura de Carpetas

```text
dashboard/
├── public/
│   └── mockup/                       # Capturas del proyecto
├── src/
│   ├── app/
│   │   ├── app.ts                    # Componente raíz (standalone)
│   │   ├── app.html                  # Plantilla raíz (router-outlet)
│   │   ├── app.config.ts             # Providers (router, zone, etc.)
│   │   ├── app.routes.ts             # Rutas raíz (lazy load a dashboard)
│   │   └── dashboard/
│   │       ├── components/
│   │       │   ├── menu-lateral/     # Sidebar del dashboard
│   │       │   │   ├── menu-lateral.html
│   │       │   │   ├── menu-lateral.ts
│   │       │   │   ├── opciones-menu/   # Items del menú lateral
│   │       │   ├── top-bar/             # Barra superior
│   │       │   └── marca-menu/          # Logo/marca en el sidebar
│   │       └── pages/
│   │           ├── dashboard-page/      # Layout: sidebar + top-bar + router-outlet hijos
│   │           └── prueba-page/         # Página 'Inicio' (cards, actividad, panel)
│   ├── styles.css                   # Tailwind v4 (@import "tailwindcss")
│   └── main.ts                      # Bootstrap de la app
├── .postcssrc.json                  # Config PostCSS (@tailwindcss/postcss)
├── angular.json
├── package.json
├── pnpm-lock.yaml                   # Lockfile de pnpm
├── pnpm-workspace.yaml              # Config de pnpm (allowBuilds, overrides)
└── tsconfig.json
```

### Principios de Implementación

| Principio | Implementación |
|---|---|
| **Standalone components** | Sin NgModules — todas las páginas y componentes son standalone |
| **Lazy loading** | `loadComponent` en todas las rutas — código bajo demanda |
| **Layout anidado** | `dashboard-page` como layout con `<router-outlet>` para páginas hijas |
| **Sidebar fijo** | `sticky top-0 h-screen overflow-y-auto` — scroll independiente del contenido |
| **Área de contenido** | `flex-1 overflow-y-auto` — evita que el sidebar crezca con el contenido |
| **TailwindCSS v4** | Config via PostCSS, sin `tailwind.config.*` — estilos globales con `@import "tailwindcss"` |
| **Iconografía** | Heroicons SVG inline con tamaño consistente `h-5 w-5` |

---

## Rutas

| Ruta | Descripción |
|------|-------------|
| `""` | Raíz — carga perezosamente `dashboard-page` como layout |
| `inicio` | Página principal (cards de métricas, actividad reciente) |
| `**` | Redirige a `inicio` |

> **Nota:** Existen enlaces en el menú para `team`, `projects`, `calendar`, `documents`, `reports`. Estas rutas aún no están creadas y redirigen a `inicio`.

---

## TailwindCSS v4

Configuración PostCSS en `.postcssrc.json`:

```json
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}
```

Estilos globales en `src/styles.css`:

```css
@import "tailwindcss";
```

No es obligatorio `tailwind.config.*` a menos que se requiera personalización avanzada.

---

## Convenciones de UI

- Colores base del layout: `#020512` en contenedor y sección principal
- Sidebar fijo a `100vh` con scroll propio
- Área de contenido gestiona el scroll con `flex-1 overflow-y-auto`
- Iconos de Heroicons con tamaño consistente `h-5 w-5`

---

## Próximos pasos (Roadmap)

- Crear páginas hijas para `team`, `projects`, `calendar`, `documents`, `reports`
- Añadir ESLint/formatters y tareas CI
- Implementar estados reales (servicios, señales o store) para tarjetas/actividad
- Añadir testing de componentes críticos

---

## Comandos

| Comando | Acción |
|---|---|
| `pnpm start` | Servidor de desarrollo en `http://localhost:4200` |
| `pnpm build` | Build de producción a `dist/` |
| `pnpm test` | Tests unitarios (Karma + Jasmine) |

---

## Cómo contribuir

1. Crear una rama de feature
2. Realizar cambios con commits descriptivos
3. Abrir PR con descripción clara y capturas si aplica

---

## Contacto

- Email: `kbarzolav.istjba@gmail.com`
- GitHub: https://github.com/Kevin-Steven
- LinkedIn: https://www.linkedin.com/in/kevin-steven/


---

## Licencia

Uso interno/educativo mientras el proyecto está en desarrollo.
