// Store graphics copy, one entry per Play listing language.
// slides[i] pairs with ../src/frames/f{i+1}.jpg.
window.CAPTIONS = {
  'en-US': {
    eyebrow: '90S ANIME SCI-FI BULLET HELL',
    tagline: 'NINE FLOORS DOWN · ONE CORE · NO WAY BACK UP',
    slides: [
      ['SURVIVE THE DUNGEON', 'Every floor is generated fresh'],
      ['ROLL THROUGH BULLET HELL', 'Untouchable for a heartbeat'],
      ['CHAIN EVERY KILL', 'Lightning, fire and OVERDRIVE'],
      ['POWER UP MID-FIGHT', 'Gems that change how you shoot'],
      ['NINE FLOORS DOWN', 'Six zones, each with its own hazard'],
      ['FACE THE MATRIARCH', 'One core. No way back up.'],
    ],
  },
  'fr-FR': {
    eyebrow: 'BULLET HELL SF FAÇON ANIME 90S',
    tagline: 'NEUF ÉTAGES · UN CŒUR · AUCUN RETOUR',
    slides: [
      ['SURVIVEZ AU DONJON', 'Chaque étage est généré à neuf'],
      ['ESQUIVEZ LE DÉLUGE DE BALLES', 'Une roulade, et vous êtes intouchable'],
      ['ENCHAÎNEZ LES ÉLIMINATIONS', 'Foudre, feu et OVERDRIVE'],
      ['AMÉLIOREZ VOS TIRS', 'Des gemmes qui changent la donne'],
      ['NEUF ÉTAGES SOUS TERRE', 'Six zones, chacune son danger'],
      ['AFFRONTEZ LA MATRIARCHE', 'Un cœur. Aucun retour possible.'],
    ],
  },
  'es-ES': {
    eyebrow: 'BULLET HELL SCI-FI ANIME DE LOS 90',
    tagline: 'NUEVE PISOS · UN NÚCLEO · SIN RETORNO',
    slides: [
      ['SOBREVIVE A LA MAZMORRA', 'Cada piso se genera de nuevo'],
      ['RUEDA ENTRE LAS BALAS', 'Intocable durante un instante'],
      ['ENCADENA CADA BAJA', 'Rayos, fuego y OVERDRIVE'],
      ['MEJORA TUS DISPAROS', 'Gemas que cambian el combate'],
      ['NUEVE PISOS BAJO TIERRA', 'Seis zonas, cada una con su peligro'],
      ['ENFRENTA A LA MATRIARCA', 'Un núcleo. Sin vuelta atrás.'],
    ],
  },
  'it-IT': {
    eyebrow: 'BULLET HELL SCI-FI STILE ANIME ANNI 90',
    tagline: 'NOVE PIANI · UN NUCLEO · NESSUN RITORNO',
    slides: [
      ['SOPRAVVIVI AL DUNGEON', 'Ogni piano è generato da zero'],
      ['ROTOLA TRA I PROIETTILI', 'Intoccabile per un istante'],
      ['CONCATENA LE UCCISIONI', 'Fulmini, fuoco e OVERDRIVE'],
      ['POTENZIA I TUOI COLPI', 'Gemme che cambiano lo scontro'],
      ['NOVE PIANI SOTTOTERRA', 'Sei zone, ognuna con il suo pericolo'],
      ['AFFRONTA LA MATRIARCA', 'Un nucleo. Nessuna via di ritorno.'],
    ],
  },
  'pt-BR': {
    eyebrow: 'BULLET HELL SCI-FI ESTILO ANIME ANOS 90',
    tagline: 'NOVE ANDARES · UM NÚCLEO · SEM VOLTA',
    slides: [
      ['SOBREVIVA À MASMORRA', 'Cada andar é gerado do zero'],
      ['ROLE ENTRE AS BALAS', 'Intocável por um instante'],
      ['ENCADEIE CADA ABATE', 'Raios, fogo e OVERDRIVE'],
      ['TURBINE SEUS TIROS', 'Gemas que mudam o combate'],
      ['NOVE ANDARES ABAIXO', 'Seis zonas, cada uma com seu perigo'],
      ['ENFRENTE A MATRIARCA', 'Um núcleo. Sem volta.'],
    ],
  },
  'de-DE': {
    eyebrow: 'SCI-FI-BULLET-HELL IM 90ER-ANIME-STIL',
    tagline: 'NEUN ETAGEN · EIN KERN · KEIN ZURÜCK',
    slides: [
      ['ÜBERLEBE DEN DUNGEON', 'Jede Etage wird neu generiert'],
      ['ROLL DURCH DEN KUGELHAGEL', 'Für einen Moment unverwundbar'],
      ['VERKETTE JEDEN KILL', 'Blitze, Feuer und OVERDRIVE'],
      ['VERSTÄRKE DEINE SCHÜSSE', 'Kristalle, die den Kampf drehen'],
      ['NEUN ETAGEN IN DIE TIEFE', 'Sechs Zonen, jede mit eigener Gefahr'],
      ['STELL DICH DER MATRIARCHIN', 'Ein Kern. Kein Weg zurück.'],
    ],
  },
};
// Frames whose HUD shows the old zone name get a patched label (frame px, 1080 grid).
window.PATCHES = { 4: 'THE DREAD CHAMBER 7/9', 6: 'THE DREAD CHAMBER 9/9' };
