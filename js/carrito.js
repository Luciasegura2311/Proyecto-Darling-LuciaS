
function mostrarCarrito() {
  let carrito = leerCarrito();
  let caja = document.getElementById("carrito");

  
  if (carrito.length == 0) {
    caja.innerHTML =
      '<div class="vacio">' +
        '<h3>Tu carrito esta vacio</h3>' +
        '<p>Todavia no agregaste ninguna pieza.</p>' +
        '<a href="productos.html" class="boton boton-verde">Ir a la tienda</a>' +
      '</div>';
    return;
  }

  
  let html_Items = "";
  for (let i = 0; i < carrito.length; i++) {
    let prod = buscarProducto(carrito[i].id);
    if (prod == null) {
      continue; // por si el producto ya no existe
    }

    let cantidad = carrito[i].cantidad;
    let precioUnitario = precioFinal(prod);
    let subtotal = precioUnitario * cantidad;

    html_Items = html_Items +
      '<div class="carrito-item">' +
        '<img src="' + prod.imagen + '" alt="' + prod.nombre + '">' +
        '<div class="carrito-item-info">' +
          '<div class="col">' + prod.coleccion + '</div>' +
          '<h3>' + prod.nombre + '</h3>' +
          '<p>Precio: ' + formatoPrecio(precioUnitario) + '</p>' +
          '<div class="cantidad">' +
            '<button onclick="restar(' + prod.id + ')">-</button>' +
            '<span>' + cantidad + '</span>' +
            '<button onclick="sumar(' + prod.id + ')">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="carrito-item-precio">' +
          '<div class="subtotal">' + formatoPrecio(subtotal) + '</div>' +
          '<button class="borrar" onclick="quitar(' + prod.id + ')">Eliminar</button>' +
        '</div>' +
      '</div>';
  }

  
  let total = totalCarrito();

 
  caja.innerHTML =
    '<div class="carrito-grid">' +
      '<div>' + htmlItems + '</div>' +
      '<div class="resumen">' +
        '<h3>Resumen</h3>' +
        '<div class="resumen-linea"><span>Subtotal</span><span>' + formatoPrecio(total) + '</span></div>' +
        '<div class="resumen-linea"><span>Envio</span><span>Gratis</span></div>' +
        '<div class="resumen-total"><span>Total</span><span>' + formatoPrecio(total) + '</span></div>' +
        '<button class="boton boton-dorado boton-ancho" onclick="pagar()">Pagar</button>' +
        '<a href="productos.html" class="boton boton-borde boton-ancho" style="margin-top:10px;">Seguir comprando</a>' +
      '</div>' +
    '</div>';
}

function sumar(id) {
  let carrito = leerCarrito();
  for (let i = 0; i < carrito.length; i++) {
    if (carrito[i].id == id) {
      cambiarCantidad(id, carrito[i].cantidad + 1);
    }
  }
  mostrarCarrito();
}

function restar(id) {
  let carrito = leerCarrito();
  for (let i = 0; i < carrito.length; i++) {
    if (carrito[i].id == id) {
      cambiarCantidad(id, carrito[i].cantidad - 1);
    }
  }
  mostrarCarrito();
}

function quitar(id) {
  borrarDelCarrito(id);
  mostrarCarrito();
}

function pagar() {
  vaciarCarrito();
  window.location.href = "pago-exitoso.html";
}

mostrarCarrito();
actualizarNumeroCarrito();
