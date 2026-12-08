# Magic Notes — versión estática

Sitio web de papelería hecho únicamente con HTML, CSS y JavaScript. No utiliza servidor, API ni base de datos.

## Archivos principales
- `index.html`: página de inicio.
- `productos.html`: catálogo, búsqueda y filtros.
- `carrito.html`: carrito y preparación de pedidos por WhatsApp.
- `servicios.html` y `cotizacion-*.html`: formularios de servicios.
- `css/styles.css`: estilos visuales.
- `js/data.js`: catálogo y precios de productos.
- `js/config.js`: número de WhatsApp.
- `js/app.js`: navegación, catálogo y carrito.
- `js/services.js`: formularios de cotización.

## Configuración
1. Abre `js/config.js` para cambiar los contactos.
2. `whatsappNumber` recibe los pedidos de productos, carrito y servicios generales: `525583080045`.
3. `flowersWhatsappNumber` recibe los pedidos de ramos y flores eternas: `525512178360`.
4. Los números deben escribirse en formato internacional, sin `+`, espacios ni guiones.
5. Abre `index.html` en un navegador o publica la carpeta en un alojamiento de sitios estáticos.

## Editar productos
Modifica el arreglo `STORE_PRODUCTS` en `js/data.js`. Cada producto contiene identificador, nombre, descripción, precio, categoría y etiquetas.

## Nota
El carrito se conserva en el almacenamiento local del navegador. Los pedidos y cotizaciones se preparan como mensajes de WhatsApp; no se guardan en una base de datos ni se procesan pagos en la página. Los archivos que se seleccionen en los formularios de servicios deben adjuntarse manualmente en WhatsApp.
