# Banco Escolar

Banca móvil de práctica para clase: registro de cuentas por el administrador, transferencias, pago de servicios, avisos, comprobantes y panel de administración. Los datos se comparten entre todos los celulares.

## Contenido
- `public/index.html`: la app.
- `netlify/functions/api.mjs`: guarda las cuentas en Netlify Blobs y las comparte entre dispositivos.
- `netlify.toml`, `package.json`, `.gitignore`: configuración.

## 1. Subir a GitHub
1. Descomprime el zip. Debe quedar `README.md`, `netlify.toml`, `package.json`, la carpeta `public` y la carpeta `netlify`.
2. En github.com pulsa New repository, ponle de nombre `banco-escolar`, elige **Private** y pulsa Create repository.
3. En la página del repositorio pulsa "uploading an existing file", arrastra todo el contenido de la carpeta (archivos y las carpetas `public` y `netlify`) y pulsa Commit changes.
4. Comprueba que en el repositorio existan `public/index.html` y `netlify/functions/api.mjs`.

Con git en la terminal, dentro de la carpeta:
```
git init
git add .
git commit -m "Banco Escolar"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/banco-escolar.git
git push -u origin main
```

## 2. Publicar en Netlify
1. En netlify.com: Add new site, Import an existing project, GitHub, elige `banco-escolar`.
2. Netlify lee `netlify.toml` solo. Pulsa Deploy.
3. En Site configuration, Environment variables, crea `ADMIN_PASSWORD` con la clave de administrador que quieras (si no existe, se usa una clave por defecto que está escrita en el código). Después haz Deploys, Trigger deploy.
4. Abre la dirección del sitio, entra a "Acceso administrador" con tu clave y crea las cuentas de tus alumnos. La contraseña inicial de toda cuenta nueva es `0000` y cada alumno debe cambiarla al entrar.
5. Comparte la dirección con los alumnos. En el celular pueden usar "Agregar a pantalla de inicio".

## Cómo se sincroniza
Los cambios propios se guardan al instante. Cada celular revisa cada 15 segundos, solo con la app abierta, si hubo cambios de otros.

## Importante
- Usa un repositorio privado: así nadie ve el código del servidor.
- Es una demostración educativa. La lógica de saldos corre en el navegador de cada alumno, así que alguien con conocimientos técnicos podría alterar su saldo. La clave de administrador sí se valida en el servidor.
- Para borrar todos los datos, elimina el sitio en Netlify o borra el almacén "banco" en Blobs.
