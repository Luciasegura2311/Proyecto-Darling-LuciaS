
let html = "";

for (let i = 0; i < colecciones.length; i++) {
  let c = colecciones[i];

  let todos = obtenerTodosLosProductos();
  let cuantos = 0;
  for (let j = 0; j < todos.length; j++) {
    if (todos[j].coleccion == c.nombre) {
      cuantos = cuantos + 1;
    }
  }

  html = html +
    '<a class="coleccion" href="coleccion.html?nombre=' + c.nombre + '">' +
      '<img src="' + c.imagen + '" alt="' + c.titulo + '">' +
      '<div class="coleccion-capa"></div>' +
      '<div class="coleccion-texto">' +
        '<h3>' + c.titulo + '</h3>' +
        '<p>' + c.descripcion + '</p>' +
        '<span class="ver-mas">Ver ' + cuantos + ' piezas &rarr;</span>' +
      '</div>' +
    '</a>';
}

document.getElementById("listaColecciones").innerHTML = html;

actualizarNumeroCarrito();
