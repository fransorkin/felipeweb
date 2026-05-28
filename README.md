# Pipe Paladini — Sitio web personal

Portfolio web para Felipe Paladini Passadore. Fotografía & Cine, Barcelona.

## Cómo correrlo

```bash
npm install
npm run dev
```

Luego abrí http://localhost:5173 en el navegador.

## Para publicarlo online (gratis)

1. Creá una cuenta en [Vercel](https://vercel.com) o [Netlify](https://netlify.com)
2. Subí la carpeta a un repositorio de GitHub
3. Conectá el repositorio con Vercel/Netlify
4. Se despliega automáticamente con cada cambio

## Estructura

```
felipeph/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / .css
│   │   ├── Hero.jsx / .css
│   │   ├── Photography.jsx / .css
│   │   ├── Cine.jsx / .css
│   │   └── Contact.jsx / .css
│   ├── data/
│   │   └── projects.js   ← acá se editan los proyectos
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Para actualizar proyectos

Editá el archivo `src/data/projects.js` y cambiá las URLs de imágenes y los títulos.
