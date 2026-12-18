# Facundo Maciel · Portfolio

Portfolio personal de **Facundo Maciel**, desarrollador full stack.

🔗 **[portfoliofcm.vercel.app](https://portfoliofcm.vercel.app)**

![Vista previa del portfolio](public/og-image.png)

## Características

- Diseño oscuro y minimalista con detalles de estética HUD/gamer.
- **Modo claro y oscuro**: respeta la preferencia del sistema y recuerda la elección.
- **Español e inglés**: detecta el idioma del navegador y recuerda la elección.
- **Totalmente responsive**, de celular a escritorio.
- **Widget de clima en tiempo real** ([Open-Meteo](https://open-meteo.com/)), sin pedir permisos al cargar.
- Optimizado: fuentes self-hosted y precargadas, sin efectos costosos al hacer scroll, caché de larga duración para los assets y vista previa (Open Graph) al compartir el link.

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- Deploy en [Vercel](https://vercel.com/)

## Desarrollo

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # build de producción en dist/
npm run preview   # sirve el build localmente
npm run lint      # ESLint
npm run format    # Prettier
```

## Editar el contenido

Todo el contenido vive en dos lugares, separado del diseño:

| Archivo | Qué contiene |
| --- | --- |
| [`src/data/profile.ts`](src/data/profile.ts) | Datos que no dependen del idioma: nombre, email, redes, URL del sitio, ciudad base y años de inicio (la experiencia se calcula sola). |
| [`src/i18n/es.ts`](src/i18n/es.ts) / [`src/i18n/en.ts`](src/i18n/en.ts) | Todos los textos en cada idioma: bio, skills, proyectos, experiencia, formación, etc. TypeScript avisa si falta un texto en alguno de los dos. |

El título y la descripción de `index.html` (incluidas las etiquetas Open Graph) se completan al compilar a partir de `es.ts` y `profile.ts`.

La paleta de colores de ambos temas está en [`src/styles/index.css`](src/styles/index.css).

## Estructura

```
src/
├── components/     # Secciones del sitio (Hero, About, Skills, Projects, ...)
│   └── ui/         # Componentes reutilizables (Section, Tag, TechIcons)
├── data/           # Datos del perfil
├── hooks/          # Ubicación y clima
├── i18n/           # Traducciones y preferencias (idioma y tema)
├── services/       # Cliente de Open-Meteo
└── styles/         # Tema y estilos globales
```

## Créditos

- Fuentes: [Space Grotesk](https://github.com/floriankarsten/space-grotesk) y [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) (SIL Open Font License, ver `public/fonts/`).
- Íconos de tecnologías: [Simple Icons](https://simpleicons.org/) (CC0).
