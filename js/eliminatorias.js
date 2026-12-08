// Cuadro de eliminatorias: pinta upper bracket, lower bracket y, cuando existe, la Gran final.
pintarHeader("eliminatorias.html");

function pintarClasificacionPlayoffs() {
  var retirados = BRACKET.retirados || [];
  var clasificacion = crearClasificacion();
  var puestoElegible = 0;
  var html = "";

  clasificacion.forEach(function (fila) {
    var retirado = retirados.indexOf(fila.nombre) !== -1;
    var puesto = "-";
    var acceso = "Retirado";
    var clase = "retirado";

    if (!retirado) {
      puestoElegible++;
      puesto = puestoElegible;
      if (puestoElegible <= 16) {
        acceso = "Upper bracket";
        clase = "upper";
      } else if (puestoElegible <= 24) {
        acceso = "Lower bracket";
        clase = "lower";
      } else {
        acceso = "No clasifica";
        clase = "fuera";
      }
    }

    html += '<tr' + (retirado ? ' class="playoff-retirado"' : "") + "><td>" + puesto +
      "</td><td>" + linkManager(fila.nombre) + "</td><td>" + fila.puntos + "</td><td>" +
      fila.dinero.toLocaleString("es-ES") + ' €</td><td><span class="playoff-status ' +
      clase + '">' + acceso + "</span></td></tr>";
  });

  document.getElementById("clasificacion-playoffs").innerHTML = html;
}

function pintarRama(rama, titulo) {
  var html = '<section class="bracket-zone"><div class="bracket-zone-head"><h2>' + titulo + '</h2><span>En curso</span></div><div class="arbol">';
  rama.nombres.forEach(function (nombre, r) {
    var estado = r < BRACKET.ronda ? "off" : "";
    html += '<div class="col ' + estado + '"><h3>' + nombre + "</h3><div class=\"partidos\">";
    for (var i = 0; i < rama.cantidad[r]; i++) {
      var c = rama.cruces[r] && rama.cruces[r][i];
      var a = c ? c[0] : null;
      var b = c ? c[1] : null;
      var g = c ? c[2] : null;
      html += '<div class="match">' +
        '<div class="slot ' + (g === "A" ? "gana" : g === "B" ? "pierde" : "") + '">' + (a ? linkManager(a) : "<em>Por definir</em>") + "</div>" +
        '<div class="slot ' + (g === "B" ? "gana" : g === "A" ? "pierde" : "") + '">' + (b ? linkManager(b) : "<em>Por definir</em>") + "</div></div>";
    }
    html += "</div></div>";
  });
  return html + "</div></section>";
}

pintarClasificacionPlayoffs();
document.getElementById("sorteo-info").textContent = "Sorteo fijado el " +
  BRACKET.sorteo.fecha + ": " + BRACKET.sorteo.metodo + ".";
var html = pintarRama(BRACKET.upper, "Upper bracket") + pintarRama(BRACKET.lower, "Lower bracket");

// La Gran final solo se pinta cuando BRACKET.final tiene finalistas (es un 1v1v1: 3 plazas).
if (BRACKET.final && BRACKET.final.length) {
  html += '<section class="bracket-final"><div class="bracket-final-head"><div>' +
    '<p class="bracket-final-kicker">El duelo definitivo</p><h2>FINAL COPA T42</h2></div>' +
    '<span class="bracket-final-mark" aria-hidden="true">T42 <i></i> FINAL</span></div><div class="match final">' +
    BRACKET.final.map(function (nombre) {
      return '<div class="slot">' + (nombre && nombre !== "Por definir" ? linkManager(nombre) : "<em>Por definir</em>") + "</div>";
    }).join("") + "</div></section>";
}
document.getElementById("brackets").innerHTML = html;

// Podio con confeti: solo si BRACKET.podio tiene datos. MODO_PRUEBA lo define eliminatorias-prueba.html.
iniciarPodio({ siempre: typeof MODO_PRUEBA !== "undefined" && MODO_PRUEBA });