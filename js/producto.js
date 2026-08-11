
let direccion = window.location.search;
let id = "";
if (direccion.indexOf("id=") != -1) {
  id = direccion.split("id=")[1];
}

let prod = buscarProducto(id);

if (prod == null) {
  document.getElementById("detalle").innerHTML =
    '<div class="vacio"><h3>Producto no encontrado</h3>' +
    '<p>El producto que buscas no existe.</p>' +
    '<a href="productos.html" class="boton boton-verde">Volver a la tienda</a></div>';
} else {
  
  document.title = prod.nombre + " - Darling";
  document.getElementById("miga").textContent = prod.nombre;
  
  let precio = "";
  if (prod.enOferta == true && prod.precioOferta != null) {
    precio = '<span class="precio-tachado">' + formatoPrecio(prod.precio) + '</span>' +
             '<span class="precio-oferta">' + formatoPrecio(prod.precioOferta) + '</span>';
  } else {
    precio = formatoPrecio(prod.precio);
  }

  let stockTexto = "";
  if (prod.enStock == true) {
    stockTexto = '<span class="stock-si">En stock</span>';
  } else {
    stockTexto = '<span class="stock-no">Agotado</span>';
  }

  let boton = "";
  if (prod.enStock == true) {
    boton = '<button class="boton boton-dorado boton-ancho" onclick="agregarAlCarrito(' + prod.id + ')">Agregar al carrito</button>';
  } else {
    boton = '<button class="boton boton-desactivado boton-ancho" disabled>Producto agotado</button>';
  }

  document.getElementById("detalle").innerHTML =
    '<div class="detalle">' +
      '<div class="detalle-imagen">' +
        '<img src="' + prod.imagen + '" alt="' + prod.nombre + '">' +
      '</div>' +
      '<div class="detalle-info">' +
        '<p class="arriba">' + prod.coleccion + '</p>' +
        '<h1>' + prod.nombre + '</h1>' +
        '<div class="detalle-precio">' + precio + '</div>' +
        '<p class="detalle-desc">' + prod.descripcion + '</p>' +
        '<div class="detalle-datos">' +
          '<div><span>Coleccion</span><span>' + prod.coleccion + '</span></div>' +
          '<div><span>Material</span><span>Oro de 18k</span></div>' +
          '<div><span>Disponibilidad</span>' + stockTexto + '</div>' +
        '</div>' +
        boton +
      '</div>' +
    '</div>';

  
  let todos = obtenerTodosLosProductos();
  let html = "";
  let contador = 0;
  for (let i = 0; i < todos.length; i++) {
    
    if (todos[i].coleccion == prod.coleccion && todos[i].id != prod.id && contador < 4) {
      html = html + crearTarjeta(todos[i]);
      contador = contador + 1;
    }
  }

  if (html != "") {
    document.getElementById("relacionados").innerHTML = html;
    document.getElementById("seccionRelacionados").style.display = "block";
  }
}

actualizarNumeroCarrito();
