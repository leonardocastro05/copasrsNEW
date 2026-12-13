pintarHeader("eliminatorias.html");

function pintarRonda(ronda) {
  var html = '<section class="bracket-zone"><div class="bracket-zone-head"><h2>' +
    ronda.nombre + '</h2><span>' + ronda.circuito + " · " + ronda.fecha +
    '</span></div><div class="partidos">';

  for (var i = 0; i < ronda.cantidad; i++) {
    var cruce = ronda.cruces[i];
    var a = cruce && cruce[0];
    var b = cruce && cruce[1];
    var ganador = cruce && cruce[2];
    html += '<div class="match">' +
      '<div class="slot ' + (ganador === "A" ? "gana" : ganador === "B" ? "pierde" : "") + '">' +
      (a ? linkManager(a) : "<em>Por definir</em>") + "</div>" +
      '<div class="slot ' + (ganador === "B" ? "gana" : ganador === "A" ? "pierde" : "") + '">' +
      (b ? linkManager(b) : "<em>Por definir</em>") + "</div></div>";
  }

  return html + "</div></section>";
}

document.getElementById("sorteo-info").textContent =
  BRACKET.sorteo.metodo + ". Los cruces y resultados se completarán al llegar a cada eliminatoria.";
document.getElementById("brackets").innerHTML = BRACKET.rondas.map(pintarRonda).join("");
iniciarPodio({ siempre: typeof MODO_PRUEBA !== "undefined" && MODO_PRUEBA });
