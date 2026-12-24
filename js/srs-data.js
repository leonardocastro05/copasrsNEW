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
    fondo: "#3eff4b",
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
    fondo: "#034703",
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

// Keep each matchup attached to its manager when teams rename between races.
SRS.jornadas.forEach(function (jornada) {
  jornada.enfrentamientos.forEach(function (enfrentamiento) {
    var pilotoA = SRS.pilotos.find(function (piloto) { return piloto.equipo === enfrentamiento.equipoA; });
    var pilotoB = SRS.pilotos.find(function (piloto) { return piloto.equipo === enfrentamiento.equipoB; });
    enfrentamiento.managerA = pilotoA.nombre;
    enfrentamiento.managerB = pilotoB.nombre;
  });
});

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

var EQUIPOS_T43_J2 = {
  "Fab Man": "11 Racing Club",
  "Gonzalo Matias Salinas": "17 Jordan Grand Prix",
  "Jorge Fernández": "12 Kimoa Racing F1 Team",
  "Юрий Клинских": "Сектор Газа",
  "Leandro Fernández": "71 Scuderia Ferrari",
  "Valdi CT": "777 Renault Qatar Airways Kimoa",
  "Romus Toras": "50 Rizia Royal Racing",
  "Leoo Ferreira": "TheGoat Ferreira",
  "Bruno Leal": "Red Bull Argen",
  "Milite Ignoto": "Patria Italia",
  "Lorena Portillo": "01 FORD MUSTANG",
  "Julio Maidana": "50 CRT F1 Team",
  "Jᴀᴠɪᴇʀ Gɪᴏᴠɪɴᴀᴢᴢɪ": "313 Scuderia Ferrari",
  "Samuel Guevara Salazar": "211 Scuderia Ferrari",
  "Bongain François": "83 Foxtrot",
  "Alexis Iceman": "00 CRT Competition",
  "Blake Ezeh": "260 BRAWN Allwyn Academy",
  "Cristian Ezpeleta": "99 Campos Racing F1",
  "Vasvo Lao": "55 Williams F1 Team",
  "Chema Burgues": "24 NISSAN PIONEER",
  "Alan Campos": "43 Williams Racing",
  "Roma Dos": "Roma Astur",
  "Antonio Pinillos": "Infiniti Red Bull Racing F1 Team",
  "Aimar Pedreira Sanchez": "Titán F1 Team",
  "Dionysis Kalamakis": "21 Scuderia Ferrari by Vitality Motorsports",
  "José Ortiz": "43 Campos Racing F1",
  "Álvaro Redondo": "36 RBRF1 FTSE",
  "Carlos Fragoso": "03 Kimoa Racing",
  "André Prov": "Tortuga",
  "1C3M4N .": "PREMA RACING",
  "Ruben Ramirez": "25 Alpine OxxO",
  "Ramonet Triki Trake": "WILLIAMS RACIN 20",
};

SRS.pilotos.forEach(function (piloto) {
  piloto.equipo = EQUIPOS_T43_J2[piloto.nombre];
});

SRS.jornadas.slice(2).forEach(function (jornada) {
  jornada.enfrentamientos.forEach(function (enfrentamiento) {
    enfrentamiento.equipoA = EQUIPOS_T43_J2[enfrentamiento.managerA];
    enfrentamiento.equipoB = EQUIPOS_T43_J2[enfrentamiento.managerB];
  });
});

