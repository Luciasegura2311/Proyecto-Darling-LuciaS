
let direccion = window.location.search;
let nombreColeccion = "";
if (direccion.indexOf("nombre=") != -1) {
  nombreColeccion = direccion.split("nombre=")[1];
  nombreColeccion = decodeURIComponent(nombreColeccion);
}

let coleccion = null;
for (let i = 0; i < colecciones.length; i++) {
  if (colecciones[i].nombre == nombreColeccion) {
    coleccion = colecciones[i];
  }
}

if (coleccion == null) {
  document.getElementById("coleccionHero").innerHTML =
    '<div class="contenedor"><div class="coleccion-hero-texto"><h1>Coleccion no encontrada</h1></div></div>';
} else {

  document.title = coleccion.titulo + " - Darling";

  document.getElementById("coleccionHero").innerHTML =
    '<img src="' + coleccion.imagen + '" alt="' + coleccion.titulo + '">' +
    '<div class="coleccion-hero-capa"></div>' +
    '<div class="contenedor">' +
      '<div class="coleccion-hero-texto">' +
        '<h1>' + coleccion.titulo + '</h1>' +
        '<p>' + coleccion.historia + '</p>' +
      '</div>' +
    '</div>';

  let todos = obtenerTodosLosProductos();
  let html = "";
  for (let i = 0; i < todos.length; i++) {
    if (todos[i].coleccion == coleccion.nombre) {
      html = html + crearTarjeta(todos[i]);
    }
  }
  if (html == "") {
    html = '<p style="text-align:center; grid-column:1/-1; color:#888;">Esta coleccion todavia no tiene productos.</p>';
  }
  document.getElementById("productosColeccion").innerHTML = html;
}

actualizarNumeroCarrito();
