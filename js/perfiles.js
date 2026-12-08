// ── ENLACES Y PERFILES ──────────────────────────────────────
var IGP = {
  liga: "https://igpmanager.com/app/p=league&id=825247",
  perfil: "https://igpmanager.com/app/d=profile&manager=",
  historia: "https://spanishracingseries.netlify.app/",
};

// ID del perfil de cada mánager en iGP (nombre exacto de srs-data.js).
// Si un mánager no tiene ID, su nombre enlaza a la página de la liga.
var PERFILES = {
  "Vasvo Lao": "2367439",
  "Lorena Portillo": "2394897",
  "Alexis Iceman": "1364993",
  "Fab Man": "2198841",
  "Bruno Leal": "1510140",
  "Cesar Garcia roco alvarez": "2156351",
  "Romus Toras": "2874296",
  "Юрий Клинский": "2912276",
  "Carlos Fragoso": "956748",
  "Cristian Ezpeleta": "1035427",
  "Gonzalo Matias Salinas": "2314930",
  "Bongain François": "940158",
  "Jorge Pell": "2892647",
  "Eduardo Calvo": "2304891",
  "André Prov": "1175779",
  "Rui Ferrari": "2244899",
  "Alan Campos": "2826820",
  "José Ortiz": "2982194",
  "Chema Burgués": "3059885",
  "Julio Maidana": "1174894",
  "Omar De Leon": "1966446",
  "Aimar Pedreira Sanchez": "3281880",
  "Jorge Fernández": "2509667",
  "Roma Dos": "2457639",
  "Ruben Ramirez": "2614997",
  "Leoo Ferreira": "267866",
  "Antonio Pinillos": "2824909",
  "1C3M4N .": "53741",
  "Dionysis Kalamakis": "2397071",
  "Samuel Guevara Salazar": "2138746",
  "Valdi CT": "2746253",
  "Pablinho Da Silva": "2325691",
};

var COCHES = {
  "Vasvo Lao": "https://static.igpmanager.com/igp/livery/2367450s.webp?1749943013",
  "Lorena Portillo": "https://static.igpmanager.com/igp/livery/2394908s.webp?1768924464",
  "Alexis Iceman": "https://static.igpmanager.com/igp/livery/1365000s.webp?1753807832",
  "Fab Man": "https://static.igpmanager.com/igp/livery/2198848s.webp?1794256308",
  "Bruno Leal": "https://static.igpmanager.com/igp/livery/1510147s.png?1734573017",
  "Cesar Garcia roco alvarez": "https://static.igpmanager.com/igp/livery/2156358s.webp?1794166742",
  "Romus Toras": "https://static.igpmanager.com/igp/livery/2874307s.webp?1776515158",
  "Юрий Клинский": "https://static.igpmanager.com/igp/livery/2912287s.png?1698660870",
  "Carlos Fragoso": "https://static.igpmanager.com/igp/livery/956755s.webp?1784059400",
  "Cristian Ezpeleta": "https://static.igpmanager.com/igp/livery/1035434s.webp?1762207006",
  "Gonzalo Matias Salinas": "https://static.igpmanager.com/igp/livery/2314941s.webp?1785764413",
  "Bongain François": "https://static.igpmanager.com/igp/livery/940165s.webp?1754203119",
  "Jorge Pell": "https://static.igpmanager.com/igp/livery/2892658s.webp?1771182765",
  "Eduardo Calvo": "https://static.igpmanager.com/igp/livery/2304902s.webp?1790773750",
  "André Prov": "https://static.igpmanager.com/igp/livery/1175786s.webp?1784825097",
  "Rui Ferrari": "https://static.igpmanager.com/igp/livery/2244910s.webp?1784830427",
  "Alan Campos": "https://static.igpmanager.com/igp/livery/2826831s.webp?1784751034",
  "José Ortiz": "https://static.igpmanager.com/igp/livery/2982205s.png?1699996394",
  "Chema Burgués": "https://static.igpmanager.com/igp/livery/3059896s.webp?1769982863",
  "Julio Maidana": "https://static.igpmanager.com/igp/livery/1174901s.webp?1794250096",
  "Omar De Leon": "https://static.igpmanager.com/igp/livery/1966453s.webp?1789415414",
  "Aimar Pedreira Sanchez": "https://static.igpmanager.com/igp/livery/3281889s.webp?1791199081",
  "Jorge Fernández": "https://static.igpmanager.com/igp/livery/2509678s.png?1657741207",
  "Roma Dos": "https://static.igpmanager.com/igp/livery/2457650s.webp?1771237763",
  "Ruben Ramirez": "https://static.igpmanager.com/igp/livery/2615008s.webp?1791396534",
  "Leoo Ferreira": "https://static.igpmanager.com/igp/livery/267874s.webp?1793359453",
  "Antonio Pinillos": "https://static.igpmanager.com/igp/livery/2824920s.webp?1790804954",
  "1C3M4N .": "https://static.igpmanager.com/igp/livery/53749s.webp?1794218565",
  "Dionysis Kalamakis": "https://static.igpmanager.com/igp/livery/2397082s.webp?1789036378",
  "Samuel Guevara Salazar": "https://static.igpmanager.com/igp/livery/2138753s.webp?1786169178",
  "Valdi CT": "https://static.igpmanager.com/igp/livery/2746264s.webp?1793927869",
  "Pablinho Da Silva": "https://static.igpmanager.com/igp/livery/2325702s.png?1729881815",
};

