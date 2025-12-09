# Guía de Despliegue en Vercel

Esta guía detalla los pasos necesarios para desplegar la Calculadora de Préstamos en Vercel.

## 1. Preparación del Proyecto
Asegúrese de que el proyecto se ejecute correctamente en su entorno local:

1. Abra una terminal en la carpeta del proyecto.
2. Ejecute el comando de construcción para verificar errores:
   ```bash
   npm run build
   ```
3. Si el comando finaliza sin errores, el proyecto está listo para desplegarse.

## 2. Subir Código a GitHub
Vercel se conecta a su repositorio de GitHub para realizar el despliegue automático.

1. Cree un nuevo repositorio en GitHub (público o privado).
2. Suba los archivos de su proyecto al repositorio.

## 3. Despliegue en Vercel
1. Vaya a [vercel.com](https://vercel.com) e inicie sesión (puede usar su cuenta de GitHub).
2. En el panel de control ("Dashboard"), haga clic en el botón **"Add New..."** y seleccione **"Project"**.
3. Verá una lista de sus repositorios de GitHub. Busque el repositorio de la calculadora y haga clic en **"Import"**.
4. En la pantalla de configuración ("Configure Project"):
   - **Framework Preset**: Debería detectarse automáticamente como "Next.js".
   - **Root Directory**: Déjelo como está (`./`).
   - **Environment Variables**: No son necesarias para este proyecto.
5. Haga clic en el botón **"Deploy"**.

## 4. Finalización
Vercel iniciará el proceso de construcción. Una vez finalizado (tarda aproximadamente 1 minuto):
- Verá una pantalla de felicitación.
- Se le proporcionará una URL (dominio) donde su aplicación está en línea (ejemplo: `proyecto-final-js.vercel.app`).
- Puede compartir esta URL para que cualquiera acceda a la calculadora.

## Actualizaciones
Cualquier cambio que haga y suba a la rama principal (`main` o `master`) de su repositorio en GitHub activará automáticamente un nuevo despliegue en Vercel con los cambios actualizados.
