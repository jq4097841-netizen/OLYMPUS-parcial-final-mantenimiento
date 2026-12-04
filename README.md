# OLYMPUS — Tienda de camisetas de fútbol

Landing page académica para un emprendimiento de venta de camisetas de fútbol. Proyecto construido desde cero con HTML5, CSS3 y JavaScript, preparado para GitHub Pages.

## Estado
Versión inicial editable. Las imágenes, referencias, precios y datos comerciales son provisionales y deben actualizarse con la información real del emprendimiento.

## Tecnologías
- HTML5 semántico
- CSS3: Flexbox, Grid, media queries y transiciones
- JavaScript: eventos, validación y manipulación del DOM
- Google Fonts (Barlow Condensed y DM Sans)

## Funcionalidades implementadas
1. Menú móvil desplegable.
2. Filtro de camisetas por categoría.
3. Preguntas frecuentes desplegables.
4. Validación local del formulario de contacto.
5. Actualización automática del año del pie de página.

## Estructura
```text
olympus/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── img/
└── README.md
```

## Ejecutar localmente
Abre `index.html` en un navegador. Para desarrollo, también puedes utilizar la extensión Live Server de Visual Studio Code.

## Publicar en GitHub Pages
1. Crea un repositorio público en GitHub.
2. Sube el contenido de esta carpeta conservando su estructura.
3. Entra a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
6. Espera la publicación y copia la URL que GitHub Pages muestra en esa sección.

## Pendiente de personalizar
- Fotografías reales de camisetas, precios y datos comerciales.
- Nombres, equipos, referencias, tallas y precios.
- Datos de contacto y condiciones de envío.
- Integración de un canal real para recibir mensajes (el formulario actual solo valida localmente).

## Nota académica
Este proyecto no utiliza backend ni base de datos. El formulario no transmite ni almacena información. Las imágenes y datos comerciales deben reemplazarse antes de presentar el producto final.

## Integrantes
Pendiente: completar nombres reales.

## Objetivo
Presentar OLYMPUS, facilitar la exploración de camisetas y validar consultas de clientes.

## Sitio publicado
Pendiente: añadir URL real de GitHub Pages después del despliegue.

## Documentación técnica
Informe SDLC en PDF pendiente de elaboración y evidencias finales. Consultar `docs/pruebas.md` para el plan de pruebas.

## Recursos externos
Google Fonts: Barlow Condensed y DM Sans, para identidad visual y legibilidad; existen fuentes de respaldo locales. Declarar el uso de IA conforme a las reglas del docente.

### Actualización del catálogo
Galerías de FC Barcelona, Real Madrid, Liverpool FC y Paris Saint-Germain. Fotografías aportadas por el usuario; fuentes originales y permisos pendientes de documentar. Los precios de los tres nuevos clubes están pendientes de confirmación.

## Visor y contacto
Las fotos con clase `zoom-photo` se amplían en un diálogo. El contacto está configurado con el número internacional de la tienda en `whatsappNumber` de `js/script.js`. El usuario confirma el envío en WhatsApp. Selecciones y retro aún no tienen fotos.
