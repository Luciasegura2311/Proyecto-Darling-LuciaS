
let filtroActual = "Todas";

let direccion = window.location.search;
if (direccion.indexOf("coleccion=") != -1) {
  filtroActual = direccion.split("coleccion=")[1];
  filtroActual = decodeURIComponent(filtroActual);
}

function mostrarFiltros() {
  let html = "";
  
  let claseTodas = "filtro";
  if (filtroActual == "Todas") {
    claseTodas = "filtro filtro-activo";
  }
  html = html + '<button class="' + claseTodas + '" onclick="cambiarFiltro(\'Todas\')">Todas</button>';
  
  for (let i = 0; i < colecciones.length; i++) {
    let nombre = colecciones[i].nombre;
    let clase = "filtro";
    if (filtroActual == nombre) {
      clase = "filtro filtro-activo";
    }
    html = html + '<button class="' + clase + '" onclick="cambiarFiltro(\'' + nombre + '\')">' + nombre + '</button>';
  }

  document.getElementById("filtros").innerHTML = html;
}

function mostrarProductos() {
  let todos = obtenerTodosLosProductos();
  let html = "";

  for (let i = 0; i < todos.length; i++) {
    
    if (filtroActual == "Todas" || todos[i].coleccion == filtroActual) {
      html = html + crearTarjeta(todos[i]);
    }
  }

  if (html == "") {
    html = '<p style="text-align:center; grid-column:1/-1; color:#888;">No hay productos en esta coleccion.</p>';
  }

  document.getElementById("listaProductos").innerHTML = html;
}

function cambiarFiltro(nombre) {
  filtroActual = nombre;
  mostrarFiltros();
  mostrarProductos();
}

mostrarFiltros();
mostrarProductos();
actualizarNumeroCarrito();
