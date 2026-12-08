// Builds the Dread Chamber landing site into site/public: one static page per language
// (/ = English, /fr/, /es/, /it/, /pt/, /de/), the privacy policy, sitemap, robots and app-ads.txt.
//   node site/build.mjs && (cd site && npx wrangler deploy)
// Images are prepared separately into site/public/img (see README).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pub = join(here, 'public');
const HOST = 'https://dreadchamber.alpinecode.tech';
const PKG = 'io.dreadchamber.app';
const PLAY = (hl) => `https://play.google.com/store/apps/details?id=${PKG}&hl=${hl}`;
const ADMOB_PUB = 'pub-3147810181691109';
const CONTACT = 'fanech.lucas@gmail.com';
const listing = JSON.parse(readFileSync(join(here, '..', 'store', 'listing.json'), 'utf8')).listings;

const LANGS = [
  { code: 'en', store: 'en-US', path: '/', hl: 'en', og: 'en_US' },
  { code: 'fr', store: 'fr-FR', path: '/fr/', hl: 'fr', og: 'fr_FR' },
  { code: 'es', store: 'es-ES', path: '/es/', hl: 'es', og: 'es_ES' },
  { code: 'it', store: 'it-IT', path: '/it/', hl: 'it', og: 'it_IT' },
  { code: 'pt', store: 'pt-BR', path: '/pt/', hl: 'pt_BR', og: 'pt_BR' },
  { code: 'de', store: 'de-DE', path: '/de/', hl: 'de', og: 'de_DE' },
];

