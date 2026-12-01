// Cuadro de eliminatorias: pinta upper bracket, lower bracket y, cuando existe, la Gran final.
pintarHeader("eliminatorias.html");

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

var html = pintarRama(BRACKET.upper, "Upper bracket") + pintarRama(BRACKET.lower, "Lower bracket");

// La Gran final solo se pinta cuando BRACKET.final tiene finalistas (es un 1v1v1: 3 plazas).
if (BRACKET.final && BRACKET.final.length) {
  html += '<section class="bracket-final"><h2>Gran final</h2><div class="match final">' +
    BRACKET.final.map(function (nombre) {
      return '<div class="slot">' + (nombre && nombre !== "Por definir" ? linkManager(nombre) : "<em>Por definir</em>") + "</div>";
    }).join("") + "</div></section>";
}
document.getElementById("brackets").innerHTML = html;

// Podio con confeti: solo si BRACKET.podio tiene datos. MODO_PRUEBA lo define eliminatorias-prueba.html.
iniciarPodio({ siempre: typeof MODO_PRUEBA !== "undefined" && MODO_PRUEBA });