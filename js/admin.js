

// Guarda un producto nuevo cuando se hace clic en el boton.
function guardarProducto() {
  
  let nombre = document.getElementById("nombre").value;
  let coleccion = document.getElementById("coleccion").value;
  let precio = document.getElementById("precio").value;
  let precioOferta = document.getElementById("precioOferta").value;
  let imagen = document.getElementById("imagen").value;
  let descripcion = document.getElementById("descripcion").value;
  let enStock = document.getElementById("enStock").checked;
  
  if (nombre == "" || precio == "") {
    alert("Escribe al menos el nombre y el precio.");
    return;
  }
  
  if (imagen == "") {
    imagen = "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80";
  }

  let hay_Oferta = false;
  let ofertaFinal = null;
  if (precioOferta != "") {
    hay_Oferta = true;
    ofertaFinal = Number(precioOferta);
  }
  
  let nuevo = {
    nombre: nombre,
    precio: Number(precio),
    precioOferta: ofertaFinal,
    enOferta: hayOferta,
    enStock: enStock,
    coleccion: coleccion,
    imagen: imagen,
    descripcion: descripcion
  };
  
  agregarProductoAdmin(nuevo);

  alert("Producto agregado!");
  
  document.getElementById("nombre").value = "";
  document.getElementById("precio").value = "";
  document.getElementById("precioOferta").value = "";
  document.getElementById("imagen").value = "";
  document.getElementById("descripcion").value = "";
  document.getElementById("enStock").checked = true;

  mostrarLista();
}

function borrarProducto(id) {
  borrarProductoAdmin(id);
  mostrarLista();
}

function mostrarLista() {
  let todos = obtenerTodosLosProductos();
  let productosAdmin = leerProductosAdmin();
  let html = "";

  for (let i = 0; i < todos.length; i++) {
    let prod = todos[i];

    
    let esNuevo = false;
    for (let j = 0; j < productosAdmin.length; j++) {
      if (productosAdmin[j].id == prod.id) {
        esNuevo = true;
      }
    }
    
    let tag = "";
    let boton = "";
    if (esNuevo == true) {
      tag = '<span class="tag tag-nuevo">Nuevo</span>';
      boton = '<button class="borrar-admin" onclick="borrarProducto(' + prod.id + ')">Borrar</button>';
    } else {
      tag = '<span class="tag tag-base">Base</span>';
      boton = ''; 
    }

    let precio = formatoPrecio(precioFinal(prod));

    html = html +
      '<div class="admin-fila">' +
        '<img src="' + prod.imagen + '" alt="' + prod.nombre + '">' +
        '<div class="admin-fila-nombre">' + prod.nombre + tag + '</div>' +
        '<div class="admin-fila-precio">' + precio + '</div>' +
        boton +
      '</div>';
  }

  document.getElementById("listaAdmin").innerHTML = html;
}

mostrarLista();
actualizarNumeroCarrito();
