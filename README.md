# Proyecto: Dashboard (Angular 20 + TailwindCSS v4)

Este es un proyecto en desarrollo construido con Angular 20 (standalone components) y TailwindCSS v4. Se está diseñando un layout de dashboard con barra lateral, top bar, enrutamiento con lazy load y una página de inicio con tarjetas de métricas y actividad reciente.

![Kevin Barzola — Dashboard][[(https://github.com/Kevin-Steven/kevin-barzola-portfolio/blob/d08da3e425ea11c65b8004b5dc425d5fb3aa6b77/public/assets/mockup/hero.png](https://github.com/Kevin-Steven/dashboard/tree/698da2631f36d56f52a7282ddaaf0b3747d26915/public/mockup)](https://github.com/Kevin-Steven/kevin-barzola-portfolio/blob/d7ebd435e1b99bfec88389ea5b3b6fe4a4813c88/public/assets/works/dashboard-practice.webp)](https://github.com/Kevin-Steven/dashboard/blob/698da2631f36d56f52a7282ddaaf0b3747d26915/public/mockup/dashboard-practice.webp)


## Tech stack

- Angular 20 (`@angular/* 20.1.x`)
- TypeScript 5.8
- TailwindCSS v4 (`@tailwindcss/postcss` + `postcss`)
- Router standalone con `loadComponent`
- Iconografía: [Heroicons](https://heroicons.com/) (SVG inline)

## Scripts útiles

```bash
# desarrollo
npm start

# build producción
npm run build

# pruebas unitarias
npm test
```

## Estructura principal

```
src/
  app/
    app.ts                 # Componente raíz (standalone)
    app.html               # Plantilla raíz (router-outlet)
    app.config.ts          # Providers (router, zone, etc.)
    app.routes.ts          # Rutas raíz (lazy load a dashboard)

    dashboard/
      components/
        menu-lateral/
          menu-lateral.html
          menu-lateral.ts
          opciones-menu/
            opciones-menu.html
            opciones-menu.ts
          top-bar/
            top-bar.html
            top-bar.ts
          marca-menu/
            marca-menu.html
            marca-menu.ts

      pages/
        dashboard-page/
          dashboard-page.html   # Layout: sidebar + top-bar + router-outlet hijos
          dashboard-page.ts
        prueba-page/
          prueba-page.html      # Página 'Inicio' (cards, actividad, panel)
          prueba-page.ts

  styles.css               # Tailwind v4 (@import "tailwindcss")
```

## Enrutamiento actual

- `""` (raíz): carga perezosamente `dashboard-page` como layout
- Hijas del layout:
  - `inicio`: página principal (contenido de ejemplo)
  - `**`: redirige a `inicio`

Nota: existen enlaces en el menú para `team`, `projects`, `calendar`, `documents`, `reports`. Si se desea, se pueden crear estas rutas y páginas hijas para que no redirijan a `inicio`.

## TailwindCSS v4

- Configuración PostCSS en `.postcssrc.json`:

```json
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}
```

- Estilos globales en `src/styles.css`:

```css
@import "tailwindcss";
```

No es obligatorio `tailwind.config.*` a menos que se requiera personalización avanzada.

## Convenciones de UI

- Colores base del layout: `#020512` en contenedor y sección principal.
- El sidebar se mantiene fijo a `100vh` con scroll propio (clases `sticky top-0 h-screen overflow-y-auto`).
- El área de contenido gestiona el scroll con `flex-1 overflow-y-auto` para evitar que crezca el sidebar.
- Iconos de Heroicons con tamaño consistente `h-5 w-5`.

## Próximos pasos (Roadmap)

- Crear páginas hijas para `team`, `projects`, `calendar`, `documents`, `reports`.
- Añadir ESLint/formatters y tareas CI.
- Implementar estados reales (servicios, señales o store) para tarjetas/actividad.
- Añadir testing de componentes críticos.

## Cómo contribuir

1. Crear una rama de feature
2. Realizar cambios con commits descriptivos
3. Abrir PR con descripción clara y capturas si aplica

## Licencia

Uso interno/educativo mientras el proyecto está en desarrollo.