var RESULTADO_J2 = {
  fuente: "https://igpmanager.com/app/d=result&id=70383009&tab=race",
  fuenteQualy: "https://igpmanager.com/app/d=result&id=70383009&tab=qualifying",
  vueltaRapida: "211 Scuderia Ferrari",
  sancionadosSinL: [],
  posiciones: {
    "11 Racing Club": 1,
    "17 Jordan Grand Prix": 2,
    "12 Kimoa Racing F1 Team": 3,
    "Сектор Газа": 4,
    "71 Scuderia Ferrari": 5,
    "777 Renault Qatar Airways Kimoa": 6,
    "50 Rizia Royal Racing": 7,
    "TheGoat Ferreira": 8,
    "Red Bull Argen": 9,
    "Patria Italia": 10,
    "01 FORD MUSTANG": 11,
    "50 CRT F1 Team": 12,
    "313 Scuderia Ferrari": 13,
    "211 Scuderia Ferrari": 14,
    "83 Foxtrot": 15,
    "00 CRT Competition": 16,
    "260 BRAWN Allwyn Academy": 17,
    "99 Campos Racing F1": 18,
    "55 Williams F1 Team": 19,
    "24 NISSAN PIONEER": 20,
    "43 Williams Racing": 21,
    "Roma Astur": 22,
    "Infiniti Red Bull Racing F1 Team": 23,
    "Titán F1 Team": 24,
    "21 Scuderia Ferrari by Vitality Motorsports": 25,
    "43 Campos Racing F1": 26,
    "36 RBRF1 FTSE": 27,
    "03 Kimoa Racing": 28,
    "Tortuga": 29,
    "PREMA RACING": 30,
    "WILLIAMS RACIN 20": 31,
    "25 Alpine OxxO": 32,
  },
  qualy: {
    "55 Williams F1 Team": 1,
    "43 Williams Racing": 2,
    "01 FORD MUSTANG": 3,
    "211 Scuderia Ferrari": 4,
    "TheGoat Ferreira": 5,
    "Patria Italia": 6,
    "Red Bull Argen": 7,
    "PREMA RACING": 8,
    "WILLIAMS RACIN 20": 9,
    "Roma Astur": 10,
    "12 Kimoa Racing F1 Team": 11,
    "71 Scuderia Ferrari": 12,
    "00 CRT Competition": 13,
    "313 Scuderia Ferrari": 14,
    "Сектор Газа": 15,
    "260 BRAWN Allwyn Academy": 16,
    "50 Rizia Royal Racing": 17,
    "11 Racing Club": 18,
    "50 CRT F1 Team": 19,
    "99 Campos Racing F1": 20,
    "03 Kimoa Racing": 21,
    "83 Foxtrot": 22,
    "17 Jordan Grand Prix": 23,
    "24 NISSAN PIONEER": 24,
    "Infiniti Red Bull Racing F1 Team": 25,
    "43 Campos Racing F1": 26,
    "21 Scuderia Ferrari by Vitality Motorsports": 27,
    "36 RBRF1 FTSE": 28,
    "777 Renault Qatar Airways Kimoa": 29,
    "Titán F1 Team": 30,
    "Tortuga": 31,
    "25 Alpine OxxO": 32,
  },
};

function aplicarResultadoJ2(jornada, resultado) {
  var equipoPorManager = EQUIPOS_T43_J2;
  jornada.enfrentamientos.forEach(function (enfrentamiento) {
    enfrentamiento.equipoA = equipoPorManager[enfrentamiento.managerA];
    enfrentamiento.equipoB = equipoPorManager[enfrentamiento.managerB];
    var posA = resultado.posiciones[enfrentamiento.equipoA];
    var posB = resultado.posiciones[enfrentamiento.equipoB];
    var qualyA = resultado.qualy[enfrentamiento.equipoA];
    var qualyB = resultado.qualy[enfrentamiento.equipoB];
    if (!posA || !posB || !qualyA || !qualyB) {
      throw new Error("Faltan resultados de carrera o qualy para " + enfrentamiento.equipoA + " / " + enfrentamiento.equipoB);
    }
    enfrentamiento.posA = posA;
    enfrentamiento.posB = posB;
    enfrentamiento.qualyA = qualyA;
    enfrentamiento.qualyB = qualyB;
    enfrentamiento.ganador = posA < posB ? "A" : "B";
    enfrentamiento.vueltaRapida =
      resultado.vueltaRapida === enfrentamiento.equipoA ? "A" :
      resultado.vueltaRapida === enfrentamiento.equipoB ? "B" : null;
    enfrentamiento.sancionA =
      resultado.sancionadosSinL.indexOf(enfrentamiento.equipoA) !== -1 ? "Sin L" : null;
    enfrentamiento.sancionB =
      resultado.sancionadosSinL.indexOf(enfrentamiento.equipoB) !== -1 ? "Sin L" : null;
  });
  jornada.completada = true;
  jornada.resultado = {
    fuente: resultado.fuente,
    fuenteQualy: resultado.fuenteQualy,
    importado: true,
  };
}

aplicarResultadoJ2(SRS.jornadas[1], RESULTADO_J2);

