// Utilidades comunes: header, enlaces a perfiles y popup de bienvenida
function urlManager(nombre) {
  var id = PERFILES[nombre];
  if (id) return IGP.perfil + id;
  return IGP.liga;
}

function linkManager(nombre, clase) {
  return '<a class="mgr ' + (clase || "") + '" href="' + urlManager(nombre) +
    '" target="_blank" rel="noopener">' + nombre + "</a>";
}

function fichaManager(nombre, equipo) {
  var coche = COCHES[nombre];
  if (!coche) return "";
  return '<span class="manager-preview" role="status"><span class="preview-kicker">Conoce a este mánager</span>' +
    '<img src="' + coche + '" alt="Monoplaza de ' + nombre + '" loading="lazy">' +
    "</span>";
}

function buscarPorEquipo(equipo) {
  var encontrado = null;
  SRS.pilotos.forEach(function (p) {
    if (p.equipo === equipo) encontrado = p;
  });
  return encontrado;
}

function pintarHeader(activa) {
  var paginas = [
    ["index.html", "Inicio"],
    ["jornadas.html", "Jornadas"],
    ["eliminatorias.html", "Eliminatorias"],
  ];
  var html = '<header class="site-header"><a class="brand" href="index.html"><span class="brand-mark">+</span>SRS</a><nav>';
  paginas.forEach(function (p) {
    var c = p[0] === activa ? ' class="active"' : "";
    html += '<a href="' + p[0] + '"' + c + ">" + p[1] + "</a>";
  });
  html += '<a href="' + IGP.historia + '" target="_blank" rel="noopener">Historia <span aria-hidden="true">↗</span></a>';
  html += '<button id="btn-info" type="button" aria-label="Cómo funciona">?</button>';
  html += "</nav></header>";
  html += '<div class="banner-wrap"><img class="banner" src="img/banner.webp" alt="Spanish Racing Series"></div>';
  document.getElementById("header").innerHTML = html;
  document.getElementById("btn-info").addEventListener("click", abrirInfo);
}

var INFO_HTML =
  "<h2>Cómo funciona la próxima Copa</h2>" +
  '<div class="info-step"><b>1 · 18 jornadas</b><p>Se disputan 18 carreras. Los emparejamientos se sortean al azar, sin usar habilidad ni clasificación.</p></div>' +
  '<div class="info-step"><b>2 · Sistema de puntos</b><p>La victoria suma 3 puntos; la vuelta rápida y la mejor qualy, 1 punto cada una. Sin L o NC resta 5 puntos.</p></div>' +
  '<div class="info-step"><b>3 · Premios por jornada</b><p>Ganar cada duelo entrega 75.000 €. Los puntos por vuelta rápida, qualy o sanción no modifican el premio en dinero.</p></div>' +
  '<div class="info-step"><b>4 · Eliminatorias</b><p>Tras la fase regular se disputan octavos (150.000 €), cuartos (170.000 €), semifinales (190.000 €) y final (300.000 €).</p></div>' +
  '<div class="info-step"><b>5 · Escuderías</b><p>La clasificación suma el dinero acumulado por sus mánagers. No hay premio adicional de equipo.</p></div>' +
  '<button type="button" id="info-cerrar" class="btn">¡A correr!</button>';

function abrirInfo() {
  var m = document.getElementById("modal");
  if (!m) {
    m = document.createElement("div");
    m.id = "modal";
    m.innerHTML = '<div class="modal-box">' + INFO_HTML + "</div>";
    document.body.appendChild(m);
    m.addEventListener("click", function (e) {
      if (e.target === m || e.target.id === "info-cerrar") cerrarInfo();
    });
  }
  m.className = "open";
}

function cerrarInfo() {
  document.getElementById("modal").className = "";
}

function infoPrimeraVisita() {
  try {
    if (localStorage.getItem("srsInfoVista")) return;
    localStorage.setItem("srsInfoVista", "1");
  } catch (e) {
    return;
  }
  abrirInfo();
}

var PREMIOS = {
  jornada: 75000,
  octavos: 150000,
  cuartos: 170000,
  semis: 190000,
  final: 300000,
};

function puntosEnfrentamiento(enfrentamiento, lado) {
  var puntos = enfrentamiento.ganador === lado ? 3 : 0;
  if (enfrentamiento.vueltaRapida === lado) puntos += 1;
  var qualyA = enfrentamiento.qualyA;
  var qualyB = enfrentamiento.qualyB;
  if (Number.isInteger(qualyA) && qualyA > 0 && Number.isInteger(qualyB) && qualyB > 0 && qualyA !== qualyB &&
      (lado === "A" ? qualyA < qualyB : qualyB < qualyA)) puntos += 1;
  var sancion = (enfrentamiento["sancion" + lado] || "").toLowerCase().replace(/\s+/g, "");
  if (sancion === "sinl" || sancion === "nc") puntos -= 5;
  return puntos;
}

function ganadorDeCruce(cruce) {
  if (!cruce || (cruce[2] !== "A" && cruce[2] !== "B")) return null;
  return cruce[cruce[2] === "A" ? 0 : 1];
}

function premioPorRonda(indice) {
  return [PREMIOS.octavos, PREMIOS.cuartos, PREMIOS.semis, PREMIOS.final][indice] || 0;
}

function dineroDeEliminatorias(nombre) {
  var dinero = 0;
  var rondas = BRACKET && BRACKET.rondas;
  if (rondas) {
    rondas.forEach(function (ronda, indice) {
      ronda.cruces.forEach(function (cruce) {
        if (ganadorDeCruce(cruce) === nombre) dinero += premioPorRonda(indice);
      });
    });
  }
  return dinero;
}

function crearClasificacion() {
  return SRS.pilotos.map(function (piloto) {
    var puntos = 0;
    var duelosGanados = 0;
    SRS.jornadas.forEach(function (jornada) {
      if (!jornada.completada) return;
      jornada.enfrentamientos.forEach(function (enfrentamiento) {
        if (enfrentamiento.managerA === piloto.nombre || (!enfrentamiento.managerA && enfrentamiento.equipoA === piloto.equipo)) {
          puntos += puntosEnfrentamiento(enfrentamiento, "A");
          if (enfrentamiento.ganador === "A") duelosGanados++;
        }
        if (enfrentamiento.managerB === piloto.nombre || (!enfrentamiento.managerB && enfrentamiento.equipoB === piloto.equipo)) {
          puntos += puntosEnfrentamiento(enfrentamiento, "B");
          if (enfrentamiento.ganador === "B") duelosGanados++;
        }
      });
    });
    return {
      nombre: piloto.nombre,
      puntos: puntos,
      dinero: duelosGanados * PREMIOS.jornada + dineroDeEliminatorias(piloto.nombre),
      posicionInicial: piloto.pos,
    };
  }).sort(function (a, b) {
    return b.puntos - a.puntos || b.dinero - a.dinero || a.posicionInicial - b.posicionInicial;
  });
}