# Joyería Darling 

Sitio web funcional de una joyería de lujo llamada **Darling**, construido con
HTML5, CSS y JavaScript puro (sin frameworks ni librerías). El catálogo de
productos y el carrito de compras viven en `localStorage`, por lo que no
utiliza ningún servidor ni backend.

## Estructura del proyecto

ProyectoDarling/
│
├── index.html            → Homepage (hero, destacados, colecciones, testimonios)
├── productos.html        → Product Listing (grid de productos + filtros)
├── colecciones.html      → Collection Listing (grid de colecciones)
├── coleccion.html        → Collection Details (bonus: historia + productos)
├── producto.html         → Product Details (detalle + "You may also like")
├── carrito.html          → Checkout / Carrito
├── pago-exitoso.html     → Payment Success (confirmación de compra)
├── nosotros.html         → About Us
├── contacto.html         → Contact Us (bonus)
├── admin.html            → Panel de administración (agregar productos)
│
├── css/
│   └── Diseno.css        → Todos los estilos del sitio
│
└── js/
    ├── datos.js          → Catálogo base de productos, colecciones y testimonios
    ├── tienda.js         → Funciones compartidas (carrito, localStorage, tarjetas)
    ├── inicio.js         → Código de la homepage
    ├── productos.js      → Código del listado de productos y filtros
    ├── colecciones.js    → Código del grid de colecciones
    ├── coleccion.js      → Código del detalle de una colección
    ├── producto.js       → Código del detalle de un producto
    ├── carrito.js        → Código del carrito
    └── admin.js          → Código del panel de administración

## Cómo agregar productos

Hay dos formas de agregar productos al catálogo:

### 1. Desde el panel de administración (recomendado)

1. Abre `admin.html` (o haz clic en **Admin** en el menú del sitio).
2. Llena el formulario **Nuevo producto**:
   - **Nombre** y **Precio** son obligatorios.
   - **Precio de oferta** es opcional. Si lo llenas, el producto aparece en
     oferta con el precio viejo tachado.
   - **URL de la imagen** es opcional (si la dejas vacía se usa una por defecto).
   - Puedes marcar o desmarcar **Hay stock disponible**.
3. Haz clic en **Agregar producto**.

El producto nuevo se guarda en `localStorage` y aparece automáticamente en todo
el sitio (inicio, listado, colecciones) sin tener que modificar el HTML.

### 2. Editando el código base

Los productos base están en `js/datos.js`, dentro del arreglo `productos`.
Para agregar uno nuevo, copia un objeto y cambia sus valores:

```javascript
{
  id: 13,                          // un id que no se repita
  nombre: "Aurora Diamond Ring",
  precio: 120.00,
  precioOferta: 95.00,             // null si no está en oferta
  enOferta: true,
  enStock: true,
  coleccion: "Summer",             // Summer, Eternal, Minimal o Heritage
  imagen: "https://...",
  descripcion: "Descripción de la pieza..."
}
```

Todo el catálogo del sitio se genera desde este arreglo con JavaScript: el HTML
de las tarjetas **no** está escrito a mano.

## Cómo funciona el carrito

- El carrito se guarda en `localStorage`, así que si se recarga la página los
  productos siguen ahí.
- El ícono del carrito en el header muestra la cantidad de ítems.
- Un producto **sin stock** no se puede agregar al carrito.
- Si un producto está en oferta, en el carrito se usa el **precio de oferta**.
- Al hacer clic en **Pagar**, el carrito se vacía y te lleva a la pantalla de
  compra confirmada (`pago-exitoso.html`).

## Vistas incluidas

**Vistas requeridas:** Homepage, Product Listing, Collection Listing,
Product Details, Carrito, Payment Success y About Us.

**Vistas bonus:** Collection Details y Contact Us.