var RESULTADO_J3 = {
  fuente: "https://igpmanager.com/app/d=result&id=70383010&tab=race",
  fuenteQualy: "https://igpmanager.com/app/d=result&id=70383010&tab=qualifying",
  vueltaRapida: "36 RBRF1 FTSE",
  sancionadosSinL: [],
  posiciones: {
    "11 Racing Club": 1,
    "50 Rizia Royal Racing": 2,
    "55 Williams F1 Team": 3,
    "43 Williams Racing": 4,
    "211 Scuderia Ferrari": 5,
    "01 FORD MUSTANG": 6,
    "17 Jordan Grand Prix": 7,
    "71 Scuderia Ferrari": 8,
    "777 Renault Qatar Airways Kimoa": 9,
    "25 Alpine OxxO": 10,
    "TheGoat Ferreira": 11,
    "00 CRT Competition": 12,
    "Сектор Газа": 13,
    "Roma Astur": 14,
    "Tortuga": 15,
    "Red Bull Argen": 16,
    "43 Campos Racing F1": 17,
    "Titán F1 Team": 18,
    "Infiniti Red Bull Racing F1 Team": 19,
    "313 Scuderia Ferrari": 20,
    "99 Campos Racing F1": 21,
    "24 NISSAN PIONEER": 22,
    "83 Foxtrot": 23,
    "260 BRAWN Allwyn Academy": 24,
    "Patria Italia": 25,
    "21 Scuderia Ferrari by Vitality Motorsports": 26,
    "03 Kimoa Racing": 27,
    "12 Kimoa Racing F1 Team": 28,
    "WILLIAMS RACIN 20": 29,
    "PREMA RACING": 30,
    "36 RBRF1 FTSE": 31,
    "50 CRT F1 Team": 32,
  },
  qualy: {
    "55 Williams F1 Team": 1,
    "12 Kimoa Racing F1 Team": 2,
    "PREMA RACING": 3,
    "TheGoat Ferreira": 4,
    "WILLIAMS RACIN 20": 5,
    "03 Kimoa Racing": 6,
    "777 Renault Qatar Airways Kimoa": 7,
    "Titán F1 Team": 8,
    "50 CRT F1 Team": 9,
    "260 BRAWN Allwyn Academy": 10,
    "83 Foxtrot": 11,
    "43 Williams Racing": 12,
    "313 Scuderia Ferrari": 13,
    "Red Bull Argen": 14,
    "00 CRT Competition": 15,
    "Tortuga": 16,
    "21 Scuderia Ferrari by Vitality Motorsports": 17,
    "Roma Astur": 18,
    "71 Scuderia Ferrari": 19,
    "43 Campos Racing F1": 20,
    "11 Racing Club": 21,
    "99 Campos Racing F1": 22,
    "Сектор Газа": 23,
    "17 Jordan Grand Prix": 24,
    "50 Rizia Royal Racing": 25,
    "211 Scuderia Ferrari": 26,
    "01 FORD MUSTANG": 27,
    "24 NISSAN PIONEER": 28,
    "Infiniti Red Bull Racing F1 Team": 29,
    "Patria Italia": 30,
    "25 Alpine OxxO": 31,
    "36 RBRF1 FTSE": 32,
  },
};

function aplicarResultadoJornada(jornada, resultado) {
  jornada.enfrentamientos.forEach(function (enfrentamiento) {
    var posA = resultado.posiciones[enfrentamiento.equipoA];
    var posB = resultado.posiciones[enfrentamiento.equipoB];
    var qualyA = resultado.qualy[enfrentamiento.equipoA];
    var qualyB = resultado.qualy[enfrentamiento.equipoB];
    if (!posA || !posB || !qualyA || !qualyB) {
      throw new Error("Faltan resultados de carrera o qualy para " + enfrentamiento.equipoA + " / " + enfrentamiento.equipoB);
    }
    enfrentamiento.posA = posA;
    enfrentamiento.posB = posB;
    enfrentamiento.qualyA = qualyA;
    enfrentamiento.qualyB = qualyB;
    enfrentamiento.ganador = posA < posB ? "A" : "B";
    enfrentamiento.vueltaRapida =
      resultado.vueltaRapida === enfrentamiento.equipoA ? "A" :
      resultado.vueltaRapida === enfrentamiento.equipoB ? "B" : null;
    enfrentamiento.sancionA =
      resultado.sancionadosSinL.indexOf(enfrentamiento.equipoA) !== -1 ? "Sin L" :
      (resultado.noClasificados || []).indexOf(enfrentamiento.equipoA) !== -1 ? "NC" : null;
    enfrentamiento.sancionB =
      resultado.sancionadosSinL.indexOf(enfrentamiento.equipoB) !== -1 ? "Sin L" :
      (resultado.noClasificados || []).indexOf(enfrentamiento.equipoB) !== -1 ? "NC" : null;
  });
  jornada.completada = true;
  jornada.resultado = {
    fuente: resultado.fuente,
    fuenteQualy: resultado.fuenteQualy,
    importado: true,
  };
}

