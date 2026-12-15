const SRS = {
  season: { number: 43, title: "Temporada 43" },
  pilotos: [
    { pos: 1, nombre: "Valdi CT", equipo: "777 Renault Qatar Airways Kimoa" },
    { pos: 2, nombre: "Fab Man", equipo: "11 Racing Club" },
    { pos: 3, nombre: "Romus Toras", equipo: "50 Rizia Royal Racing" },
    { pos: 4, nombre: "Alan Campos", equipo: "43 Williams Racing" },
    { pos: 5, nombre: "Leoo Ferreira", equipo: "TheGoat Ferreira" },
    { pos: 6, nombre: "André Prov", equipo: "Tortuga" },
    { pos: 7, nombre: "Юрий Клинских", equipo: "Сектор Газа" },
    { pos: 8, nombre: "Lorena Portillo", equipo: "01 FORD MUSTANG" },
    { pos: 9, nombre: "Vasvo Lao", equipo: "55 Williams F1 Team" },
    { pos: 10, nombre: "Samuel Guevara Salazar", equipo: "211 Scuderia Ferrari" },
    { pos: 11, nombre: "Alexis Iceman", equipo: "00 CRT Competition" },
    { pos: 12, nombre: "Bruno Leal", equipo: "Red Bull Argen" },
    { pos: 13, nombre: "Ruben Ramirez", equipo: "25 Alpine OxxO" },
    { pos: 14, nombre: "Roma Dos", equipo: "Roma Astur" },
    { pos: 15, nombre: "José Ortiz", equipo: "43 Campos Racing F1" },
    { pos: 16, nombre: "Bongain François", equipo: "83 Foxtrot" },
    { pos: 17, nombre: "Cristian Ezpeleta", equipo: "99 Campos Racing F1" },
    { pos: 18, nombre: "Carlos Fragoso", equipo: "03 Kimoa Racing" },
    { pos: 19, nombre: "Jorge Fernández", equipo: "12 Kimoa Racing F1 Team" },
    { pos: 20, nombre: "Aimar Pedreira Sanchez", equipo: "Titán F1 Team" },
    { pos: 21, nombre: "Dionysis Kalamakis", equipo: "21 Scuderia Ferrari by Vitality Motorsports" },
    { pos: 22, nombre: "Julio Maidana", equipo: "50 CRT F1 Team" },
    { pos: 23, nombre: "1C3M4N .", equipo: "PREMA RACING" },
    { pos: 24, nombre: "Ramonet Triki Trake", equipo: "WILLIAMS RACIN 20" },
    { pos: 25, nombre: "Milite Ignoto", equipo: "Patria Italia" },
    { pos: 26, nombre: "Leandro Fernández", equipo: "71 Scuderia Ferrari" },
    { pos: 27, nombre: "Antonio Pinillos", equipo: "Infiniti Red Bull Racing F1 Team" },
    { pos: 28, nombre: "Jᴀᴠɪᴇʀ Gɪᴏᴠɪɴᴀᴢᴢɪ", equipo: "313 Scuderia Ferrari" },
    { pos: 29, nombre: "Blake Ezeh", equipo: "260 BRAWN Allwyn Academy" },
    { pos: 30, nombre: "Chema Burgues", equipo: "24 NISSAN PIONEER" },
    { pos: 31, nombre: "Gonzalo Matias Salinas", equipo: "17 Jordan Grand Prix" },
    { pos: 32, nombre: "Álvaro Redondo", equipo: "36 RBRF1 FTSE" },
  ],
  jornadas: [],
};

