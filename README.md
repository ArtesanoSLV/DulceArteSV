# Dulce Arte · Tienda en línea

Sitio web de Dulce Arte, dulces artesanales de El Salvador. Es un sitio estático (HTML, CSS y JavaScript, sin dependencias).

## Ver en local

```
python -m http.server 8000
```

Luego abre http://localhost:8000

## Archivos

- `index.html`: estructura y textos de la página
- `styles.css`: estilos (responsivo para móvil, tableta y escritorio)
- `app.js`: catálogo de productos, filtros, pedido y envío por WhatsApp
- `assets/dulces/`: fotos de productos usadas por la página

## Cómo funciona el pedido

- El catálogo está en la lista `PRODUCTS` de `app.js` (nombre, precio, categoría, etiqueta, descripción). La foto de cada producto es `assets/dulces/<id>.webp`.
- El pedido se guarda en el navegador y se envía por WhatsApp al +503 7680-5905.
- Formas de entrega: en Quezaltepeque (gratis, en punto acordado) o a domicilio con Xpress El Salvador ($3.75). Se configuran en `SHIPPING` dentro de `app.js`.
- En computadora intenta abrir la app de escritorio de WhatsApp. Si no se abre, ofrece WhatsApp Web.
