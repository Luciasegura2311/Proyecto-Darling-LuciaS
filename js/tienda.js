
function leerProductosAdmin() {
  let texto = localStorage.getItem("productosAdmin");
  if (texto == null) {
    return [];
  }
  return JSON.parse(texto);
}

function obtenerTodosLosProductos() {
  let adminProds = leerProductosAdmin();
  let todos = productos.concat(adminProds);
  return todos;
}

function buscarProducto(id) {
  let todos = obtenerTodosLosProductos();
  for (let i = 0; i < todos.length; i++) {
    if (todos[i].id == id) {
      return todos[i];
    }
  }
  return null;
}

function precioFinal(prod) {
  if (prod.enOferta == true && prod.precioOferta != null) {
    return prod.precioOferta;
  }
  return prod.precio;
}

function agregarProductoAdmin(nuevo) {
  let adminProds = leerProductosAdmin();

  
  let todos = obtenerTodosLosProductos();
  let maxId = 0;
  for (let i = 0; i < todos.length; i++) {
    if (todos[i].id > maxId) {
      maxId = todos[i].id;
    }
  }
  nuevo.id = maxId + 1;

  adminProds.push(nuevo);
  localStorage.setItem("productosAdmin", JSON.stringify(adminProds));
}

function borrarProductoAdmin(id) {
  let adminProds = leerProductosAdmin();
  let nuevos = [];
  for (let i = 0; i < adminProds.length; i++) {
    if (adminProds[i].id != id) {
      nuevos.push(adminProds[i]);
    }
  }
  localStorage.setItem("productosAdmin", JSON.stringify(nuevos));
}

function leerCarrito() {
  let texto = localStorage.getItem("carrito");
  if (texto == null) {
    return [];
  }
  return JSON.parse(texto);
}

function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarAlCarrito(id) {
  let prod = buscarProducto(id);
  if (prod == null) {
    return;
  }
  if (prod.enStock == false) {
    alert("Este producto esta agotado.");
    return;
  }

  let carrito = leerCarrito();

  let encontrado = false;
  for (let i = 0; i < carrito.length; i++) {
    if (carrito[i].id == id) {
      carrito[i].cantidad = carrito[i].cantidad + 1;
      encontrado = true;
    }
  }
  if (encontrado == false) {
    carrito.push({ id: Number(id), cantidad: 1 });
  }

  guardarCarrito(carrito);
  actualizarNumeroCarrito();
  alert(prod.nombre + " se agrego al carrito.");
}

function cambiarCantidad(id, cantidad) {
  let carrito = leerCarrito();
  let nuevos = [];
  for (let i = 0; i < carrito.length; i++) {
    if (carrito[i].id == id) {
      if (cantidad > 0) {
        carrito[i].cantidad = cantidad;
        nuevos.push(carrito[i]);
      }
      
    } else {
      nuevos.push(carrito[i]);
    }
  }
  guardarCarrito(nuevos);
  actualizarNumeroCarrito();
}

function borrarDelCarrito(id) {
  let carrito = leerCarrito();
  let nuevos = [];
  for (let i = 0; i < carrito.length; i++) {
    if (carrito[i].id != id) {
      nuevos.push(carrito[i]);
    }
  }
  guardarCarrito(nuevos);
  actualizarNumeroCarrito();
}

function vaciarCarrito() {
  localStorage.removeItem("carrito");
  actualizarNumeroCarrito();
}

function contarCarrito() {
  let carrito = leerCarrito();
  let total = 0;
  for (let i = 0; i < carrito.length; i++) {
    total = total + carrito[i].cantidad;
  }
  return total;
}

function totalCarrito() {
  let carrito = leerCarrito();
  let total = 0;
  for (let i = 0; i < carrito.length; i++) {
    let prod = buscarProducto(carrito[i].id);
    if (prod != null) {
      total = total + precioFinal(prod) * carrito[i].cantidad;
    }
  }
  return total;
}

function formatoPrecio(numero) {
  return "$" + numero.toFixed(2);
}

function actualizarNumeroCarrito() {
  let span = document.getElementById("numeroCarrito");
  if (span != null) {
    let total = contarCarrito();
    span.textContent = total;
    if (total > 0) {
      span.style.display = "flex";
    } else {
      span.style.display = "none";
    }
  }
}

function crearTarjeta(prod) {
  
  let etiqueta = "";
  if (prod.enStock == false) {
    etiqueta = '<span class="etiqueta etiqueta-agotado">Agotado</span>';
  } else if (prod.enOferta == true) {
    etiqueta = '<span class="etiqueta etiqueta-oferta">Oferta</span>';
  }

  let precio = "";
  if (prod.enOferta == true && prod.precioOferta != null) {
    precio = '<span class="precio-tachado">' + formatoPrecio(prod.precio) + '</span>' +
             '<span class="precio-oferta">' + formatoPrecio(prod.precioOferta) + '</span>';
  } else {
    precio = formatoPrecio(prod.precio);
  }
  
  let boton = "";
  if (prod.enStock == true) {
    boton = '<button class="boton boton-verde" onclick="agregarAlCarrito(' + prod.id + ')">Agregar</button>';
  } else {
    boton = '<button class="boton boton-desactivado" disabled>Agotado</button>';
  }

  let html =
    '<div class="tarjeta">' +
      '<div class="tarjeta-imagen">' +
        etiqueta +
        '<a href="producto.html?id=' + prod.id + '">' +
          '<img src="' + prod.imagen + '" alt="' + prod.nombre + '">' +
        '</a>' +
      '</div>' +
      '<div class="tarjeta-cuerpo">' +
        '<div class="tarjeta-coleccion">' + prod.coleccion + '</div>' +
        '<h3 class="tarjeta-nombre">' + prod.nombre + '</h3>' +
        '<div class="tarjeta-precio">' + precio + '</div>' +
        '<div class="tarjeta-botones">' +
          '<a href="producto.html?id=' + prod.id + '" class="boton boton-borde">Ver</a>' +
          boton +
        '</div>' +
      '</div>' +
    '</div>';

  return html;
}

function abrirMenu() {
  let menu = document.getElementById("menuNav");
  if (menu.className.indexOf("abierto") == -1) {
    menu.className = menu.className + " abierto";
  } else {
    menu.className = menu.className.replace(" abierto", "");
  }
}