var ESCUDERIAS = [
  {
    nombre: "Williams Racing",
    fondo: "#0068c4",
    texto: "#ffffff",
    capitan: "Alan Campos",
    pilotos: ["Alan Campos", "Lorena Portillo", "Ramonet Triki Trake", "Vasvo Lao"],
  },
  {
    nombre: "Titan F1 Team",
    fondo: "#4b9a50",
    texto: "#ffffff",
    capitan: "Aimar Pedreira Sanchez",
    pilotos: ["Aimar Pedreira Sanchez", "1C3M4N .", "Fab Man", "Milite Ignoto"],
  },
  {
    nombre: "Red Bull Racing F1 Team",
    fondo: "#001c5b",
    texto: "#ffffff",
    capitan: "Antonio Pinillos",
    pilotos: ["Antonio Pinillos", "Álvaro Redondo", "Bruno Leal", "Ruben Ramirez"],
  },
  {
    nombre: "Kimoa Racing F1 Team",
    fondo: "#760000",
    texto: "#ffffff",
    capitan: "Valdi CT",
    pilotos: ["Valdi CT", "André Prov", "Carlos Fragoso", "Jorge Fernández"],
  },
  {
    nombre: "Foxtrot GP",
    fondo: "#a65300",
    texto: "#ffffff",
    capitan: "Gonzalo Matias Salinas",
    pilotos: ["Gonzalo Matias Salinas", "Blake Ezeh", "Bongain François", "Юрий Клинских"],
  },
  {
    nombre: "Ferrari",
    fondo: "#c91e0b",
    texto: "#ffffff",
    capitan: "Samuel Guevara Salazar",
    pilotos: ["Samuel Guevara Salazar", "Dionysis Kalamakis", "Jᴀᴠɪᴇʀ Gɪᴏᴠɪɴᴀᴢᴢɪ", "Leandro Fernández"],
  },
  {
    nombre: "CRT Competition",
    fondo: "#006b00",
    texto: "#ffffff",
    capitan: "Alexis Iceman",
    pilotos: ["Alexis Iceman", "Roma Dos", "Julio Maidana", "Leoo Ferreira"],
  },
  {
    nombre: "Campos Racing F1",
    fondo: "#111315",
    texto: "#ffffff",
    capitan: "Cristian Ezpeleta",
    pilotos: ["Cristian Ezpeleta", "Chema Burgues", "José Ortiz", "Romus Toras"],
  },
];

var CALENDARIO_T43 = [
  ["Italia", "14/12/2026"],
  ["Austria", "15/12/2026"],
  ["Europe", "16/12/2026"],
  ["Gran Bretaña", "17/12/2026"],
  ["Bélgica", "18/12/2026"],
  ["China", "21/12/2026"],
  ["Turquía", "22/12/2026"],
  ["Brasil", "23/12/2026"],
  ["Japón", "28/12/2026"],
  ["Baréin", "29/12/2026"],
  ["Malasia", "30/12/2026"],
  ["Países Bajos", "01/01/2027"],
  ["México", "04/01/2027"],
  ["Singapur", "05/01/2027"],
  ["Mónaco", "06/01/2027"],
  ["Australia", "07/01/2027"],
  ["Abu Dabi", "08/01/2027"],
  ["Hungría", "11/01/2027"],
];

// Sorteo inicial aleatorio con rotación para evitar repetir rivales durante las 18 jornadas.
var ORDEN_ALEATORIO_JORNADAS = [
  16, 0, 18, 23, 4, 13, 19, 20, 6, 11, 29, 10, 15, 5, 27, 12,
  7, 8, 28, 22, 14, 30, 31, 25, 1, 21, 26, 24, 9, 3, 17, 2,
];

function crearJornadasTemporada() {
  var participantes = ORDEN_ALEATORIO_JORNADAS.map(function (indice) {
    return SRS.pilotos[indice].equipo;
  });
  var jornadas = [];

  CALENDARIO_T43.forEach(function (circuito, ronda) {
    var enfrentamientos = [];
    for (var i = 0; i < participantes.length / 2; i++) {
      enfrentamientos.push({
        equipoA: participantes[i],
        equipoB: participantes[participantes.length - 1 - i],
        posA: null,
        posB: null,
        qualyA: null,
        qualyB: null,
        ganador: null,
        vueltaRapida: null,
        sancionA: null,
        sancionB: null,
      });
    }

    jornadas.push({
      numero: ronda + 1,
      nombre: "Jornada " + (ronda + 1),
      circuito: circuito[0],
      fecha: circuito[1],
      completada: false,
      descansa: null,
      enfrentamientos: enfrentamientos,
    });

    var fijo = participantes[0];
    var resto = participantes.slice(1);
    resto.unshift(resto.pop());
    participantes = [fijo].concat(resto);
  });

  return jornadas;
}

SRS.jornadas = crearJornadasTemporada();

