# C. Domínguez — Landing Page

Sitio web estático listo para GitHub Pages.

## Configuración antes de publicar

### 1. Formulario → Google Sheets

1. Abre [Google Apps Script](https://script.google.com) y crea un nuevo proyecto.
2. Pega el siguiente código:

```js
function doPost(e) {
  const ss    = SpreadsheetApp.openById('[ID_DE_TU_HOJA]');
  const sheet = ss.getSheetByName('Leads') || ss.insertSheet('Leads');
  const data  = JSON.parse(e.postData.contents);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Fecha','Nombre','Teléfono','Servicio','Ubicación','Detalle','Estimado calculadora']);
  }
  sheet.appendRow([data.fecha, data.nombre, data.telefono, data.servicio,
                   data.ubicacion, data.detalle, data.estimado]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Reemplaza `[ID_DE_TU_HOJA]` con el ID de tu Google Sheet (en la URL entre `/d/` y `/edit`).
4. Despliega: **Implementar → Nueva implementación → Aplicación web**.
   - Ejecutar como: **Yo**
   - Acceso: **Cualquier persona**
5. Copia la URL generada.
6. Abre `js/main.js` y reemplaza `'[APPS_SCRIPT_URL]'` con esa URL.

> Mientras no configures el endpoint, el botón de envío redirige automáticamente a WhatsApp con los datos del formulario.

### 2. WhatsApp

El número ya está configurado: **+507 6631-7023**.
Si cambia, busca `50766317023` en `index.html` y `js/main.js` y reemplázalo.

### 3. Email

El correo ya está en el footer: `cesardominguez1967@gmail.com`.

### 4. Redes sociales

En `index.html`, busca el bloque comentado `<!-- REDES SOCIALES -->` y agrega tus enlaces.

### 5. Agregar fotos a la galería

1. Coloca las fotos en la carpeta `Fotos/` (o crea subcarpetas).
2. Abre `js/main.js` y agrega un objeto al arreglo `PHOTOS`:

```js
{
  src: 'Fotos/nombre-de-tu-foto.jpg',
  alt: 'Descripción de la foto para accesibilidad',
  label: 'Etiqueta visible en la galería',
  cat: 'techos'   // opciones: techos | herreria | estructuras
},
```

### 6. Publicar en GitHub Pages

1. Crea un repositorio en GitHub.
2. Sube el contenido de esta carpeta (`Cesar_Web/`) como raíz del repo.
3. Ve a **Settings → Pages → Source: main branch / root**.
4. Tu sitio quedará en `https://[usuario].github.io/[repo]/`.
5. Actualiza la etiqueta `<link rel="canonical">` en `index.html` con esa URL.

## Estructura de archivos

```
Cesar_Web/
├── index.html          — Página principal
├── css/
│   └── styles.css      — Todos los estilos
├── js/
│   ├── main.js         — Navegación, galería, lightbox, formulario
│   └── calculadoras.js — Lógica de calculadoras de proyecto
├── Logo/
│   └── Logo_Oficial_2026.png
├── Fotos/
│   ├── Proyecto 1-.../ — Fotos organizadas por proyecto
│   └── ...
└── README.md
```
