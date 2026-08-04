# CV — Jhon Edwin Olivera Duarte

CV interactivo construido con **React + Vite + Tailwind CSS**, con estética
de terminal/dev (tema oscuro, acentos rojo y cian) y los proyectos
presentados como un `git log`.

## Correr en local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

## Subir a GitHub

```bash
git init
git add .
git commit -m "feat: cv inicial"
git branch -M main
git remote add origin https://github.com/JhonOlivera/cv-jhon-olivera.git
git push -u origin main
```

(Crea antes el repositorio vacío en GitHub con ese nombre, o cambia la URL
del remoto por el nombre que prefieras.)

## Desplegar en Vercel

1. Entra a vercel.com e inicia sesión con tu cuenta de GitHub.
2. "Add New... -> Project" y selecciona el repo `cv-jhon-olivera`.
3. Vercel detecta automáticamente que es un proyecto Vite -- no necesitas
   cambiar ninguna configuración (Build Command: `npm run build`,
   Output Directory: `dist`).
4. Clic en Deploy. En un par de minutos tendrás tu URL pública
   (algo como `cv-jhon-olivera.vercel.app`).

## Editar contenido

Todo el contenido (proyectos, stack, texto del hero) está en
`src/App.jsx`, organizado en arrays al inicio del archivo (`STACK`,
`COMMITS`) para que sea fácil agregar o modificar sin tocar el diseño.