// ── ELIMINATORIAS ───────────────────────────────────────────
// ronda: 0 = upper octavos/lower cuartos, 1 = upper cuartos/lower semis, 2 = upper semis/lower final, 3 = final de Copa, 4 = final resuelta
var BRACKET = {
  ronda: 4,
  retirados: ["Omar De Leon", "Jorge Pell"],
  sorteo: {
    fecha: "03/12/2026",
    metodo: "Sorteo uniforme Fisher-Yates con crypto.randomInt; sin restricciones por escudería",
  },
  resultadoPrimeraRonda: {
    fuente: "https://igpmanager.com/app/d=result&id=70355096&tab=race",
    fecha: "03/12/2026",
    criterio: "Orden oficial de llegada; los abandonos por combustible conservan el orden publicado",
  },
  resultadoSegundaRonda: {
    fuente: "https://igpmanager.com/app/d=result&id=70355097&tab=race",
    fecha: "04/12/2026",
    criterio: "Orden oficial de llegada",
  },
  resultadoTerceraRonda: {
    fuente: "Captura de resultados de iGP Manager compartida por el usuario",
    fecha: "07/12/2026",
    vueltaRapida: "Tortuga",
    criterio: "Orden oficial de llegada",
  },
  resultadoFinal: {
    fuente: "Captura de resultados de iGP Manager compartida por el usuario",
    criterio: "Orden oficial de llegada entre los tres finalistas de Copa",
    posiciones: {
      "Alan Campos": 1,
      "Vasvo Lao": 12,
      "Aimar Pedreira Sanchez": 18,
    },
  },
  upper: {
    nombres: ["Octavos", "Cuartos", "Semis"],
    cantidad: [8, 4, 2],
    cruces: [[
      ["Lorena Portillo", "Roma Dos", "A"],
      ["Antonio Pinillos", "Fab Man", "A"],
      ["Valdi CT", "Romus Toras", "A"],
      ["Юрий Клинский", "Vasvo Lao", "B"],
      ["Gonzalo Matias Salinas", "André Prov", "B"],
      ["Chema Burgués", "Alan Campos", "B"],
      ["José Ortiz", "Leoo Ferreira", "B"],
      ["Alexis Iceman", "Bruno Leal", "A"],
    ], [
      ["Lorena Portillo", "Antonio Pinillos", "A"],
      ["Valdi CT", "Vasvo Lao", "B"],
      ["André Prov", "Alan Campos", "B"],
      ["Leoo Ferreira", "Alexis Iceman", "B"],
    ], [
      ["Lorena Portillo", "Vasvo Lao", "B"],
      ["Alan Campos", "Alexis Iceman", "A"],
    ]],
  },
  lower: {
    nombres: ["Cuartos", "Semifinales", "Final lower"],
    cantidad: [4, 2, 1],
    cruces: [[
      ["Ruben Ramirez", "Pablinho Da Silva", "A"],
      ["Julio Maidana", "Jorge Fernández", "B"],
      ["Samuel Guevara Salazar", "Rui Ferrari", "A"],
      ["Aimar Pedreira Sanchez", "Cristian Ezpeleta", "A"],
    ], [
      ["Ruben Ramirez", "Jorge Fernández", "B"],
      ["Samuel Guevara Salazar", "Aimar Pedreira Sanchez", "B"],
    ], [
      ["Jorge Fernández", "Aimar Pedreira Sanchez", "B"],
    ]],
  },
  final: ["Vasvo Lao", "Alan Campos", "Aimar Pedreira Sanchez"],
  finalGanador: "Alan Campos",
  podio: ["Alan Campos", "Vasvo Lao", "Aimar Pedreira Sanchez"],
};