aplicarResultadoJornada(SRS.jornadas[2], RESULTADO_J3);

var RESULTADO_J4 = {
  fuente: "https://igpmanager.com/app/d=result&id=70383011&tab=race",
  fuenteQualy: "https://igpmanager.com/app/d=result&id=70383011&tab=qualifying",
  vueltaRapida: "Tortuga",
  sancionadosSinL: [],
  noClasificados: ["36 RBRF1 FTSE"],
  posiciones: {
    "11 Racing Club": 1,
    "17 Jordan Grand Prix": 2,
    "71 Scuderia Ferrari": 3,
    "313 Scuderia Ferrari": 4,
    "43 Williams Racing": 5,
    "55 Williams F1 Team": 6,
    "50 Rizia Royal Racing": 7,
    "43 Campos Racing F1": 8,
    "Сектор Газа": 9,
    "Roma Astur": 10,
    "01 FORD MUSTANG": 11,
    "Tortuga": 12,
    "TheGoat Ferreira": 13,
    "211 Scuderia Ferrari": 14,
    "24 NISSAN PIONEER": 15,
    "777 Renault Qatar Airways Kimoa": 16,
    "25 Alpine OxxO": 17,
    "Red Bull Argen": 18,
    "50 CRT F1 Team": 19,
    "00 CRT Competition": 20,
    "12 Kimoa Racing F1 Team": 21,
    "Titán F1 Team": 22,
    "Infiniti Red Bull Racing F1 Team": 23,
    "99 Campos Racing F1": 24,
    "03 Kimoa Racing": 25,
    "WILLIAMS RACIN 20": 26,
    "PREMA RACING": 27,
    "260 BRAWN Allwyn Academy": 28,
    "83 Foxtrot": 29,
    "Patria Italia": 30,
    "21 Scuderia Ferrari by Vitality Motorsports": 31,
    "36 RBRF1 FTSE": 32,
  },
  qualy: {
    "50 CRT F1 Team": 1,
    "03 Kimoa Racing": 2,
    "11 Racing Club": 3,
    "313 Scuderia Ferrari": 4,
    "83 Foxtrot": 5,
    "Titán F1 Team": 6,
    "Patria Italia": 7,
    "PREMA RACING": 8,
    "21 Scuderia Ferrari by Vitality Motorsports": 9,
    "Roma Astur": 10,
    "50 Rizia Royal Racing": 11,
    "43 Williams Racing": 12,
    "71 Scuderia Ferrari": 13,
    "17 Jordan Grand Prix": 14,
    "777 Renault Qatar Airways Kimoa": 15,
    "43 Campos Racing F1": 16,
    "55 Williams F1 Team": 17,
    "12 Kimoa Racing F1 Team": 18,
    "01 FORD MUSTANG": 19,
    "99 Campos Racing F1": 20,
    "Tortuga": 21,
    "Сектор Газа": 22,
    "Red Bull Argen": 23,
    "00 CRT Competition": 24,
    "260 BRAWN Allwyn Academy": 25,
    "25 Alpine OxxO": 26,
    "24 NISSAN PIONEER": 27,
    "TheGoat Ferreira": 28,
    "211 Scuderia Ferrari": 29,
    "Infiniti Red Bull Racing F1 Team": 30,
    "WILLIAMS RACIN 20": 31,
    "36 RBRF1 FTSE": 32,
  },
};

aplicarResultadoJornada(SRS.jornadas[3], RESULTADO_J4);

