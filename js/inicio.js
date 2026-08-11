
let todos = obtenerTodosLosProductos();
let htmlDestacados = "";
let contador = 0;

for (let i = 0; i < todos.length; i++) {
  if (todos[i].enStock == true && contador < 4) {
    htmlDestacados = htmlDestacados + crearTarjeta(todos[i]);
    contador = contador + 1;
  }
}
document.getElementById("destacados").innerHTML = htmlDestacados;

let htmlColecciones = "";
for (let i = 0; i < colecciones.length; i++) {
  let c = colecciones[i];
  htmlColecciones = htmlColecciones +
    '<a class="coleccion" href="coleccion.html?nombre=' + c.nombre + '">' +
      '<img src="' + c.imagen + '" alt="' + c.titulo + '">' +
      '<div class="coleccion-capa"></div>' +
      '<div class="coleccion-texto">' +
        '<h3>' + c.titulo + '</h3>' +
        '<p>' + c.descripcion + '</p>' +
        '<span class="ver-mas">Ver coleccion &rarr;</span>' +
      '</div>' +
    '</a>';
}
document.getElementById("coleccionesHome").innerHTML = htmlColecciones;

let htmlTestimonios = "";
for (let i = 0; i < testimonios.length; i++) {
  let t = testimonios[i];
  htmlTestimonios = htmlTestimonios +
    '<div class="testimonio">' +
      '<div class="estrellas">&#9733;&#9733;&#9733;&#9733;&#9733;</div>' +
      '<p class="frase">"' + t.texto + '"</p>' +
      '<div class="autor">' + t.nombre + '</div>' +
      '<div class="ciudad">' + t.ciudad + '</div>' +
    '</div>';
}
document.getElementById("testimonios").innerHTML = htmlTestimonios;

actualizarNumeroCarrito();
