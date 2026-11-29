// Clasificación de escuderías y colores por escudería. Los datos (var ESCUDERIAS) están en srs-data.js.

// Escudería de un mánager (por su nombre en SRS.pilotos), o null si no está en ninguna.
function escuderiaDe(nombreManager) {
  for (var i = 0; i < ESCUDERIAS.length; i++) {
    if (ESCUDERIAS[i].pilotos.indexOf(nombreManager) !== -1) return ESCUDERIAS[i];
  }
  return null;
}

// Atributos de una fila <tr> con los colores de la escudería (sin color si es null).
function atributosFila(escuderia) {
  if (!escuderia) return "";
  return ' class="fila-esc" style="--fila-bg:' + escuderia.fondo + ";--fila-txt:" + escuderia.texto +
    '" title="' + escuderia.nombre + '"';
}

// Suma el dinero (y los puntos, solo para desempatar) de los mánagers de cada escudería.
// Orden: dinero, puntos y el orden de ESCUDERIAS.
function crearClasificacionEscuderias() {
  var porNombre = {};
  crearClasificacion().forEach(function (fila) {
    porNombre[fila.nombre] = fila;
  });
  return ESCUDERIAS.map(function (escuderia, orden) {
    var puntos = 0;
    var dinero = 0;
    escuderia.pilotos.forEach(function (nombre) {
      var fila = porNombre[nombre];
      if (!fila) {
        console.warn("Escudería " + escuderia.nombre + ": no existe el mánager \"" + nombre + "\" en SRS.pilotos");
        return;
      }
      puntos += fila.puntos;
      dinero += fila.dinero;
    });
    return {
      nombre: escuderia.nombre,
      fondo: escuderia.fondo,
      texto: escuderia.texto,
      dinero: dinero,
      puntos: puntos,
      orden: orden,
    };
  }).sort(function (a, b) {
    return b.dinero - a.dinero || b.puntos - a.puntos || a.orden - b.orden;
  });
}