var RESULTADO_J5 = {
  fuente: "https://igpmanager.com/app/d=result&id=70383012&tab=race",
  fuenteQualy: "https://igpmanager.com/app/d=result&id=70383012&tab=qualifying",
  vueltaRapida: "99 Campos Racing F1",
  sancionadosSinL: [],
  noClasificados: ["PREMA RACING", "03 Kimoa Racing"],
  posiciones: {
    "Tortuga": 1,
    "11 Racing Club": 2,
    "71 Scuderia Ferrari": 3,
    "01 FORD MUSTANG": 4,
    "17 Jordan Grand Prix": 5,
    "313 Scuderia Ferrari": 6,
    "Сектор Газа": 7,
    "55 Williams F1 Team": 8,
    "211 Scuderia Ferrari": 9,
    "43 Campos Racing F1": 10,
    "50 Rizia Royal Racing": 11,
    "777 Renault Qatar Airways Kimoa": 12,
    "43 Williams Racing": 13,
    "25 Alpine OxxO": 14,
    "12 Kimoa Racing F1 Team": 15,
    "Roma Astur": 16,
    "Red Bull Argen": 17,
    "99 Campos Racing F1": 18,
    "83 Foxtrot": 19,
    "00 CRT Competition": 20,
    "24 NISSAN PIONEER": 21,
    "TheGoat Ferreira": 22,
    "Patria Italia": 23,
    "260 BRAWN Allwyn Academy": 24,
    "Titán F1 Team": 25,
    "21 Scuderia Ferrari by Vitality Motorsports": 26,
    "50 CRT F1 Team": 27,
    "Infiniti Red Bull Racing F1 Team": 28,
    "36 RBRF1 FTSE": 29,
    "WILLIAMS RACIN 20": 30,
    "PREMA RACING": 31,
    "03 Kimoa Racing": 32,
  },
  qualy: {
    "777 Renault Qatar Airways Kimoa": 1,
    "Tortuga": 2,
    "43 Campos Racing F1": 3,
    "03 Kimoa Racing": 4,
    "25 Alpine OxxO": 5,
    "17 Jordan Grand Prix": 6,
    "11 Racing Club": 7,
    "01 FORD MUSTANG": 8,
    "12 Kimoa Racing F1 Team": 9,
    "36 RBRF1 FTSE": 10,
    "50 CRT F1 Team": 11,
    "Titán F1 Team": 12,
    "50 Rizia Royal Racing": 13,
    "Red Bull Argen": 14,
    "260 BRAWN Allwyn Academy": 15,
    "Сектор Газа": 16,
    "83 Foxtrot": 17,
    "Infiniti Red Bull Racing F1 Team": 18,
    "24 NISSAN PIONEER": 19,
    "WILLIAMS RACIN 20": 20,
    "99 Campos Racing F1": 21,
    "43 Williams Racing": 22,
    "313 Scuderia Ferrari": 23,
    "71 Scuderia Ferrari": 24,
    "55 Williams F1 Team": 25,
    "211 Scuderia Ferrari": 26,
    "21 Scuderia Ferrari by Vitality Motorsports": 27,
    "PREMA RACING": 28,
    "00 CRT Competition": 29,
    "Patria Italia": 30,
    "Roma Astur": 31,
    "TheGoat Ferreira": 32,
  },
};

aplicarResultadoJornada(SRS.jornadas[4], RESULTADO_J5);