var RESULTADO_J1 = {
  fuente: "https://igpmanager.com/app/d=result&id=70383008&tab=race",
  vueltaRapida: "11 Racing Club",
  sancionadosSinL: ["99 Campos Racing F1"],
  posiciones: {
    "01 FORD MUSTANG": 1,
    "24 NISSAN PIONEER": 2,
    "55 Williams F1 Team": 3,
    "71 Scuderia Ferrari": 4,
    "777 Renault Qatar Airways Kimoa": 5,
    "25 Alpine OxxO": 6,
    "43 Williams Racing": 7,
    "50 CRT F1 Team": 8,
    "11 Racing Club": 9,
    "83 Foxtrot": 10,
    "313 Scuderia Ferrari": 11,
    "Сектор Газа": 12,
    "03 Kimoa Racing": 13,
    "43 Campos Racing F1": 14,
    "17 Jordan Grand Prix": 15,
    "50 Rizia Royal Racing": 16,
    "211 Scuderia Ferrari": 17,
    "Infiniti Red Bull Racing F1 Team": 18,
    "00 CRT Competition": 19,
    "Tortuga": 20,
    "12 Kimoa Racing F1 Team": 21,
    "36 RBRF1 FTSE": 22,
    "TheGoat Ferreira": 23,
    "Patria Italia": 24,
    "Roma Astur": 25,
    "Titán F1 Team": 26,
    "PREMA RACING": 27,
    "WILLIAMS RACIN 20": 28,
    "21 Scuderia Ferrari by Vitality Motorsports": 29,
    "Red Bull Argen": 30,
    "260 BRAWN Allwyn Academy": 31,
    "99 Campos Racing F1": 32,
  },
  qualy: {
    "Red Bull Argen": 1,
    "50 CRT F1 Team": 2,
    "777 Renault Qatar Airways Kimoa": 3,
    "Tortuga": 4,
    "03 Kimoa Racing": 5,
    "211 Scuderia Ferrari": 6,
    "TheGoat Ferreira": 7,
    "55 Williams F1 Team": 8,
    "Infiniti Red Bull Racing F1 Team": 9,
    "Patria Italia": 10,
    "00 CRT Competition": 11,
    "Roma Astur": 12,
    "11 Racing Club": 13,
    "12 Kimoa Racing F1 Team": 14,
    "260 BRAWN Allwyn Academy": 15,
    "WILLIAMS RACIN 20": 16,
    "25 Alpine OxxO": 17,
    "PREMA RACING": 18,
    "21 Scuderia Ferrari by Vitality Motorsports": 19,
    "Titán F1 Team": 20,
    "36 RBRF1 FTSE": 21,
    "71 Scuderia Ferrari": 22,
    "43 Campos Racing F1": 23,
    "01 FORD MUSTANG": 24,
    "50 Rizia Royal Racing": 25,
    "43 Williams Racing": 26,
    "313 Scuderia Ferrari": 27,
    "Сектор Газа": 28,
    "99 Campos Racing F1": 29,
    "24 NISSAN PIONEER": 30,
    "17 Jordan Grand Prix": 31,
    "83 Foxtrot": 32,
  },
};

function aplicarResultadoJ1(jornada, resultado) {
  jornada.enfrentamientos.forEach(function (enfrentamiento) {
    var posA = resultado.posiciones[enfrentamiento.equipoA];
    var posB = resultado.posiciones[enfrentamiento.equipoB];
    var qualyA = resultado.qualy[enfrentamiento.equipoA];
    var qualyB = resultado.qualy[enfrentamiento.equipoB];
    if (!posA || !posB) return;
    enfrentamiento.posA = posA;
    enfrentamiento.posB = posB;
    enfrentamiento.qualyA = qualyA || null;
    enfrentamiento.qualyB = qualyB || null;
    enfrentamiento.ganador = posA < posB ? "A" : "B";
    enfrentamiento.vueltaRapida =
      resultado.vueltaRapida === enfrentamiento.equipoA ? "A" :
      resultado.vueltaRapida === enfrentamiento.equipoB ? "B" : null;
    enfrentamiento.sancionA =
      resultado.sancionadosSinL.indexOf(enfrentamiento.equipoA) !== -1 ? "Sin L" : null;
    enfrentamiento.sancionB =
      resultado.sancionadosSinL.indexOf(enfrentamiento.equipoB) !== -1 ? "Sin L" : null;
  });
  jornada.completada = jornada.enfrentamientos.every(function (enfrentamiento) {
    return enfrentamiento.posA && enfrentamiento.posB;
  });
  jornada.resultado = {
    fuente: resultado.fuente,
    importado: true,
  };
}

aplicarResultadoJ1(SRS.jornadas[0], RESULTADO_J1);
