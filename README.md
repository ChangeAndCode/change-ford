# Change & Code Academy - Next.js

Este es el sitio web migrado de Change & Code Academy, convertido de Svelte a Next.js.

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Configura las variables de entorno:
Crea un archivo `.env.local` con las siguientes variables:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-email@gmail.com
SMTP_PASS=tu-contraseña-de-aplicacion
```

3. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

## Características

- ✅ Migración completa de Svelte a Next.js
- ✅ Componentes React reutilizables
- ✅ Formulario de contacto funcional
- ✅ Diseño responsivo con Tailwind CSS
- ✅ Fuente Poppins integrada
- ✅ Animaciones CSS preservadas
- ✅ API routes para funcionalidad del servidor
- ✅ Navegación y routing optimizado

## Estructura del proyecto

- `src/app/` - Páginas y layouts de Next.js
- `src/components/` - Componentes React reutilizables
- `src/app/api/` - API routes
- `public/` - Archivos estáticos

## Tecnologías utilizadas

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Nodemailer