# Kevin Barzola — Dashboard

![Angular](https://img.shields.io/badge/Angular-20-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

> Última actualización: **Agosto 2026** (proyecto en desarrollo — layout de dashboard con sidebar, top bar y lazy routing)

Dashboard construido con **Angular 20** (standalone components) y **TailwindCSS v4**. Diseño de layout con barra lateral fija, top bar, enrutamiento con lazy load y página de inicio con tarjetas de métricas y actividad reciente.

![Kevin Barzola — Dashboard](https://github.com/Kevin-Steven/dashboard/blob/7513741ad4f303af9f3d260b20d1f8dab65d8669/public/mockup/dashboard-practice.webp)

---

## Stack Tecnológico

| Capa | Tecnología | Detalle |
|---|---|---|
| **Framework** | Angular 20 | Standalone components, signals, nuevo control flow (`@if`, `@for`, `@switch`) |
| **Router** | Angular Router | Lazy `loadComponent`, rutas hijas con layout anidado |
| **Estilos** | TailwindCSS v4 | Configuración via PostCSS (`@tailwindcss/postcss`) — sin `tailwind.config.*` |
| **Lenguaje** | TypeScript 5.8 | Strict mode |
| **Iconografía** | Heroicons | SVG inline (`h-5 w-5`) |

---

## Requisitos

- **Node.js** (recomendado LTS)
- **npm**

---

## Guía de Instalación

### 1) Instalar dependencias

```bash
npm install
```

### 2) Entorno de desarrollo

```bash
npm start             # http://localhost:4200
```

### 3) Build de producción

```bash
npm run build         # Output en dist/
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
| `npm start` | Servidor de desarrollo en `http://localhost:4200` |
| `npm run build` | Build de producción a `dist/` |
| `npm test` | Tests unitarios |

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
- WhatsApp: [+593 99 370 2610](https://wa.me/593993702610)

---

## Licencia

Uso interno/educativo mientras el proyecto está en desarrollo.
