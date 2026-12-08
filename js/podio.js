// Podio de la final de Copa: popup a pantalla grande con la página desenfocada y confeti.
// Se activa cuando BRACKET.podio tiene 3 nombres: [campeón, subcampeón, tercero].
// Sale solo una vez por visitante (localStorage) y queda un botón "Ver podio" para repetirlo.

var PODIO_COLORES = ["#ffcf22", "#d4141c", "#ffffff", "#ffe066", "#ff6b6b", "#f1f2ee"];
var podioEstado = { fondo: null, raf: 0, foco: null };

function podioClave() {
  return "srs-podio-visto-" + BRACKET.podio[0];
}

function podioVisto() {
  try { return localStorage.getItem(podioClave()) === "1"; } catch (e) { return false; }
}

function podioMarcarVisto() {
  try { localStorage.setItem(podioClave(), "1"); } catch (e) {}
}

function podioCrear() {
  if (podioEstado.fondo) return podioEstado.fondo;
  var puestos = [
    { clase: "p2", medalla: "🥈", texto: "Subcampeón", n: 1 },
    { clase: "p1", medalla: "🏆", texto: "Campeón", n: 0 },
    { clase: "p3", medalla: "🥉", texto: "Tercer puesto", n: 2 },
  ];
  var fondo = document.createElement("div");
  fondo.className = "podio-fondo";
  fondo.hidden = true;
  fondo.innerHTML =
    '<canvas class="podio-confeti" aria-hidden="true"></canvas>' +
    '<div class="podio-popup" role="dialog" aria-modal="true" aria-labelledby="podio-titulo">' +
    '<button type="button" class="podio-cerrar" aria-label="Cerrar">✕</button>' +
    '<p class="podio-kicker">FINAL COPA T42</p>' +
    '<h2 id="podio-titulo">¡Tenemos <span>campeón!</span></h2>' +
    '<p class="podio-sub">El podio de la Copa SRS</p>' +
    '<div class="podio-grid">' +
    puestos.map(function (p) {
      return '<div class="podio-puesto ' + p.clase + '"><div class="podio-quien">' +
        '<div class="podio-medalla">' + p.medalla + '</div><b data-puesto="' + p.n + '"></b><small>' + p.texto +
        '</small></div><div class="podio-barra">' + (p.n + 1) + "</div></div>";
    }).join("") +
    '</div><div class="podio-pie"><button type="button" class="podio-boton podio-ver">Ver el cuadro</button></div></div>';
  document.body.appendChild(fondo);
  BRACKET.podio.slice(0, 3).forEach(function (nombre, i) {
    fondo.querySelector('[data-puesto="' + i + '"]').textContent = nombre;
  });
  fondo.querySelector(".podio-cerrar").addEventListener("click", cerrarPodio);
  fondo.querySelector(".podio-ver").addEventListener("click", cerrarPodio);
  fondo.addEventListener("click", function (e) { if (e.target === fondo) cerrarPodio(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !fondo.hidden) cerrarPodio();
  });
  window.addEventListener("resize", function () { if (!fondo.hidden) podioMedir(); });
  podioEstado.fondo = fondo;
  return fondo;
}

// ── Confeti (canvas propio, sin librerías) ──
var podioConfetiDatos = { piezas: [], ancho: 0, alto: 0, fin: 0 };

function podioMedir() {
  var canvas = podioEstado.fondo.querySelector(".podio-confeti");
  var d = window.devicePixelRatio || 1;
  podioConfetiDatos.ancho = window.innerWidth;
  podioConfetiDatos.alto = window.innerHeight;
  canvas.width = podioConfetiDatos.ancho * d;
  canvas.height = podioConfetiDatos.alto * d;
  var ctx = canvas.getContext && canvas.getContext("2d");
  if (ctx) ctx.setTransform(d, 0, 0, d, 0, 0);
}

function podioPieza(arriba) {
  var c = podioConfetiDatos;
  var w = 6 + Math.random() * 7;
  return {
    x: Math.random() * c.ancho, y: arriba ? -20 - Math.random() * 60 : -Math.random() * c.alto,
    w: w, h: w * (0.45 + Math.random() * 0.6), vy: 2 + Math.random() * 3.2, vx: -1 + Math.random() * 2,
    osc: Math.random() * 6.28, rot: Math.random() * 6.28, vr: -0.2 + Math.random() * 0.4,
    color: PODIO_COLORES[(Math.random() * PODIO_COLORES.length) | 0],
  };
}

function podioPasada(ahora) {
  var c = podioConfetiDatos;
  var canvas = podioEstado.fondo.querySelector(".podio-confeti");
  var ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, c.ancho, c.alto);
  var activo = ahora < c.fin;
  var vivas = 0;
  for (var i = 0; i < c.piezas.length; i++) {
    var p = c.piezas[i];
    p.y += p.vy; p.osc += 0.05; p.x += p.vx + Math.sin(p.osc) * 0.9; p.rot += p.vr;
    if (p.y > c.alto + 24) {
      if (!activo) continue;
      p = c.piezas[i] = podioPieza(true);
    }
    vivas++;
    ctx.save();
    ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  }
  if (vivas > 0 || activo) podioEstado.raf = requestAnimationFrame(podioPasada);
  else ctx.clearRect(0, 0, c.ancho, c.alto);
}

function podioConfeti() {
  cancelAnimationFrame(podioEstado.raf);
  var reducir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canvas = podioEstado.fondo.querySelector(".podio-confeti");
  if (reducir || !canvas.getContext || !canvas.getContext("2d")) return;
  podioMedir();
  var c = podioConfetiDatos;
  c.piezas = [];
  var n = c.ancho < 600 ? 110 : 190;
  for (var i = 0; i < n; i++) c.piezas.push(podioPieza(false));
  c.fin = performance.now() + 7000;
  podioEstado.raf = requestAnimationFrame(podioPasada);
}

// ── Abrir / cerrar ──
function abrirPodio() {
  var fondo = podioCrear();
  podioEstado.foco = document.activeElement;
  fondo.hidden = false;
  document.body.classList.add("podio-abierto");
  void fondo.offsetWidth; // fuerza el reflujo para que arranquen las transiciones
  fondo.classList.add("on");
  fondo.querySelector(".podio-cerrar").focus();
  podioConfeti();
  podioMarcarVisto();
}

function cerrarPodio() {
  var fondo = podioEstado.fondo;
  if (!fondo) return;
  cancelAnimationFrame(podioEstado.raf);
  fondo.classList.remove("on");
  document.body.classList.remove("podio-abierto");
  setTimeout(function () { if (!fondo.classList.contains("on")) fondo.hidden = true; }, 450);
  if (podioEstado.foco && podioEstado.foco.focus) podioEstado.foco.focus();
}

// Pone el botón "Ver podio" y abre el popup si toca (1ª visita, o siempre en modo prueba).
function iniciarPodio(opciones) {
  var podio = BRACKET && BRACKET.podio;
  if (!podio || podio.length < 3) return;
  var zona = document.querySelector(".bracket-final") || document.getElementById("brackets");
  var boton = document.createElement("button");
  boton.type = "button";
  boton.className = "podio-boton podio-reabrir";
  boton.textContent = "🏆 Ver podio";
  boton.addEventListener("click", abrirPodio);
  zona.appendChild(boton);
  if ((opciones && opciones.siempre) || !podioVisto()) abrirPodio();
}