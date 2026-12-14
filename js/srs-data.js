const SRS = {
  season: { number: 43, title: "Temporada 43" },
  pilotos: [
    { pos: 1, nombre: "Valdi CT", equipo: "777 Renault Qatar Airways Kimoa" },
    { pos: 2, nombre: "Fab Man", equipo: "11 Racing Club" },
    { pos: 3, nombre: "Romus Toras", equipo: "50 Rizia Royal Racing" },
    { pos: 4, nombre: "Alan Campos", equipo: "43 Williams Racing" },
    { pos: 5, nombre: "Leo Ferreira", equipo: "TheGoat Ferreira" },
    { pos: 6, nombre: "André Prov", equipo: "Tortuga" },
    { pos: 7, nombre: "Юрий Клинских", equipo: "Сектор Газа" },
    { pos: 8, nombre: "Lorena Portillo", equipo: "01 FORD MUSTANG" },
    { pos: 9, nombre: "Vasvo Lao", equipo: "55 Williams F1 Team" },
    { pos: 10, nombre: "Samuel Guevara Salazar", equipo: "211 Scuderia Ferrari" },
    { pos: 11, nombre: "Alexis Iceman", equipo: "00 CRT Competition" },
    { pos: 12, nombre: "Bruno Leal", equipo: "Red Bull Argen" },
    { pos: 13, nombre: "Ruben Ramirez", equipo: "25 Alpine OxxO Kimoa" },
    { pos: 14, nombre: "Fran White", equipo: "Roma Astur" },
    { pos: 15, nombre: "José Ortiz", equipo: "43 Campos Racing F1" },
    { pos: 16, nombre: "Bongain François", equipo: "Red Bull Racing F1 Team" },
    { pos: 17, nombre: "Cristian Ezpeleta", equipo: "99 Campos Racing F1" },
    { pos: 18, nombre: "Carlos Fragoso", equipo: "03 Williams Racing" },
    { pos: 19, nombre: "Jorge Fernández", equipo: "12 Kimoa Racing F1 Team" },
    { pos: 20, nombre: "Aimar Pedreira Sanchez", equipo: "Titán F1 Team" },
    { pos: 21, nombre: "Dionysis Kalamakis", equipo: "21 Titan F1 Team by Vitality Motorsports" },
    { pos: 22, nombre: "Julio Maidana", equipo: "50 Titan F1 Team" },
    { pos: 23, nombre: "1C3M4N .", equipo: "PREMA RACING" },
    { pos: 24, nombre: "Ramonet Triki Trake", equipo: "Ferrari F1" },
    { pos: 25, nombre: "Francesco Di Molfetta", equipo: "Patria Italia" },
    { pos: 26, nombre: "Leandro Fernández", equipo: "71 Maserati West Marlboro" },
    { pos: 27, nombre: "Antonio Pinillos", equipo: "Infiniti Red Bull Racing F1 Team" },
    { pos: 28, nombre: "Javier Fernández", equipo: "68 Aston Martin Crypto.com" },
    { pos: 29, nombre: "Blake Ezeh", equipo: "260 BRAWN Allwyn Academy" },
    { pos: 30, nombre: "Chema Burgués", equipo: "24 NISSAN PIONEER" },
    { pos: 31, nombre: "Matias Salinas", equipo: "17 Jordan Grand Prix" },
    { pos: 32, nombre: "Álvaro Redondo", equipo: "36 CTC VCR FTSE" },
  ],
  jornadas: [],
};

var ESCUDERIAS = [
  {
    nombre: "Williams Racing",
    fondo: "#0782f9",
    texto: "#ffffff",
    capitan: "Alan Campos",
    pilotos: ["Alan Campos", "Lorena Portillo", "Ramonet Triki Trake", "Vasvo Lao"],
  },
  {
    nombre: "Titan F1 Team",
    fondo: "#d7d7d7",
    texto: "#101316",
    capitan: "Aimar Pedreira Sanchez",
    pilotos: ["Aimar Pedreira Sanchez", "1C3M4N .", "Fab Man", "Francesco Di Molfetta"],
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
    fondo: "#ff9800",
    texto: "#101316",
    capitan: "Matias Salinas",
    pilotos: ["Matias Salinas", "Blake Ezeh", "Bongain François", "Юрий Клинских"],
  },
  {
    nombre: "Ferrari",
    fondo: "#f3290e",
    texto: "#101316",
    capitan: "Samuel Guevara Salazar",
    pilotos: ["Samuel Guevara Salazar", "Dionysis Kalamakis", "Javier Fernández", "Leandro Fernández"],
  },
  {
    nombre: "CRT Competition",
    fondo: "#008f00",
    texto: "#101316",
    capitan: "Alexis Iceman",
    pilotos: ["Alexis Iceman", "Fran White", "Julio Maidana", "Leo Ferreira"],
  },
  {
    nombre: "Campos Racing F1",
    fondo: "#111315",
    texto: "#ffffff",
    capitan: "Cristian Ezpeleta",
    pilotos: ["Cristian Ezpeleta", "Chema Burgués", "José Ortiz", "Romus Toras"],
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
