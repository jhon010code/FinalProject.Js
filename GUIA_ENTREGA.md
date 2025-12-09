# Guía de Entrega - GitHub Classroom

## Paso 1: Aceptar la Asignación

1. Haz clic en el enlace de GitHub Classroom:
   https://classroom.github.com/a/wnYateEz

2. Acepta la asignación (se creará un repositorio automáticamente)

3. Clona el repositorio:
   ```bash
   git clone [URL-que-te-proporcione-GitHub-Classroom]
   ```

## Paso 2: Copiar tu Proyecto

Copia todos los archivos de tu proyecto actual a la carpeta del repositorio clonado.

**IMPORTANTE:** NO copies las siguientes carpetas:
- `node_modules/`
- `.next/`

Estas se generan automáticamente.

## Paso 3: Subir a GitHub

```bash
cd [nombre-del-repositorio]
git add .
git commit -m "Proyecto final: Calculadora de Préstamos completa"
git push origin main
```

## Paso 4: Desplegar en Vercel

1. Ve a https://vercel.com
2. Regístrate o inicia sesión con GitHub
3. Haz clic en "Add New Project"
4. Selecciona tu repositorio de GitHub Classroom
5. Haz clic en "Deploy"
6. Espera 2-3 minutos
7. Copia la URL de tu proyecto

## Paso 5: Actualizar README con URLs

Edita el `README.md` y agrega al final:

```markdown
## Enlaces de Entrega

- Repositorio GitHub: [tu-URL-aquí]
- Aplicación en Vercel: [tu-URL-aquí]
```

Luego actualiza GitHub:
```bash
git add README.md
git commit -m "Agregar URLs de entrega"
git push origin main
```

## Verificación Final

Antes de entregar, verifica que:

- El código está en GitHub Classroom
- El README tiene las URLs actualizadas
- La aplicación está desplegada en Vercel
- Las screenshots están incluidas
- La aplicación funciona correctamente en Vercel
- Todos los cálculos son correctos
- La tabla de amortización se muestra correctamente

## Archivos a Incluir

```
app/
  globals.css
  layout.jsx
  page.jsx
screenshots/
  calculator_view.png
  amortization_table.png
.eslintrc.json
.gitignore
next.config.js
package.json
postcss.config.js
README.md
tailwind.config.js
```

## Archivos a NO Incluir

```
node_modules/
.next/
.env.local
```

## Fecha de Entrega

**10 de Diciembre del 2025**