// Page copy. Facts match the build and the store listing.
const T = {
  en: {
    title: 'Dread Chamber – Roguelite Dungeon Shooter & Bullet Hell for Android',
    desc: 'Dread Chamber is a free roguelite dungeon shooter for Android: twin-stick bullet hell in 90s anime sci-fi style, nine procedurally generated floors, RPG-style implant builds. Plays offline.',
    eyebrow: '90s anime sci-fi bullet hell',
    h1: 'Nine floors down.<br>One core.<br><em>No way back up.</em>',
    lead: 'A roguelite dungeon crawler and top-down twin-stick shooter for fans of action RPGs and bullet hell. Every descent is generated fresh: roll through the storm of rounds, build your operative and silence the core.',
    free: 'Free · Android · Plays offline',
    trailer: 'Watch the trailer',
    shots: 'In the dungeon',
    featTitle: 'Why players dive in',
    features: [
      ['🎲', 'Roguelite dungeon crawler', 'Six zones and nine floors, generated fresh on every run, with about fifty hand-built rooms mixed in. No two descents play the same.'],
      ['💥', 'Real bullet hell', 'Patterns of rounds fill the screen. A roll makes you untouchable for a heartbeat: when you can\'t dodge, roll straight through.'],
      ['🧬', 'RPG-style builds', 'Pick one of three implants after every floor: faster rolls, armor, quicker reloads, life drain. Stack them into a new build each run.'],
      ['⚡', 'Four guns, three powers', 'Hornet, Kestrel, Breaker and Lance. Chain lightning with ARC, set the floor alight with FLARE, wipe the screen with OVERDRIVE.'],
      ['🗺️', 'Rooms with a job', 'Hold a generator, raid a vault, run a gauntlet of sentry guns or hunt the courier with the keycard. Then face the Matriarch.'],
      ['🎮', 'Made for touch', 'Twin-stick controls built for landscape play, a fully voiced radio and an anime look straight out of a 90s sci-fi film.'],
    ],
    faqTitle: 'Questions',
    faq: [
      ['Is Dread Chamber free?', 'Yes. The game is free with no in-app purchases. When you fall, you can choose to watch a short video to revive once per run; no ad ever plays unless you ask for it.'],
      ['Does it work offline?', 'Yes, the whole game plays offline. Only the optional revive video needs a connection.'],
      ['Is it a roguelike?', 'It is a roguelite: floors are procedurally generated, every run starts fresh and the implants you pick shape your build.'],
      ['What languages does the game support?', 'The game\'s interface and voices are in English. The store page is available in English, French, Spanish, Italian, Portuguese and German.'],
    ],
    finalTitle: 'Ready to go down?',
    privacy: 'Privacy policy', contact: 'Contact', credit: 'Based on Hollowcore by Kevin Ngo (MIT licence).',
    badgeAlt: 'Get it on Google Play', lang: 'Language',
  },
  fr: {
    title: 'Dread Chamber – Roguelite, shooter de donjon et bullet hell sur Android',
    desc: 'Dread Chamber est un roguelite de donjon gratuit sur Android : shooter bullet hell twin-stick au style anime SF des années 90, neuf étages générés aléatoirement, builds d\'implants façon RPG. Jouable hors ligne.',
    eyebrow: 'Bullet hell SF façon anime 90s',
    h1: 'Neuf étages sous terre.<br>Un cœur.<br><em>Aucun retour.</em>',
    lead: 'Un roguelite d\'exploration de donjon et un shooter twin-stick en vue de dessus, pour les fans d\'action-RPG et de bullet hell. Chaque descente est générée à neuf : traversez la pluie de projectiles, faites évoluer votre agente et éteignez le cœur.',
    free: 'Gratuit · Android · Jouable hors ligne',
    trailer: 'Voir la bande-annonce',
    shots: 'Dans le donjon',
    featTitle: 'Pourquoi on y plonge',
    features: [
      ['🎲', 'Roguelite de donjon', 'Six zones et neuf étages générés à chaque partie, avec une cinquantaine de salles conçues à la main. Aucune descente ne se ressemble.'],
      ['💥', 'Un vrai bullet hell', 'Les salves envahissent l\'écran. Une roulade vous rend intouchable un instant : quand on ne peut pas esquiver, on traverse.'],
      ['🧬', 'Des builds façon RPG', 'Choisissez un implant parmi trois après chaque étage : roulades, armure, rechargement, vol de vie. Cumulez-les pour un build unique.'],
      ['⚡', 'Quatre armes, trois pouvoirs', 'Hornet, Kestrel, Breaker et Lance. La foudre d\'ARC, le feu de FLARE et OVERDRIVE qui efface tous les tirs.'],
      ['🗺️', 'Des salles avec une mission', 'Tenez un générateur, pillez un coffre, traversez un couloir de tourelles ou traquez le coursier. Puis affrontez la Matriarche.'],
      ['🎮', 'Pensé pour le tactile', 'Commandes double stick pour jouer à l\'horizontale, dialogues radio doublés et un style anime tout droit sorti d\'un film SF des années 90.'],
    ],
    faqTitle: 'Questions',
    faq: [
      ['Dread Chamber est-il gratuit ?', 'Oui, sans achat intégré. Quand vous tombez, vous pouvez choisir de regarder une courte vidéo pour revenir une fois par partie ; aucune pub ne s\'affiche sans votre demande.'],
      ['Peut-on jouer hors ligne ?', 'Oui, tout le jeu fonctionne hors ligne. Seule la vidéo facultative de résurrection demande une connexion.'],
      ['Est-ce un roguelike ?', 'C\'est un roguelite : les étages sont générés aléatoirement, chaque partie repart de zéro et vos implants façonnent votre build.'],
      ['En quelle langue est le jeu ?', 'L\'interface et les voix sont en anglais. La fiche du store existe en français, anglais, espagnol, italien, portugais et allemand.'],
    ],
    finalTitle: 'Prêt à descendre ?',
    privacy: 'Politique de confidentialité', contact: 'Contact', credit: 'D\'après Hollowcore de Kevin Ngo (licence MIT).',
    badgeAlt: 'Disponible sur Google Play', lang: 'Langue',
  },
  es: {
    title: 'Dread Chamber – Roguelite, shooter de mazmorras y bullet hell para Android',
    desc: 'Dread Chamber es un roguelite de mazmorras gratis para Android: shooter bullet hell twin-stick con estilo anime sci-fi de los 90, nueve pisos generados al azar y builds de implantes al estilo RPG. Sin conexión.',
    eyebrow: 'Bullet hell sci-fi anime de los 90',
    h1: 'Nueve pisos bajo tierra.<br>Un núcleo.<br><em>Sin retorno.</em>',
    lead: 'Un roguelite de exploración de mazmorras y shooter twin-stick con vista cenital, para fans de los RPG de acción y el bullet hell. Cada descenso es nuevo: atraviesa la tormenta de balas, mejora a tu agente y apaga el núcleo.',
    free: 'Gratis · Android · Sin conexión',
    trailer: 'Ver el tráiler',
    shots: 'En la mazmorra',
    featTitle: 'Por qué engancha',
    features: [
      ['🎲', 'Roguelite de mazmorras', 'Seis zonas y nueve pisos generados en cada partida, con unas cincuenta salas hechas a mano. Ningún descenso se repite.'],
      ['💥', 'Bullet hell de verdad', 'Las ráfagas llenan la pantalla. Al rodar eres intocable un instante: si no puedes esquivar, atraviesa.'],
      ['🧬', 'Builds al estilo RPG', 'Tras cada piso eliges uno de tres implantes: rodar, armadura, recarga, robo de vida. Combínalos en una build nueva cada vez.'],
      ['⚡', 'Cuatro armas, tres poderes', 'Hornet, Kestrel, Breaker y Lance. Rayos con ARC, fuego con FLARE y OVERDRIVE para borrar todas las balas.'],
      ['🗺️', 'Salas con un objetivo', 'Defiende un generador, asalta una cámara, cruza un pasillo de torretas o persigue al mensajero. Y luego, la Matriarca.'],
      ['🎮', 'Hecho para pantalla táctil', 'Doble stick para jugar en horizontal, diálogos de radio con voz y un estilo anime de película sci-fi de los 90.'],
    ],
    faqTitle: 'Preguntas',
    faq: [
      ['¿Dread Chamber es gratis?', 'Sí, sin compras integradas. Al caer puedes ver un vídeo corto para revivir una vez por partida; nunca se muestra un anuncio si no lo pides.'],
      ['¿Funciona sin conexión?', 'Sí, todo el juego funciona sin conexión. Solo el vídeo opcional para revivir necesita conexión.'],
      ['¿Es un roguelike?', 'Es un roguelite: los pisos se generan al azar, cada partida empieza de cero y los implantes definen tu build.'],
      ['¿En qué idioma está el juego?', 'La interfaz y las voces están en inglés. La ficha de la tienda está en español, inglés, francés, italiano, portugués y alemán.'],
    ],
    finalTitle: '¿Listo para bajar?',
    privacy: 'Política de privacidad', contact: 'Contacto', credit: 'Basado en Hollowcore de Kevin Ngo (licencia MIT).',
    badgeAlt: 'Disponible en Google Play', lang: 'Idioma',
  },
  it: {
    title: 'Dread Chamber – Roguelite, sparatutto nei dungeon e bullet hell per Android',
    desc: 'Dread Chamber è un roguelite nei dungeon gratis per Android: sparatutto bullet hell twin-stick in stile anime sci-fi anni 90, nove piani generati proceduralmente e build di impianti in stile RPG. Si gioca offline.',
    eyebrow: 'Bullet hell sci-fi stile anime anni 90',
    h1: 'Nove piani sottoterra.<br>Un nucleo.<br><em>Nessun ritorno.</em>',
    lead: 'Un roguelite di esplorazione dei dungeon e uno sparatutto twin-stick dall\'alto, per chi ama gli action RPG e i bullet hell. Ogni discesa è nuova: attraversa la tempesta di proiettili, potenzia la tua agente e spegni il nucleo.',
    free: 'Gratis · Android · Si gioca offline',
    trailer: 'Guarda il trailer',
    shots: 'Nel dungeon',
    featTitle: 'Perché non smetti più',
    features: [
      ['🎲', 'Roguelite nei dungeon', 'Sei zone e nove piani generati a ogni partita, con una cinquantina di stanze create a mano. Nessuna discesa è uguale.'],
      ['💥', 'Un vero bullet hell', 'Le raffiche riempiono lo schermo. Una capriola ti rende intoccabile per un istante: se non puoi schivare, passaci attraverso.'],
      ['🧬', 'Build in stile RPG', 'Dopo ogni piano scegli uno tra tre impianti: capriole, armatura, ricarica, furto di vita. Combinali in una build sempre nuova.'],
      ['⚡', 'Quattro armi, tre poteri', 'Hornet, Kestrel, Breaker e Lance. Fulmini con ARC, fiamme con FLARE e OVERDRIVE per cancellare ogni proiettile.'],
      ['🗺️', 'Stanze con un compito', 'Difendi un generatore, saccheggia un caveau, attraversa le torrette o insegui il corriere. Poi affronta la Matriarca.'],
      ['🎮', 'Pensato per il touch', 'Doppio stick per giocare in orizzontale, dialoghi radio doppiati e uno stile anime da film sci-fi anni 90.'],
    ],
    faqTitle: 'Domande',
    faq: [
      ['Dread Chamber è gratis?', 'Sì, senza acquisti in-app. Quando cadi puoi guardare un breve video per rianimarti una volta a partita; nessuna pubblicità parte senza la tua richiesta.'],
      ['Si gioca offline?', 'Sì, tutto il gioco funziona offline. Solo il video facoltativo per rianimarsi richiede una connessione.'],
      ['È un roguelike?', 'È un roguelite: i piani sono generati proceduralmente, ogni partita riparte da zero e gli impianti definiscono la tua build.'],
      ['In che lingua è il gioco?', 'Interfaccia e voci sono in inglese. La scheda dello store è in italiano, inglese, francese, spagnolo, portoghese e tedesco.'],
    ],
    finalTitle: 'Pronto a scendere?',
    privacy: 'Informativa sulla privacy', contact: 'Contatto', credit: 'Basato su Hollowcore di Kevin Ngo (licenza MIT).',
    badgeAlt: 'Disponibile su Google Play', lang: 'Lingua',
  },
  pt: {
    title: 'Dread Chamber – Roguelite, shooter de masmorra e bullet hell para Android',
    desc: 'Dread Chamber é um roguelite de masmorra grátis para Android: shooter bullet hell twin-stick com estilo anime sci-fi dos anos 90, nove andares gerados proceduralmente e builds de implantes no estilo RPG. Funciona offline.',
    eyebrow: 'Bullet hell sci-fi estilo anime anos 90',
    h1: 'Nove andares abaixo.<br>Um núcleo.<br><em>Sem volta.</em>',
    lead: 'Um roguelite de exploração de masmorras e shooter twin-stick com visão de cima, para fãs de RPG de ação e bullet hell. Cada descida é nova: atravesse a tempestade de balas, evolua sua agente e desligue o núcleo.',
    free: 'Grátis · Android · Funciona offline',
    trailer: 'Ver o trailer',
    shots: 'Na masmorra',
    featTitle: 'Por que vicia',
    features: [
      ['🎲', 'Roguelite de masmorra', 'Seis zonas e nove andares gerados a cada partida, com cerca de cinquenta salas feitas à mão. Nenhuma descida se repete.'],
      ['💥', 'Bullet hell de verdade', 'As rajadas tomam a tela. Um rolamento deixa você intocável por um instante: se não der para desviar, atravesse.'],
      ['🧬', 'Builds no estilo RPG', 'Após cada andar, escolha um entre três implantes: rolamento, armadura, recarga, roubo de vida. Combine numa build nova a cada partida.'],
      ['⚡', 'Quatro armas, três poderes', 'Hornet, Kestrel, Breaker e Lance. Raios com ARC, fogo com FLARE e OVERDRIVE para apagar todas as balas.'],
      ['🗺️', 'Salas com uma missão', 'Segure um gerador, saqueie um cofre, atravesse as torretas ou cace o mensageiro. Depois, enfrente a Matriarca.'],
      ['🎮', 'Feito para o toque', 'Duplo analógico para jogar na horizontal, diálogos de rádio dublados e um visual anime de filme sci-fi dos anos 90.'],
    ],
    faqTitle: 'Perguntas',
    faq: [
      ['Dread Chamber é grátis?', 'Sim, sem compras no app. Ao cair, você pode assistir a um vídeo curto para reviver uma vez por partida; nenhum anúncio aparece sem você pedir.'],
      ['Funciona offline?', 'Sim, o jogo inteiro funciona offline. Só o vídeo opcional para reviver precisa de conexão.'],
      ['É um roguelike?', 'É um roguelite: os andares são gerados proceduralmente, cada partida começa do zero e os implantes definem sua build.'],
      ['Em que idioma é o jogo?', 'A interface e as vozes estão em inglês. A página da loja está em português, inglês, francês, espanhol, italiano e alemão.'],
    ],
    finalTitle: 'Pronto para descer?',
    privacy: 'Política de privacidade', contact: 'Contato', credit: 'Baseado em Hollowcore de Kevin Ngo (licença MIT).',
    badgeAlt: 'Disponível no Google Play', lang: 'Idioma',
  },
  de: {
    title: 'Dread Chamber – Roguelite-Dungeon-Shooter & Bullet Hell für Android',
    desc: 'Dread Chamber ist ein kostenloser Roguelite-Dungeon-Shooter für Android: Twin-Stick-Bullet-Hell im Sci-Fi-Anime-Stil der 90er, neun prozedural generierte Etagen und Implantat-Builds wie im RPG. Offline spielbar.',
    eyebrow: 'Sci-Fi-Bullet-Hell im 90er-Anime-Stil',
    h1: 'Neun Etagen tief.<br>Ein Kern.<br><em>Kein Zurück.</em>',
    lead: 'Ein Roguelite-Dungeon-Crawler und Twin-Stick-Shooter von oben für Fans von Action-RPGs und Bullet Hell. Jeder Abstieg ist neu: Roll durch den Kugelhagel, bau deine Agentin aus und bring den Kern zum Schweigen.',
    free: 'Kostenlos · Android · Offline spielbar',
    trailer: 'Trailer ansehen',
    shots: 'Im Dungeon',
    featTitle: 'Darum lässt es dich nicht los',
    features: [
      ['🎲', 'Roguelite-Dungeon-Crawler', 'Sechs Zonen und neun Etagen, bei jedem Lauf neu generiert, dazu rund fünfzig handgebaute Räume. Kein Abstieg gleicht dem anderen.'],
      ['💥', 'Echtes Bullet Hell', 'Geschossmuster füllen den Bildschirm. Eine Rolle macht dich kurz unverwundbar: Wenn du nicht ausweichen kannst, roll hindurch.'],
      ['🧬', 'Builds wie im RPG', 'Nach jeder Etage wählst du eins von drei Implantaten: Rolle, Panzerung, Nachladen, Lebensraub. Kombiniere sie zu immer neuen Builds.'],
      ['⚡', 'Vier Waffen, drei Kräfte', 'Hornet, Kestrel, Breaker und Lance. Kettenblitze mit ARC, Feuer mit FLARE und OVERDRIVE löscht jedes Geschoss.'],
      ['🗺️', 'Räume mit Auftrag', 'Halte einen Generator, plündere einen Tresor, durchquere Geschütztürme oder jag den Kurier. Dann wartet die Matriarchin.'],
      ['🎮', 'Für Touch gemacht', 'Twin-Stick-Steuerung im Querformat, vertonte Funksprüche und ein Anime-Look wie aus einem Sci-Fi-Film der 90er.'],
    ],
    faqTitle: 'Fragen',
    faq: [
      ['Ist Dread Chamber kostenlos?', 'Ja, ohne In-App-Käufe. Wenn du fällst, kannst du ein kurzes Video ansehen und einmal pro Lauf wieder aufstehen; Werbung läuft nur, wenn du sie anforderst.'],
      ['Kann ich offline spielen?', 'Ja, das ganze Spiel läuft offline. Nur das optionale Wiederbelebungsvideo braucht eine Verbindung.'],
      ['Ist es ein Roguelike?', 'Es ist ein Roguelite: Die Etagen werden prozedural generiert, jeder Lauf beginnt neu und deine Implantate formen deinen Build.'],
      ['In welcher Sprache ist das Spiel?', 'Oberfläche und Sprachausgabe sind auf Englisch. Die Store-Seite gibt es auf Deutsch, Englisch, Französisch, Spanisch, Italienisch und Portugiesisch.'],
    ],
    finalTitle: 'Bereit für den Abstieg?',
    privacy: 'Datenschutzerklärung', contact: 'Kontakt', credit: 'Basiert auf Hollowcore von Kevin Ngo (MIT-Lizenz).',
    badgeAlt: 'Jetzt bei Google Play', lang: 'Sprache',
  },
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const EMBLEM = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M6 3h28l9 9v33H15l-9-9z"/><path d="M24 11v19"/><path d="M19 25l5 5 5-5"/><path d="M15 38h18"/></svg>';

const CSS = `@font-face{font-family:Chakra;font-weight:600;font-display:swap;src:url(/fonts/chakra-petch-latin-600-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:Chakra;font-weight:700;font-display:swap;src:url(/fonts/chakra-petch-latin-700-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:Chakra;font-weight:600;font-display:swap;src:url(/fonts/chakra-petch-latin-ext-600-normal.woff2) format('woff2');unicode-range:U+0100-024F}
@font-face{font-family:Chakra;font-weight:700;font-display:swap;src:url(/fonts/chakra-petch-latin-ext-700-normal.woff2) format('woff2');unicode-range:U+0100-024F}
@font-face{font-family:Mono;font-display:swap;src:url(/fonts/share-tech-mono-latin-400-normal.woff2) format('woff2')}
:root{--bg:#050b0c;--g:#86ffbe;--cy:#4fe3c9;--gd:#5d9f86;--paper:#e8f2ee;--amber:#ffb347;--panel:#0a1716}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--paper);font-family:Chakra,'Segoe UI',system-ui,sans-serif;font-weight:600;line-height:1.55;overflow-x:hidden}
img,video{max-width:100%;display:block}a{color:inherit}
.wrap{max-width:1180px;margin:0 auto;padding:0 max(20px,env(safe-area-inset-left))}
.mono{font-family:Mono,ui-monospace,monospace;letter-spacing:.28em;text-transform:uppercase}
.cham{clip-path:polygon(0 0,calc(100% - var(--c,18px)) 0,100% var(--c,18px),100% 100%,var(--c,18px) 100%,0 calc(100% - var(--c,18px)))}
header.bar{position:absolute;inset:0 0 auto;z-index:5}
.bar .wrap{display:flex;align-items:center;justify-content:space-between;gap:14px;padding-top:max(16px,env(safe-area-inset-top));padding-bottom:10px}
.brand{display:flex;align-items:center;gap:12px;text-decoration:none;font-weight:700;letter-spacing:.3em;font-size:15px;white-space:nowrap}
.brand img{width:40px;height:40px;border-radius:10px;border:1px solid #86ffbe55}
.langs{display:flex;flex-wrap:wrap;gap:4px}
.langs a{font-family:Mono,monospace;font-size:13px;letter-spacing:.12em;text-decoration:none;padding:6px 9px;border:1px solid #86ffbe33;color:var(--gd)}
.langs a[aria-current]{color:var(--bg);background:var(--g);border-color:var(--g)}
.hero{position:relative;min-height:min(100vh,940px);display:flex;align-items:center;padding:120px 0 70px;background:url(/img/hero.jpg) 70% 30%/cover no-repeat}
.hero::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,11,12,.97) 0%,rgba(5,11,12,.86) 38%,rgba(5,11,12,.25) 70%,rgba(5,11,12,.4) 100%),linear-gradient(0deg,var(--bg) 0%,transparent 30%)}
.hero .wrap{position:relative;width:100%}
.hero .eye{color:var(--g);font-size:14px;margin:0 0 18px}
.hero h1{font-size:clamp(38px,6.2vw,76px);line-height:1.02;letter-spacing:.03em;margin:0;text-transform:uppercase;max-width:760px;text-shadow:0 0 40px rgba(134,255,190,.2)}
.hero h1 em{font-style:normal;color:var(--g)}
.hero .lead{max-width:600px;font-size:clamp(17px,1.6vw,20px);color:#b9d8cc;margin:26px 0 30px;font-weight:600}
.cta{display:flex;flex-wrap:wrap;align-items:center;gap:18px}
.cta .badge img{height:62px;width:auto}
.cta .free{font-family:Mono,monospace;color:var(--gd);letter-spacing:.14em;font-size:14px}
.ghost{display:inline-flex;align-items:center;gap:10px;padding:14px 20px;border:1px solid var(--g);color:var(--g);text-decoration:none;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:14px}
section{padding:80px 0}
h2{font-size:clamp(26px,3.4vw,40px);letter-spacing:.12em;text-transform:uppercase;margin:0 0 30px;display:flex;align-items:center;gap:16px}
h2::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,#86ffbe88,transparent)}
.trailer{--c:28px;padding:3px;background:linear-gradient(160deg,var(--g),#4fe3c955 45%,var(--g));box-shadow:0 0 40px #86ffbe22}
.trailer video{width:100%;aspect-ratio:16/9;background:#000;--c:26px}
.shots{display:grid;grid-auto-flow:column;grid-auto-columns:min(78vw,620px);gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:12px;scrollbar-color:#86ffbe55 transparent}
.shots img{scroll-snap-align:start;border:1px solid #86ffbe33;aspect-ratio:16/9;width:100%;height:auto;object-fit:cover}
.feats{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
.feat{--c:16px;background:linear-gradient(180deg,#0d1f1c,#081311);border:1px solid #86ffbe22;padding:26px}
.feat .ico{font-size:28px}
.feat h3{margin:12px 0 8px;font-size:20px;letter-spacing:.06em;text-transform:uppercase;color:var(--g)}
.feat p{margin:0;color:#a9c9bd;font-weight:600}
.faq details{border-bottom:1px solid #86ffbe22;padding:18px 0}
.faq summary{cursor:pointer;font-size:19px;font-weight:700;list-style:none}
.faq summary::before{content:'+ ';color:var(--g)}
.faq details[open] summary::before{content:'– '}
.faq p{color:#a9c9bd;margin:10px 0 0;max-width:820px}
.final{text-align:center;background:radial-gradient(600px 300px at 50% 100%,#4fe3c922,transparent)}
.final h2{justify-content:center}.final h2::after{display:none}
.final .cta{justify-content:center}
.final img.logo{width:200px;margin:0 auto 28px;border-radius:24px;box-shadow:0 0 50px #86ffbe33}
footer{border-top:1px solid #86ffbe22;padding:34px 0 max(34px,env(safe-area-inset-bottom));color:var(--gd);font-size:14px}
footer .wrap{display:flex;flex-wrap:wrap;gap:12px 26px;justify-content:space-between}
footer a{color:var(--paper)}
.legal{max-width:820px}.legal h1{font-size:34px;letter-spacing:.06em}.legal h2{font-size:22px;letter-spacing:.06em;margin-top:34px}.legal h2::after{display:none}.legal p,.legal li{color:#b9d8cc;font-weight:600}
@media(max-width:640px){.brand span{display:none}.hero{padding-top:110px;background-position:78% 20%}.hero::before{background:linear-gradient(0deg,var(--bg) 8%,rgba(5,11,12,.86) 55%,rgba(5,11,12,.55))}section{padding:56px 0}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`;

function head({ lang, title, desc, url, alternates, image, jsonld }) {
  return `<!doctype html>
<html lang="${lang.code === 'pt' ? 'pt-BR' : lang.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#050b0c">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
${alternates}
<link rel="icon" type="image/png" sizes="192x192" href="/img/icon-192.png">
<link rel="apple-touch-icon" href="/img/icon-192.png">
<link rel="preload" href="/fonts/chakra-petch-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<meta name="google-play-app" content="app-id=${PKG}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Dread Chamber">
<meta property="og:locale" content="${lang.og}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${HOST}${image}">
<meta property="og:image:width" content="1024"><meta property="og:image:height" content="500">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${HOST}${image}">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
<style>${CSS}</style>
</head>`;
}

const alternates = LANGS.map((l) => `<link rel="alternate" hreflang="${l.code === 'pt' ? 'pt-BR' : l.code}" href="${HOST}${l.path}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${HOST}/">`;
const langNav = (cur, suffix = '') => `<nav class="langs" aria-label="${esc(T[cur.code].lang)}">${LANGS.map((l) => `<a href="${l.path}${suffix}" hreflang="${l.code}"${l.code === cur.code ? ' aria-current="page"' : ''}>${l.code.toUpperCase()}</a>`).join('')}</nav>`;
const bar = (lang, suffix) => `<header class="bar"><div class="wrap"><a class="brand" href="${lang.path}"><img src="/img/icon-192.png" alt="" width="40" height="40"><span>DREAD CHAMBER</span></a>${langNav(lang, suffix)}</div></header>`;
const badge = (lang, t) => `<a class="badge" href="${PLAY(lang.hl)}" rel="noopener"><img src="/img/badge-${lang.code}.png" alt="${esc(t.badgeAlt)}" width="160" height="62"></a>`;
const foot = (lang, t) => `<footer><div class="wrap"><span>© 2026 Alpine Code Labs · ${esc(t.credit)}</span><span><a href="${lang.path}privacy/">${esc(t.privacy)}</a> · ${esc(t.contact)} : <a href="mailto:${CONTACT}">${CONTACT}</a></span></div></footer>`;

function page(lang) {
  const t = T[lang.code];
  const st = listing[lang.store];
  const url = HOST + lang.path;
  const jsonld = [
    {
      '@context': 'https://schema.org', '@type': ['VideoGame', 'MobileApplication'], name: 'Dread Chamber', alternateName: st.title,
      url, description: t.desc, inLanguage: 'en', operatingSystem: 'Android', applicationCategory: 'GameApplication',
      genre: ['Roguelite', 'Dungeon crawler', 'Shooter', 'Bullet hell', 'Action'], gamePlatform: 'Android', playMode: 'SinglePlayer',
      image: `${HOST}/img/icon-512.png`, screenshot: [1, 2, 3, 4, 5, 6].map((n) => `${HOST}/img/${lang.code}-${n}.jpg`),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, installUrl: PLAY(lang.hl),
      publisher: { '@type': 'Organization', name: 'Alpine Code Labs', email: CONTACT },
      trailer: { '@type': 'VideoObject', name: 'Dread Chamber trailer', description: t.desc, thumbnailUrl: `${HOST}/img/trailer-poster.jpg`, contentUrl: `${HOST}/img/trailer.mp4`, uploadDate: '2026-12-08' },
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  return `${head({ lang, title: t.title, desc: t.desc, url, alternates, image: `/img/feature-${lang.code}.jpg`, jsonld })}
<body>
${bar(lang, '')}
<main>
<section class="hero"><div class="wrap">
  <p class="eye mono">${esc(t.eyebrow)}</p>
  <h1>${t.h1}</h1>
  <p class="lead">${esc(t.lead)}</p>
  <div class="cta">${badge(lang, t)}<a class="ghost cham" href="#trailer">▶ ${esc(t.trailer)}</a></div>
  <p class="free mono" style="margin-top:18px;color:var(--gd);font-size:13px">${esc(t.free)}</p>
</div></section>
<section id="trailer"><div class="wrap">
  <h2>${esc(t.trailer)}</h2>
  <div class="trailer cham"><video class="cham" controls preload="none" playsinline poster="/img/trailer-poster.jpg" width="1280" height="720"><source src="/img/trailer.mp4" type="video/mp4"></video></div>
</div></section>
<section><div class="wrap">
  <h2>${esc(t.shots)}</h2>
  <div class="shots">${[1, 2, 3, 4, 5, 6].map((n) => `<img src="/img/${lang.code}-${n}.jpg" alt="Dread Chamber – ${esc(captionFor(lang, n))}" width="1280" height="720" loading="lazy" decoding="async">`).join('')}</div>
</div></section>
<section><div class="wrap">
  <h2>${esc(t.featTitle)}</h2>
  <div class="feats">${t.features.map(([i, h, p]) => `<article class="feat cham"><div class="ico" aria-hidden="true">${i}</div><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}</div>
</div></section>
<section class="faq"><div class="wrap">
  <h2>${esc(t.faqTitle)}</h2>
  ${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
</div></section>
<section class="final"><div class="wrap">
  <img class="logo" src="/img/logo-800.jpg" alt="Dread Chamber" width="200" height="200" loading="lazy">
  <h2>${esc(t.finalTitle)}</h2>
  <div class="cta">${badge(lang, t)}</div>
</div></section>
</main>
${foot(lang, t)}
</body></html>
`;
}

// captions of the store screenshots, for alt text
const capsSrc = readFileSync(join(here, '..', 'store', 'render', 'captions.js'), 'utf8');
const win = {};
new Function('window', capsSrc)(win);
const captionFor = (lang, n) => win.CAPTIONS[lang.store].slides[n - 1].join(' – ');

// privacy policy from docs/privacy-policy.md (FR + EN): one page, linked from every language
function md(s) {
  const out = [];
  for (const block of s.split(/\n{2,}/)) {
    const b = block.trim();
    if (!b || b === '---') { if (b === '---') out.push('<hr>'); continue; }
    const inline = (x) => esc(x).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(https?:\/\/[^\s)<]+)/g, '<a href="$1" rel="noopener">$1</a>').replace(/([\w.+-]+@[\w-]+\.[\w.]+)/g, '<a href="mailto:$1">$1</a>');
    if (b.startsWith('# ')) out.push(`<h1>${inline(b.slice(2))}</h1>`);
    else if (b.startsWith('## ')) out.push(`<h2>${inline(b.slice(3))}</h2>`);
    else if (b.startsWith('- ')) out.push(`<ul>${b.split('\n').map((l) => `<li>${inline(l.replace(/^- /, ''))}</li>`).join('')}</ul>`);
    else out.push(`<p>${inline(b).replace(/\n/g, '<br>')}</p>`);
  }
  return out.join('\n');
}
const policy = md(readFileSync(join(here, '..', 'docs', 'privacy-policy.md'), 'utf8'));
function privacyPage(lang) {
  const t = T[lang.code];
  const url = `${HOST}${lang.path}privacy/`;
  const alts = LANGS.map((l) => `<link rel="alternate" hreflang="${l.code === 'pt' ? 'pt-BR' : l.code}" href="${HOST}${l.path}privacy/">`).join('\n');
  return `${head({ lang, title: `${t.privacy} – Dread Chamber`, desc: `${t.privacy} – Dread Chamber (Alpine Code Labs).`, url, alternates: alts, image: `/img/feature-${lang.code}.jpg` })}
<body>
${bar(lang, 'privacy/')}
<main><section style="padding-top:120px"><div class="wrap legal">${policy}</div></section></main>
${foot(lang, t)}
</body></html>
`;
}

function write(rel, s) {
  const f = join(pub, rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, s);
}

for (const lang of LANGS) {
  const dir = lang.path === '/' ? '' : lang.path.slice(1);
  write(`${dir}index.html`, page(lang));
  write(`${dir}privacy/index.html`, privacyPage(lang));
}
const en = LANGS[0];
write('404.html', `${head({ lang: en, title: 'Page not found – Dread Chamber', desc: T.en.desc, url: HOST + '/', alternates: '', image: '/img/feature-en.jpg' })}
<body>${bar(en, '')}<main><section class="hero" style="min-height:80vh"><div class="wrap"><p class="eye mono">404 · SIGNAL LOST</p><h1>This floor<br><em>does not exist.</em></h1><p class="lead"><a class="ghost cham" href="/">Back to the lift</a></p></div></section></main>${foot(en, T.en)}</body></html>
`);
write('app-ads.txt', `google.com, ${ADMOB_PUB}, DIRECT, f08c47fec0942fa0\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${HOST}/sitemap.xml\n`);
const today = new Date().toISOString().slice(0, 10);
const urlEntry = (suffix) => LANGS.map((l) => `  <url>\n    <loc>${HOST}${l.path}${suffix}</loc>\n    <lastmod>${today}</lastmod>\n${LANGS.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.code === 'pt' ? 'pt-BR' : a.code}" href="${HOST}${a.path}${suffix}"/>`).join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${HOST}/${suffix}"/>\n  </url>`).join('\n');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlEntry('')}\n${urlEntry('privacy/')}\n</urlset>\n`);
write('_headers', `/app-ads.txt\n  Content-Type: text/plain; charset=utf-8\n  Cache-Control: public, max-age=3600\n\n/img/*\n  Cache-Control: public, max-age=604800\n\n/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n`);
console.log('site built');
