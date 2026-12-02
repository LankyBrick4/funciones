# Funciona!

Plataforma educativa con elementos de juego para aprender funciones matemáticas (React + Vite + TypeScript estricto + React Router + Lucide).
No necesita servidores, claves ni servicios externos. El progreso se guarda en `localStorage`; el login/registro es solo una demostración.

## Comandos
- Instalar dependencias: `npm install`
- Desarrollo: `npm run dev` (http://localhost:5173)
- Comprobar tipos: `npm run typecheck`
- Compilación de producción: `npm run build` (salida en `dist/`) y `npm run preview` para probarla
- Generar el ZIP: `zip -r funciona.zip . -x "node_modules/*" "dist/*" "*.log"`

## Estructura
`src/types` · `src/data` (lecciones, propiedades, teoremas, juegos, recursos) · `src/utils` · `src/context` (progreso, sesión demo) · `src/services/auth.ts` (punto de conexión a un backend real) · `src/components` · `src/pages` · `src/styles`