var RESULTADO_J6 = {
  fuente: "https://igpmanager.com/app/d=result&id=70383013&tab=race",
  fuenteQualy: "https://igpmanager.com/app/d=result&id=70383013&tab=qualifying",
  vueltaRapida: "17 Jordan Grand Prix",
  sancionadosSinL: [],
  noClasificados: [],
  posiciones: {
    "01 FORD MUSTANG": 1,
    "17 Jordan Grand Prix": 2,
    "24 NISSAN PIONEER": 3,
    "Сектор Газа": 4,
    "00 CRT Competition": 5,
    "Tortuga": 6,
    "313 Scuderia Ferrari": 7,
    "25 Alpine OxxO": 8,
    "TheGoat Ferreira": 9,
    "11 Racing Club": 10,
    "Patria Italia": 11,
    "50 Rizia Royal Racing": 12,
    "55 Williams F1 Team": 13,
    "777 Renault Qatar Airways Kimoa": 14,
    "71 Scuderia Ferrari": 15,
    "Roma Astur": 16,
    "99 Campos Racing F1": 17,
    "43 Williams Racing": 18,
    "43 Campos Racing F1": 19,
    "Red Bull Argen": 20,
    "83 Foxtrot": 21,
    "Infiniti Red Bull Racing F1 Team": 22,
    "211 Scuderia Ferrari": 23,
    "Titán F1 Team": 24,
    "03 Kimoa Racing": 25,
    "12 Kimoa Racing F1 Team": 26,
    "50 CRT F1 Team": 27,
    "PREMA RACING": 28,
    "21 Scuderia Ferrari by Vitality Motorsports": 29,
    "WILLIAMS RACIN 20": 30,
    "36 RBRF1 FTSE": 31,
    "260 BRAWN Allwyn Academy": 32,
  },
  qualy: {
    "Infiniti Red Bull Racing F1 Team": 1,
    "313 Scuderia Ferrari": 2,
    "WILLIAMS RACIN 20": 3,
    "Roma Astur": 4,
    "TheGoat Ferreira": 5,
    "Patria Italia": 6,
    "17 Jordan Grand Prix": 7,
    "00 CRT Competition": 8,
    "Tortuga": 9,
    "Red Bull Argen": 10,
    "Сектор Газа": 11,
    "99 Campos Racing F1": 12,
    "43 Campos Racing F1": 13,
    "03 Kimoa Racing": 14,
    "01 FORD MUSTANG": 15,
    "50 Rizia Royal Racing": 16,
    "211 Scuderia Ferrari": 17,
    "24 NISSAN PIONEER": 18,
    "11 Racing Club": 19,
    "12 Kimoa Racing F1 Team": 20,
    "25 Alpine OxxO": 21,
    "71 Scuderia Ferrari": 22,
    "777 Renault Qatar Airways Kimoa": 23,
    "50 CRT F1 Team": 24,
    "43 Williams Racing": 25,
    "55 Williams F1 Team": 26,
    "83 Foxtrot": 27,
    "PREMA RACING": 28,
    "260 BRAWN Allwyn Academy": 29,
    "21 Scuderia Ferrari by Vitality Motorsports": 30,
    "Titán F1 Team": 31,
    "36 RBRF1 FTSE": 32,
  },
};

aplicarResultadoJornada(SRS.jornadas[5], RESULTADO_J6);

var RESULTADO_J7 = {
  fuente: "https://igpmanager.com/app/d=result&id=70383014&tab=race",
  fuenteQualy: "https://igpmanager.com/app/d=result&id=70383014&tab=qualifying",
  vueltaRapida: "777 Renault Qatar Airways Kimoa",
  sancionadosSinL: [],
  noClasificados: ["50 CRT F1 Team", "71 Scuderia Ferrari"],
  posiciones: {
    "777 Renault Qatar Airways Kimoa": 1,
    "50 Rizia Royal Racing": 2,
    "Сектор Газа": 3,
    "Infiniti Red Bull Racing F1 Team": 4,
    "55 Williams F1 Team": 5,
    "11 Racing Club": 6,
    "43 Williams Racing": 7,
    "43 Campos Racing F1": 8,
    "Tortuga": 9,
    "Patria Italia": 10,
    "17 Jordan Grand Prix": 11,
    "211 Scuderia Ferrari": 12,
    "03 Kimoa Racing": 13,
    "24 NISSAN PIONEER": 14,
    "25 Alpine OxxO": 15,
    "01 FORD MUSTANG": 16,
    "00 CRT Competition": 17,
    "Roma Astur": 18,
    "TheGoat Ferreira": 19,
    "83 Foxtrot": 20,
    "21 Scuderia Ferrari by Vitality Motorsports": 21,
    "99 Campos Racing F1": 22,
    "313 Scuderia Ferrari": 23,
    "Titán F1 Team": 24,
    "WILLIAMS RACIN 20": 25,
    "36 RBRF1 FTSE": 26,
    "12 Kimoa Racing F1 Team": 27,
    "Red Bull Argen": 28,
    "260 BRAWN Allwyn Academy": 29,
    "PREMA RACING": 30,
    "50 CRT F1 Team": 31,
    "71 Scuderia Ferrari": 32,
  },
  qualy: {
    "55 Williams F1 Team": 1,
    "11 Racing Club": 2,
    "12 Kimoa Racing F1 Team": 3,
    "313 Scuderia Ferrari": 4,
    "Tortuga": 5,
    "777 Renault Qatar Airways Kimoa": 6,
    "43 Williams Racing": 7,
    "TheGoat Ferreira": 8,
    "17 Jordan Grand Prix": 9,
    "Roma Astur": 10,
    "01 FORD MUSTANG": 11,
    "00 CRT Competition": 12,
    "Сектор Газа": 13,
    "260 BRAWN Allwyn Academy": 14,
    "71 Scuderia Ferrari": 15,
    "Titán F1 Team": 16,
    "03 Kimoa Racing": 17,
    "50 Rizia Royal Racing": 18,
    "211 Scuderia Ferrari": 19,
    "Patria Italia": 20,
    "WILLIAMS RACIN 20": 21,
    "Infiniti Red Bull Racing F1 Team": 22,
    "43 Campos Racing F1": 23,
    "24 NISSAN PIONEER": 24,
    "99 Campos Racing F1": 25,
    "Red Bull Argen": 26,
    "83 Foxtrot": 27,
    "50 CRT F1 Team": 28,
    "PREMA RACING": 29,
    "21 Scuderia Ferrari by Vitality Motorsports": 30,
    "36 RBRF1 FTSE": 31,
    "25 Alpine OxxO": 32,
  },
};

aplicarResultadoJornada(SRS.jornadas[6], RESULTADO_J7);

var RESULTADO_J8 = {
  fuente: "https://igpmanager.com/app/d=result&id=70383015&tab=race",
  fuenteQualy: "https://igpmanager.com/app/d=result&id=70383015&tab=qualifying",
  vueltaRapida: "Infiniti Red Bull Racing F1 Team",
  sancionadosSinL: [],
  noClasificados: [],
  posiciones: {
    "43 Williams Racing": 1,
    "71 Scuderia Ferrari": 2,
    "777 Renault Qatar Airways Kimoa": 3,
    "Сектор Газа": 4,
    "00 CRT Competition": 5,
    "11 Racing Club": 6,
    "TheGoat Ferreira": 7,
    "17 Jordan Grand Prix": 8,
    "313 Scuderia Ferrari": 9,
    "01 FORD MUSTANG": 10,
    "50 Rizia Royal Racing": 11,
    "Tortuga": 12,
    "24 NISSAN PIONEER": 13,
    "55 Williams F1 Team": 14,
    "12 Kimoa Racing F1 Team": 15,
    "Roma Astur": 16,
    "Infiniti Red Bull Racing F1 Team": 17,
    "03 Kimoa Racing": 18,
    "43 Campos Racing F1": 19,
    "211 Scuderia Ferrari": 20,
    "25 Alpine OxxO": 21,
    "99 Campos Racing F1": 22,
    "Titán F1 Team": 23,
    "83 Foxtrot": 24,
    "Patria Italia": 25,
    "21 Scuderia Ferrari by Vitality Motorsports": 26,
    "Red Bull Argen": 27,
    "50 CRT F1 Team": 28,
    "WILLIAMS RACIN 20": 29,
    "36 RBRF1 FTSE": 30,
    "PREMA RACING": 31,
    "260 BRAWN Allwyn Academy": 32,
  },
  qualy: {
    "43 Williams Racing": 1,
    "71 Scuderia Ferrari": 2,
    "313 Scuderia Ferrari": 3,
    "01 FORD MUSTANG": 4,
    "12 Kimoa Racing F1 Team": 5,
    "11 Racing Club": 6,
    "17 Jordan Grand Prix": 7,
    "Red Bull Argen": 8,
    "777 Renault Qatar Airways Kimoa": 9,
    "24 NISSAN PIONEER": 10,
    "00 CRT Competition": 11,
    "43 Campos Racing F1": 12,
    "50 Rizia Royal Racing": 13,
    "55 Williams F1 Team": 14,
    "211 Scuderia Ferrari": 15,
    "03 Kimoa Racing": 16,
    "Infiniti Red Bull Racing F1 Team": 17,
    "50 CRT F1 Team": 18,
    "99 Campos Racing F1": 19,
    "21 Scuderia Ferrari by Vitality Motorsports": 20,
    "Сектор Газа": 21,
    "Titán F1 Team": 22,
    "Tortuga": 23,
    "Roma Astur": 24,
    "25 Alpine OxxO": 25,
    "TheGoat Ferreira": 26,
    "83 Foxtrot": 27,
    "Patria Italia": 28,
    "WILLIAMS RACIN 20": 29,
    "36 RBRF1 FTSE": 30,
    "PREMA RACING": 31,
    "260 BRAWN Allwyn Academy": 32,
  },
};

aplicarResultadoJornada(SRS.jornadas[7], RESULTADO_J8);
