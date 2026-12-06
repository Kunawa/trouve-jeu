(function () {
"use strict";

/* ===== svg.js ===== */
// Crisp unified SVG icon library — zero emojis for buttons or UI symbols!
const SVG_PATHS = {
  lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 018 0V11"/>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 017.4-2.1"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0115 0"/>',
  phone: '<path d="M6.6 3.8c.4-.4 1-.5 1.5-.2l2.6 1.8c.5.3.7 1 .4 1.5l-1 2a10 10 0 004.8 4.8l2-1c.5-.3 1.2-.1 1.5.4l1.8 2.6c.3.5.2 1.1-.2 1.5l-1.3 1.3c-1.2 1.2-3 1.5-4.5.8-4.4-2.1-8-5.7-10.1-10.1-.7-1.5-.4-3.3.8-4.5l1.7-1.1z"/>',
  message: '<path d="M12 4C6.9 4 3 7.3 3 11.4c0 2.3 1.2 4.3 3.1 5.7-.2 1.3-.8 2.4-1.6 3.1 1.6.1 3.2-.4 4.4-1.2 1 .3 2 .5 3.1.5 5.1 0 9-3.3 9-7.4S17.1 4 12 4z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3M8 21h8"/>',
  speaker: '<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/>',
  mute: '<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/>',
  keypad: '<circle cx="6" cy="6" r="1.5" fill="currentColor"/><circle cx="12" cy="6" r="1.5" fill="currentColor"/><circle cx="18" cy="6" r="1.5" fill="currentColor"/><circle cx="6" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="18" cy="12" r="1.5" fill="currentColor"/><circle cx="6" cy="18" r="1.5" fill="currentColor"/><circle cx="12" cy="18" r="1.5" fill="currentColor"/><circle cx="18" cy="18" r="1.5" fill="currentColor"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  voicemail: '<circle cx="6.5" cy="12" r="3.5"/><circle cx="17.5" cy="12" r="3.5"/><path d="M6.5 15.5h11"/>',
  bell: '<path d="M18 8a6 6 0 10-12 0c0 6-2 8-2 8h16s-2-2-2-8"/><path d="M10 19a2 2 0 004 0"/>',
  camera: '<path d="M4 8h3l1.5-2.5h7L17 8h3a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2v-8a2 2 0 012-2z"/><circle cx="12" cy="13.5" r="3.5"/>',
  torch: '<path d="M7 2h10v3l-2 3v14H9V8L7 5V2z"/><path d="M12 11v3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  moon: '<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',
  wifi: '<path d="M2 8.5a14 14 0 0120 0M5.5 12a9.5 9.5 0 0113 0M9 15.5a5 5 0 016 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/>',
  signal: '<path d="M4 18v-3M9 18v-6M14 18V9M19 18V5"/>',
  bluetooth: '<path d="M7 7l10 10-5 4V3l5 4-10 10"/>',
  airplane: '<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>',
  play: '<polygon points="7,5 19,12 7,19" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>',
  prev: '<polygon points="18,6 9,12 18,18" fill="currentColor" stroke="none"/><rect x="5" y="6" width="2.5" height="12" rx="1" fill="currentColor" stroke="none"/>',
  next: '<polygon points="6,6 15,12 6,18" fill="currentColor" stroke="none"/><rect x="16.5" y="6" width="2.5" height="12" rx="1" fill="currentColor" stroke="none"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4.5"/><circle cx="12" cy="8" r="0.9" fill="currentColor"/>',
  heart: '<path d="M12 20.5S4 15.2 4 9.5A4.5 4.5 0 0112 6.8 4.5 4.5 0 0120 9.5c0 5.7-8 11-8 11z"/>',
  heartFill: '<path d="M12 20.5S4 15.2 4 9.5A4.5 4.5 0 0112 6.8 4.5 4.5 0 0120 9.5c0 5.7-8 11-8 11z" fill="currentColor"/>',
  repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/>',
  comment: '<path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/>',
  pin: '<path d="M12 21s-6-5.4-6-10a6 6 0 1112 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>',
  home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6h-5v6H4a1 1 0 01-1-1v-9.5z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  cart: '<circle cx="9" cy="20" r="1.5" fill="currentColor"/><circle cx="18" cy="20" r="1.5" fill="currentColor"/><path d="M2 3h3l2.2 11h11.3l2.5-8H6.2"/>',
  box: '<path d="M12 2l9 4.5v11L12 22l-9-4.5v-11L12 2z"/><path d="M12 22V11M21 6.5L12 11 3 6.5"/>',
  bag: '<path d="M6 7h12l1.5 13H4.5L6 7z"/><path d="M9 7V5a3 3 0 016 0v2"/>',
  bank: '<path d="M3 10l9-6 9 6H3zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/>',
  note: '<path d="M6 3h9l4 4v14H6V3z"/><path d="M15 3v4h4M9 12h6M9 16h4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 010 18M12 3a13 13 0 000 18"/>',
  battery: '<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 10v4"/><rect x="4.5" y="9.5" width="10" height="5" rx="0.8" fill="currentColor" stroke="none"/>',
  refresh: '<path d="M21 12a9 9 0 11-2.6-6.3L21 8"/><path d="M21 3v5h-5"/>',
  alert: '<path d="M12 3L2 20h20L12 3z"/><path d="M12 10v4"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/>',
  check: '<path d="M5 13l4 4L19 7"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  music: '<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  cloudRain: '<path d="M6 15a4 4 0 01-.5-7.9A5.5 5.5 0 0116.3 6a4 4 0 011.2 7.8"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',
  cloud: '<path d="M6.5 18h11a4.5 4.5 0 00.9-8.9A6 6 0 006.8 8.3 4.5 4.5 0 006.5 18z"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8M8 12h2M12 12h4M8 16h2M12 16h4"/>',
  download: '<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"/>',
  gamepad: '<rect x="3" y="7" width="18" height="10" rx="4"/><path d="M8 10v4M6 12h4"/><circle cx="16" cy="11" r="1" fill="currentColor"/><circle cx="18" cy="13" r="1" fill="currentColor"/>',
  store: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>',
  fold: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M12 4v16"/>',
  rotateLock: '<path d="M20 12a8 8 0 11-2.3-5.6"/><path d="M20 4v4h-4"/><rect x="9.5" y="11" width="5" height="4" rx="1"/><path d="M10.5 11V9.5a1.5 1.5 0 013 0V11"/>',
  sparkle: '<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/>',
  sdCard: '<path d="M7 3h7l4 4v14H7V3z"/><path d="M10 7v3M13 7v3"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  chevronLeft: '<path d="M15 6l-6 6 6 6"/>',
  chevronRight: '<path d="M9 6l6 6-6 6"/>',
  backspace: '<path d="M21 6H9l-6 6 6 6h12V6z"/><path d="M12 9.5l5 5M17 9.5l-5 5"/>',
  folder: '<path d="M3 7a2 2 0 012-2h4.5l2 2H19a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/>',
  fileDoc: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
};

function svgIcon(name, size = 18, cls = '') {
  const path = SVG_PATHS[name] || SVG_PATHS.info;
  return `<svg class="ui-svg ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}


/* ===== media-manifest.js ===== */
// Auto-generated by build.js from /media and /config folders
const USER_MEDIA = {
  "photos": [],
  "fichiers": [],
  "enregistrements": [],
  "boiteVocale": [],
  "appels": {},
  "musique": [],
  "icons": {},
  "wallpapers": {},
  "potatoVoices": {},
  "config": {
    "codeTelephone": "1805",
    "codePhotos": "1234",
    "codeNotes": "1234",
    "banqueIdentifiant": "48291037",
    "banqueMotDePasse": "739104",
    "kefaPseudo": "rose_m",
    "proprietaire": {
      "firstName": "Rose",
      "lastName": "Moreau",
      "birthday": "18 mai",
      "email": "rose.moreau@pcloud.fr",
      "phone": "06 78 14 52 90",
      "venue": "Campus Nord — BU",
      "concert": "Université"
    }
  },
  "scenarios": {
    "messages": [
      {
        "id": "clemence",
        "nom": "Clem 💕",
        "avatarLettre": "C",
        "avatarCouleur": "linear-gradient(135deg, #ff6b8b, #e84393)",
        "nonLus": 1,
        "heure": "17:49",
        "estSms": false,
        "messagesInitiaux": [
          {
            "qui": "moi",
            "texte": "Salut Clem je serai en retard préviens le prof stp",
            "heure": "8:37"
          },
          {
            "qui": "autre",
            "texte": "Comme d'hab mdrrr tqtt",
            "heure": "8:38"
          },
          {
            "qui": "moi",
            "texte": "Merci",
            "heure": "8:38"
          },
          {
            "qui": "autre",
            "texte": "Pourquoi tu t'es assise au fond ? Y'avait de la place à côté de moi",
            "heure": "8:49"
          },
          {
            "qui": "moi",
            "texte": "Désolé je suis rentré sous le stresse, on se voit à la pause",
            "heure": "8:49"
          },
          {
            "qui": "moi",
            "texte": "Bon finalement je pars avant la pause, je ne me sens pas bien désolé",
            "heure": "9:25"
          },
          {
            "qui": "autre",
            "texte": "Ok",
            "heure": "9:25"
          },
          {
            "qui": "date",
            "texte": "Jeudi 17 septembre",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "Je préviens le prof que t'es en retard",
            "heure": "8:41"
          },
          {
            "qui": "autre",
            "texte": "Rose ?",
            "heure": "8:58"
          },
          {
            "qui": "moi",
            "texte": "Je viens pas, mais merci d'avoir pensé à moi",
            "heure": "9:01"
          },
          {
            "qui": "date",
            "texte": "Vendredi 18 septembre",
            "heure": ""
          },
          {
            "qui": "moi",
            "texte": "Stp pas aujourd'hui",
            "heure": "7:57"
          },
          {
            "qui": "autre",
            "texte": "?? De quoi tu parles meuf",
            "heure": "7:57"
          },
          {
            "qui": "autre",
            "texte": "Rose ça va ?",
            "heure": "7:58"
          },
          {
            "qui": "autre",
            "texte": "???",
            "heure": "7:59"
          },
          {
            "qui": "autre",
            "texte": "Réponds à mes appels stp",
            "heure": "8:01"
          },
          {
            "qui": "moi",
            "texte": "Oui oui désolé c'était pas pour toi hahaha rien de bizarre tqt mdrrr",
            "heure": "8:03"
          },
          {
            "qui": "moi",
            "texte": "Préviens le prof de mon retard mercii",
            "heure": "8:03"
          },
          {
            "qui": "autre",
            "texte": "On va en parler",
            "heure": "8:03"
          },
          {
            "qui": "autre",
            "texte": "T'es où ? On sèche les amphis pour aller au centre commerciales tu viens ?",
            "heure": "14:22"
          },
          {
            "qui": "moi",
            "texte": "Grave j'arrive, on faisait les cons avec Malo haha ! Il peut venir ?",
            "heure": "14:23"
          },
          {
            "qui": "autre",
            "texte": "Bah oui !! Mais qu'il arrête de faire le gars timide alors qu'il est trop marrant !",
            "heure": "14:23"
          },
          {
            "qui": "autre",
            "texte": "On vous attend à l'arrêt de tram près du bat 242",
            "heure": "14:25"
          },
          {
            "qui": "moi",
            "texte": "On est sur le chemin",
            "heure": "14:25"
          },
          {
            "qui": "autre",
            "texte": "T'avais l'air plus souriante aujourd'hui, c'est cool",
            "heure": "21:11"
          },
          {
            "qui": "moi",
            "texte": "C'est parce que tu m'as fait moins mal que d'habitude. Ça ne veut pas dire que je suis contente de te voir.",
            "heure": "21:11"
          },
          {
            "qui": "autre",
            "texte": "hein ??",
            "heure": "21:11"
          },
          {
            "qui": "autre",
            "texte": "Qu'est-ce que tu racontes ?",
            "heure": "21:12"
          },
          {
            "qui": "autre",
            "texte": "T'es vraiment sérieuse ? Moi je te fais mal ?",
            "heure": "21:12"
          },
          {
            "qui": "autre",
            "texte": "Si ça te fait pas plaisir de me voir dis le moi hein, j'te force pas à me voir",
            "heure": "21:13"
          },
          {
            "qui": "moi",
            "texte": "Omg",
            "heure": "22:47"
          },
          {
            "qui": "moi",
            "texte": "J'te faisais une blague calme toi",
            "heure": "22:47"
          },
          {
            "qui": "moi",
            "texte": "Clem ?",
            "heure": "22:48"
          },
          {
            "qui": "moi",
            "texte": "Clem je rigolais le prends pas mal",
            "heure": "22:50"
          },
          {
            "qui": "date",
            "texte": "samedi 19 septembre",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "Je dormais, et c'était clairement pas drôle",
            "heure": "10:09"
          },
          {
            "qui": "moi",
            "texte": "Salut Clem, oui je sais désolé c'était bête de ma part",
            "heure": "10:10"
          },
          {
            "qui": "moi",
            "texte": "Tu m'en veux pas ?",
            "heure": "10:10"
          },
          {
            "qui": "autre",
            "texte": "Non mdr mais recommence pas c'est pas cool",
            "heure": "10:12"
          },
          {
            "qui": "autre",
            "texte": "On se voit toujours à la BU pour réviser ?",
            "heure": "10:12"
          },
          {
            "qui": "moi",
            "texte": "Ouiiiii je t'aime !!",
            "heure": "10:13"
          },
          {
            "qui": "autre",
            "texte": "💕",
            "heure": "10:13"
          },
          {
            "qui": "autre",
            "texte": "Je sors de chez moi, j'arrive vers 14:30 (si le tram veut bien être à l'heure)",
            "heure": "13:57"
          },
          {
            "qui": "autre",
            "texte": "J'y suis, je t'attends devant",
            "heure": "14:32"
          },
          {
            "qui": "moi",
            "texte": "J'arriveeee",
            "heure": "14:34"
          },
          {
            "qui": "date",
            "texte": "lundi 21 septembre",
            "heure": ""
          },
          {
            "qui": "moi",
            "texte": "Je serai en retard",
            "heure": "6:57"
          },
          {
            "qui": "autre",
            "texte": "Je sais comme d'hab mdrr mais fais un effort quand même",
            "heure": "7:49"
          },
          {
            "qui": "autre",
            "texte": "Attends je viens de tilter mais t'as envoyé ton msg à 6:57, comment tu peux être en retard tu t'es levé avant moi 😂😂",
            "heure": "8:17"
          },
          {
            "qui": "moi",
            "texte": "Je serai en retard préviens le prof stp !!",
            "heure": "8:25"
          },
          {
            "qui": "autre",
            "texte": "Bah c'est fait tu me l'as déjà dit",
            "heure": "8:33"
          },
          {
            "qui": "date",
            "texte": "mardi 22 septembre",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "Mdrr j'ai levé la main pour prévenir le prof de ton retard, il m'a littéralement dit \"Baisse la main je sais ce que tu vas dire\" 🤣",
            "heure": "8:31"
          },
          {
            "qui": "autre",
            "texte": "Bon par contre t'as intérêt à venir",
            "heure": "8:37"
          },
          {
            "qui": "autre",
            "texte": "Ok je passe pour une menteuse super 😐",
            "heure": "8:57"
          },
          {
            "qui": "autre",
            "texte": "Tu seras là au moins à la deuxième heure ?",
            "heure": "9:24"
          },
          {
            "qui": "autre",
            "texte": "Si jamais tu viens pour manger, on va à la cantine (plus d'argent pour manger dehors mdrrr)",
            "heure": "12:01"
          },
          {
            "qui": "autre",
            "texte": "Le cours de cet aprem est annulé, donc t'as bien fait de pas venir finalement",
            "heure": "14:30"
          },
          {
            "qui": "date",
            "texte": "mercredi 23 septembre",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "Meuf déjà merci pour les réponses d'hier, et viens pas y'a blocus !! On est encore en septembre et ça commence déjà hahaha",
            "heure": "8:24"
          },
          {
            "qui": "autre",
            "texte": "Je vais rester avec eux, flemme d'avoir fait le trajet pour rien",
            "heure": "8:24"
          },
          {
            "qui": "autre",
            "texte": "On s'est fait dégager par les CRS alors qu'on avait rien fait !!",
            "heure": "10:49"
          },
          {
            "qui": "autre",
            "texte": "Par contre tu comptes me répondre un jour ?",
            "heure": "10:49"
          },
          {
            "qui": "autre",
            "texte": "Parce que je commence à m'inquiéter",
            "heure": "10:50"
          },
          {
            "qui": "autre",
            "texte": "J'ai appelé ta mère elle a pas de nouvelles non plus je t'en supplie réponds moi",
            "heure": "11:02"
          },
          {
            "qui": "autre",
            "texte": "Rose ??",
            "heure": "11:04"
          },
          {
            "qui": "autre",
            "texte": "J'arrive chez toi tout de suite",
            "heure": "11:06"
          },
          {
            "qui": "autre",
            "texte": "Rose tes parents ont appelé la police, ils veulent pas agir tout de suite car t'es majeur",
            "heure": "11:23"
          },
          {
            "qui": "autre",
            "texte": "Rose ptn de merde j'suis en pleure s'il t'ai arrivé un truc je pourrais pas le supporter, je vais te chercher dans toute la ville jusqu'à que tu me répondes",
            "heure": "11:31"
          },
          {
            "qui": "date",
            "texte": "samedi 26 septembre",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "La police te cherche et d'après les caméras de surveillance t'as été vu en ville samedi !! Je suis tellement rassurée !! Alors stp réponds moi il se passe quoi",
            "heure": "13:07"
          },
          {
            "qui": "autre",
            "texte": "Rose stp, tu peux me faire confiance je te promets que j'en parlerai à personne.",
            "heure": "13:08"
          },
          {
            "qui": "moi",
            "texte": "jeje ssu dan le ga",
            "heure": "3:46"
          },
          {
            "qui": "autre",
            "texte": "ROSE",
            "heure": "3:46"
          },
          {
            "qui": "autre",
            "texte": "ENVOIE TA LOC",
            "heure": "3:46"
          },
          {
            "qui": "date",
            "texte": "dimanche 27 septembre",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "Rose la police vient de me rendre mon téléphone, ils l'ont utilisé pour essayer de te localiser mais n'ont pas réussi",
            "heure": "17:49"
          },
          {
            "qui": "autre",
            "texte": "j'ai passé toute la journée a essayer de comprendre ton message, je sais que tu vas bien. On va te retrouver",
            "heure": "17:49"
          }
        ],
        "etapeDepart": "debut",
        "etapes": {
          "debut": [
            {
              "texte": "Bonsoir, j'ai trouvé ce téléphone par terre près de la BU du campus. Je pense le déposer au commissariat.",
              "majeur": false,
              "notificationConsequence": "Cette action aura des conséquences…",
              "souvenir": "",
              "siSouvenir": "",
              "delaiLecture": 2200,
              "reponses": [
                {
                  "texte": "Non c'est pas vrai",
                  "tempsEcriture": 1900
                },
                {
                  "texte": "Vous êtes qui ????",
                  "tempsEcriture": 1900
                }
              ],
              "suivant": "debut_1",
              "declencheurs": []
            },
            {
              "texte": "Salut, je vais bien plus besoin de t'inquiéter ;)",
              "majeur": false,
              "notificationConsequence": "Cette action aura des conséquences…",
              "souvenir": "",
              "siSouvenir": "",
              "delaiLecture": 2200,
              "reponses": [
                {
                  "qui": "autre",
                  "texte": "Rose ??",
                  "heure": "",
                  "tempsEcriture": 1900
                },
                {
                  "qui": "autre",
                  "texte": "T'es où ??",
                  "heure": "",
                  "tempsEcriture": 1900
                }
              ],
              "suivant": "debut_2"
            }
          ],
          "debut_1": [
            {
              "texte": "Je suis un étudiant de l'UDA, je m'appelle Soren.",
              "heure": "19:12",
              "majeur": false,
              "notificationConsequence": "",
              "souvenir": "",
              "siSouvenir": "",
              "delaiLecture": 2200,
              "reponses": [
                {
                  "qui": "autre",
                  "texte": "Qu'est-ce qui me dit que tu n'as pas fait du mal à Rose ??",
                  "heure": "19:13",
                  "tempsEcriture": 1900
                }
              ],
              "suivant": "debut_1_1",
              "finConversation": false,
              "enAttente": false
            },
            {
              "texte": "Je vois pas pourquoi je devrais vous le dire ?",
              "heure": "19:12",
              "majeur": false,
              "notificationConsequence": "",
              "souvenir": "",
              "siSouvenir": "",
              "delaiLecture": 2200,
              "reponses": [
                {
                  "qui": "autre",
                  "texte": "Qu'est-ce qui me dit que tu n'as pas fait du mal à Rose ??",
                  "heure": "",
                  "tempsEcriture": 1900
                }
              ],
              "suivant": "debut_1_1"
            }
          ],
          "debut_1_1": [
            {
              "texte": "Je n'ai aucune raison de faire du mal à qui que ce soit. J'ai juste trouvé ce téléphone près de la BU.",
              "heure": "19:13",
              "majeur": false,
              "notificationConsequence": "",
              "noteConsequenceEditeur": "",
              "souvenir": "",
              "siSouvenir": "",
              "delaiLecture": 2200,
              "finConversation": false,
              "enAttente": false,
              "declencheurs": [],
              "reponses": [
                {
                  "qui": "autre",
                  "texte": "Ok, je vais faire mes recherches sur toi. Garde le téléphone de Rose pour le moment.",
                  "heure": "",
                  "tempsEcriture": 1900
                }
              ],
              "suivant": "debut_1_1_2"
            },
            {
              "texte": "Je rends le téléphone au commissariat, laissez moi tranquille !",
              "heure": "",
              "majeur": false,
              "notificationConsequence": "",
              "noteConsequenceEditeur": "",
              "souvenir": "",
              "siSouvenir": "",
              "delaiLecture": 2200,
              "finConversation": false,
              "enAttente": false,
              "declencheurs": [],
              "reponses": [
                {
                  "qui": "autre",
                  "texte": "Non...",
                  "heure": "",
                  "tempsEcriture": 1900
                },
                {
                  "qui": "autre",
                  "texte": "Garde le téléphone",
                  "heure": "",
                  "tempsEcriture": 1900
                },
                {
                  "qui": "autre",
                  "texte": "Je ne fais pas confiance à la police. Je vais faire mes recherches sur toi Soren. Je ne te fais pas confiance non plus, mais si tu n'as vraiment rien fait à Rose, il faut utiliser le téléphone pour la retrouver le plus vite possible.",
                  "heure": "",
                  "tempsEcriture": 1900
                }
              ],
              "suivant": "debut_1_1_2"
            }
          ],
          "debut_1_1_1": [],
          "debut_2": [
            {
              "texte": "J'ai menti je ne suis pas Rose. Désolé pour le faux espoir.",
              "heure": "",
              "majeur": false,
              "notificationConsequence": "",
              "souvenir": "",
              "siSouvenir": "",
              "delaiLecture": 2200,
              "reponses": [
                {
                  "qui": "autre",
                  "texte": "Putain mais t'es qui ?",
                  "heure": "",
                  "tempsEcriture": 1900
                }
              ],
              "suivant": "debut_1",
              "reaction": "enerve"
            },
            {
              "texte": "Je révise tranquillement 😁📝",
              "heure": "",
              "majeur": false,
              "notificationConsequence": "",
              "noteConsequenceEditeur": "",
              "souvenir": "",
              "siSouvenir": "",
              "delaiLecture": 2200,
              "finConversation": false,
              "enAttente": false,
              "declencheurs": [],
              "reponses": [
                {
                  "qui": "autre",
                  "texte": "Tu n'es pas Rose",
                  "heure": "",
                  "tempsEcriture": 1900
                },
                {
                  "qui": "autre",
                  "texte": "DIS MOI T'ES QUI !",
                  "heure": "",
                  "tempsEcriture": 1900
                }
              ],
              "suivant": "debut_1",
              "reaction": "enerve"
            }
          ],
          "debut_2_1": [],
          "debut_1_1_2": [
            {
              "texte": "Ok je comprends, je ferais tout pour aider.",
              "heure": "",
              "majeur": false,
              "notificationConsequence": "",
              "noteConsequenceEditeur": "",
              "souvenir": "",
              "siSouvenir": "",
              "delaiLecture": 2200,
              "finConversation": false,
              "enAttente": true,
              "declencheurs": [
                {
                  "type": "notif_sms",
                  "cibleConvId": "contact_2",
                  "appelContactId": "lyza",
                  "lancerDirect": false,
                  "pseudo": "",
                  "contenu": "",
                  "texte": "J'ai appris la nouvelle. Tu veux vraiment nous aider ?",
                  "heure": "19:16",
                  "debloquerEtape": "evt_lyza_nouvelle",
                  "etape": "debut_1_2",
                  "messageNotif": "",
                  "souvenir": "",
                  "delaiMs": 5000,
                  "delaiSec": 5
                }
              ],
              "reponses": [],
              "suivant": "debut_1_1_2_1",
              "reaction": "coeur"
            },
            {
              "texte": "D'accord si tu veux, mais j'ai autre chose à faire aussi.",
              "heure": "",
              "majeur": false,
              "notificationConsequence": "",
              "noteConsequenceEditeur": "",
              "souvenir": "",
              "siSouvenir": "",
              "delaiLecture": 2200,
              "finConversation": false,
              "enAttente": true,
              "declencheurs": [
                {
                  "type": "notif_sms",
                  "cibleConvId": "contact_2",
                  "appelContactId": "lyza",
                  "lancerDirect": false,
                  "pseudo": "",
                  "contenu": "",
                  "texte": "J'ai appris la nouvelle. Tu veux vraiment nous aider ?",
                  "heure": "19:16",
                  "debloquerEtape": "evt_lyza_nouvelle",
                  "etape": "debut",
                  "messageNotif": "",
                  "souvenir": "",
                  "delaiMs": 5000,
                  "delaiSec": 5
                }
              ],
              "reponses": [],
              "suivant": "debut_1_1_2_2"
            }
          ],
          "debut_1_2": [],
          "debut_1_2_1": [],
          "debut_2_2": [],
          "debut_1_1_2_1": [],
          "debut_1_1_2_2": []
        },
        "suitesCommunes": [],
        "messagesCommuns": {},
        "etapeNoms": {},
        "messagesCommunsPos": {},
        "messagesCommunsNeg": {},
        "_fileKey": "clemence"
      },
      {
        "id": "contact_2",
        "nom": "Lyza 😂🙊",
        "avatarLettre": "L",
        "avatarCouleur": "linear-gradient(135deg, #f97316, #ea580c)",
        "nonLus": 1,
        "heure": "Maintenant",
        "estSms": true,
        "messagesInitiaux": [
          {
            "qui": "moi",
            "texte": "Je m'en fou c'est moi la meilleure ! 🤣",
            "heure": "17:41"
          },
          {
            "qui": "autre",
            "texte": "Le prof te kiff trop c'est abusé ! Je méritais minimum un 15/20 !",
            "heure": "17:41"
          },
          {
            "qui": "moi",
            "texte": "Je suis d'accord",
            "heure": "17:41"
          },
          {
            "qui": "moi",
            "texte": "Passe sous le bureau la prochaine fois peut-être ?",
            "heure": "17:42"
          },
          {
            "qui": "autre",
            "texte": "Vas te faire ! C'est probablement ce que t'as fait 😂😂😂",
            "heure": "17:42"
          },
          {
            "qui": "moi",
            "texte": "🫢",
            "heure": "17:42"
          },
          {
            "qui": "date",
            "texte": "Vendredi 19 juin",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "Y'a Clem qui te dit que si t'es en retard tu lui dois un verre",
            "heure": "8:22"
          },
          {
            "qui": "moi",
            "texte": "Elle sait pas utiliser son téléphone ?",
            "heure": "8:24"
          },
          {
            "qui": "autre",
            "texte": "Elle n'a plus de batterie à force de scroller sur Kefa (oui il est que 8h du mat)",
            "heure": "8:25"
          },
          {
            "qui": "moi",
            "texte": "Ok bah demande lui elle veut boire quoi mdrrr",
            "heure": "8:28"
          },
          {
            "qui": "date",
            "texte": "samedi 20 juin",
            "heure": ""
          },
          {
            "qui": "moi",
            "texte": "Salut Lyza tu peux m'envoyer le cours du prof de l'UE Journalisme par mail stp, j'ai plus accès à MyCampus",
            "heure": "14:06"
          },
          {
            "qui": "moi",
            "texte": "STP J'AI UN PIC DE MOTIVATION JE DOIS EN PROFITER",
            "heure": "14:11"
          },
          {
            "qui": "moi",
            "texte": "IL S'ESTOMPE VIIIITEEEEEEE",
            "heure": "14:14"
          },
          {
            "qui": "autre",
            "texte": "Je t'ai envoyé ! Désolé j'aidais mon père sur un truc",
            "heure": "14:21"
          },
          {
            "qui": "moi",
            "texte": "Je regarde un film, mais merci !",
            "heure": "14:21"
          },
          {
            "qui": "autre",
            "texte": "...",
            "heure": "14:21"
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": "19:50"
          },
          {
            "qui": "moi",
            "texte": "?",
            "heure": "19:59"
          },
          {
            "qui": "moi",
            "texte": "Quoi j'étais sous la douche",
            "heure": "20:00"
          },
          {
            "qui": "autre",
            "texte": "Nouveau gossip c'est une dinguerie",
            "heure": "20:00"
          },
          {
            "qui": "moi",
            "texte": "Je t'appelle dans 2min",
            "heure": "20:01"
          },
          {
            "qui": "date",
            "texte": "jeudi 25 juin",
            "heure": ""
          },
          {
            "qui": "moi",
            "texte": "Meuf j'suis pas en retard ce matin c'est une folie !!",
            "heure": "8:01"
          },
          {
            "qui": "moi",
            "texte": "J'me suis réveillé tôt par miracle, j'entends les oiseaux chanter",
            "heure": "8:01"
          },
          {
            "qui": "moi",
            "texte": "La vie est belle 🥰",
            "heure": "8:01"
          },
          {
            "qui": "moi",
            "texte": "Préviens le prof que je serai en retard",
            "heure": "8:29"
          },
          {
            "qui": "autre",
            "texte": "Mais mdr j'ai failli te croire en plus",
            "heure": "8:30"
          },
          {
            "qui": "moi",
            "texte": "Mais c'est à cause du TRAM POUR UNE FOIS QUE J'ARRIVAIS À L'HEURE",
            "heure": "8:30"
          },
          {
            "qui": "date",
            "texte": "lundi 29 juin",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "T'es où ?",
            "heure": "8:41"
          },
          {
            "qui": "moi",
            "texte": "Comment ça j'suis où ??",
            "heure": "9:03"
          },
          {
            "qui": "autre",
            "texte": "Ok meuf super",
            "heure": "9:03"
          },
          {
            "qui": "moi",
            "texte": "?? Me dis pas que y'a cours aujourd'hui ??",
            "heure": "9:04"
          },
          {
            "qui": "autre",
            "texte": "Bah si on est lundi quoi",
            "heure": "9:04"
          },
          {
            "qui": "moi",
            "texte": "C'EST TOUJOURS PAS LES VACANCES ???????????????????????",
            "heure": "9:04"
          },
          {
            "qui": "autre",
            "texte": "NON VIENS",
            "heure": "9:04"
          },
          {
            "qui": "autre",
            "texte": "Et Clem te dit qu'elle va t'étrangler parce que tu réponds à mes messages et pas aux seins",
            "heure": "9:05"
          },
          {
            "qui": "autre",
            "texte": "siens*",
            "heure": "9:05"
          },
          {
            "qui": "moi",
            "texte": "Oui je vais lui bouffer les seins",
            "heure": "9:05"
          },
          {
            "qui": "date",
            "texte": "Jeudi 2 juillet",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "On est au resto on t'attend",
            "heure": "12:34"
          },
          {
            "qui": "moi",
            "texte": "Comment ça vous m'attendez j'y suis déjà ?",
            "heure": "12:34"
          },
          {
            "qui": "autre",
            "texte": "Ok on te voit, t'es dans le mauvais resto mdrrr",
            "heure": "12:34"
          },
          {
            "qui": "autre",
            "texte": "On a dit celui d'EN FACE de O'Pizza 😂",
            "heure": "12:34"
          },
          {
            "qui": "moi",
            "texte": "Ah",
            "heure": "12:34"
          },
          {
            "qui": "moi",
            "texte": "Bon tant mieux y'avait un mec trop chelou qui me fixait",
            "heure": "12:35"
          },
          {
            "qui": "date",
            "texte": "samedi 11 juillet",
            "heure": ""
          },
          {
            "qui": "moi",
            "texte": "Avec Clem et Laura on est chaud d'aller au cinéma voir \"L'Homme de Toile\", tu viens ? La séance est à 18:25 à Ciné'Alpes comme d'hab",
            "heure": "17:02"
          },
          {
            "qui": "autre",
            "texte": "Yesss prenez moi des places je vais arriver vers 18:30, avec les pubs je devrais rien rater",
            "heure": "17:08"
          },
          {
            "qui": "moi",
            "texte": "👍",
            "heure": "17:08"
          },
          {
            "qui": "date",
            "texte": "Dimanche 12 juillet",
            "heure": ""
          },
          {
            "qui": "moi",
            "texte": "Je repense au gars que j'ai vu à O'Pizza qui me fixait bizarrement",
            "heure": "15:12"
          },
          {
            "qui": "autre",
            "texte": "Laisse tomber Rose, c'est un vieux mec y'en a partout tu le sais",
            "heure": "15:12"
          },
          {
            "qui": "moi",
            "texte": "Oui mais le problème c'est qu'il me disait quelque chose 😕",
            "heure": "15:13"
          },
          {
            "qui": "moi",
            "texte": "Je crois que je le connais, mais j'suis vraiment pas sûre de l'info",
            "heure": "15:13"
          },
          {
            "qui": "autre",
            "texte": "Passe à autre chose",
            "heure": "15:13"
          },
          {
            "qui": "moi",
            "texte": "Ok",
            "heure": "15:13"
          },
          {
            "qui": "date",
            "texte": "Mercredi 26 août",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "Je t'ai envoyé une publication sur Kefa vas voir c'est trop drôle hahaha",
            "heure": "13:29"
          },
          {
            "qui": "moi",
            "texte": "Je te l'avais déjà envoyé...",
            "heure": "13:29"
          },
          {
            "qui": "date",
            "texte": "mardi 1 septembre",
            "heure": ""
          },
          {
            "qui": "moi",
            "texte": "Yooo Lyzaa j'suis avec Clem devant l'amphi vous êtes où vous ?",
            "heure": "8:22"
          },
          {
            "qui": "autre",
            "texte": "Wesh t'es à l'heure ! On arrive avec des croissants",
            "heure": "8:23"
          },
          {
            "qui": "moi",
            "texte": "Mais nooon 😍😭",
            "heure": "8:23"
          },
          {
            "qui": "autre",
            "texte": "Bah non effectivement",
            "heure": "8:24"
          },
          {
            "qui": "moi",
            "texte": "Ok",
            "heure": "8:24"
          },
          {
            "qui": "autre",
            "texte": "Je rigoule on les amène !",
            "heure": "8:24"
          },
          {
            "qui": "date",
            "texte": "Vendredi 18 septembre",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "C'est quoi ce message chelou que t'as envoyé à Clem ?",
            "heure": "7:59"
          },
          {
            "qui": "moi",
            "texte": "Rien c'était pas pour elle",
            "heure": "8:07"
          },
          {
            "qui": "autre",
            "texte": "C'est bizarre quand même, on t'attend",
            "heure": "8:07"
          },
          {
            "qui": "autre",
            "texte": "Rose c'est quoi ces messages que t'envoies à Clem ?? Elle m'a envoyé les screens, il se passe quoi ?",
            "heure": "21:14"
          },
          {
            "qui": "autre",
            "texte": "Je suis sérieuse, tu peux pas faire le coup du \"c'était pas pour elle\" là",
            "heure": "21:14"
          },
          {
            "qui": "autre",
            "texte": "Tu lui en veux d'un truc ? Tu peux m'en parler tu sais",
            "heure": "21:15"
          },
          {
            "qui": "autre",
            "texte": "Et si t'as des emmerdes dans la vie, tu peux aussi m'en parler. On se connaît depuis le collège, tu peux toujours compter sur moi",
            "heure": "21:15"
          },
          {
            "qui": "moi",
            "texte": "Omg elle compte t'envoyer tout nos échanges ?",
            "heure": "22:51"
          },
          {
            "qui": "autre",
            "texte": "Répond",
            "heure": "22:52"
          },
          {
            "qui": "moi",
            "texte": "Je lui faisais juste une blague, je le pensais pas !",
            "heure": "22:52"
          },
          {
            "qui": "autre",
            "texte": "Tu me caches la vérité, c'est pas ton genre d'envoyer ce genre de message. Si t'es en danger, poste une publication Kefa qui parle de banane",
            "heure": "22:52"
          },
          {
            "qui": "moi",
            "texte": "Mdr",
            "heure": "22:52"
          },
          {
            "qui": "autre",
            "texte": "Je rigole pas",
            "heure": "22:52"
          },
          {
            "qui": "moi",
            "texte": "Je vais bien Lyza, mais merci de t'inquiéter pour moi. Ma blague était juste stupide",
            "heure": "22:53"
          },
          {
            "qui": "autre",
            "texte": "😕 Si tu le dis",
            "heure": "22:55"
          },
          {
            "qui": "date",
            "texte": "Dimanche 20 septembre",
            "heure": ""
          },
          {
            "qui": "moi",
            "texte": "Slt, hier j'étais avec Clémence à la BU on a révisé le cours pour les partiels d'octobre.",
            "heure": "14:16"
          },
          {
            "qui": "moi",
            "texte": "Elle m'a raconté que t'étais énervé contre moi pour les messages",
            "heure": "14:16"
          },
          {
            "qui": "moi",
            "texte": "Enfin pas énervé, mais que tu comprenais pas pourquoi j'avais envoyé ça",
            "heure": "14:16"
          },
          {
            "qui": "moi",
            "texte": "Et stp, arrête de m'en vouloir ou de chercher à comprendre. Je t'assure que c'était seulement une blague.",
            "heure": "14:17"
          },
          {
            "qui": "autre",
            "texte": "Ok Rose, désolé de l'avoir mal pris. Je pensais qu'il t'arrivait quelque chose",
            "heure": "14:20"
          },
          {
            "qui": "autre",
            "texte": "Si tu insistes que tout va bien alors je t'embêtes plus",
            "heure": "14:20"
          },
          {
            "qui": "moi",
            "texte": "Merci Lyzaounette",
            "heure": "14:20"
          },
          {
            "qui": "autre",
            "texte": "Ah ça non par contre !",
            "heure": "14:21"
          },
          {
            "qui": "moi",
            "texte": "🤪",
            "heure": ""
          },
          {
            "qui": "date",
            "texte": "Mardi 22 septembre",
            "heure": ""
          },
          {
            "qui": "moi",
            "texte": "Je suis devant, sors",
            "heure": "20:58"
          },
          {
            "qui": "autre",
            "texte": "Ok",
            "heure": "20:59"
          },
          {
            "qui": "date",
            "texte": "Mercredi 23 septembre",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "Rose t'es où ? Pourquoi tu réponds pas ??",
            "heure": "11:24"
          },
          {
            "qui": "autre",
            "texte": "Clem m'a appelé en sanglot. Stp reviens, ne fais pas de bêtises",
            "heure": "11:26"
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "date",
            "texte": "Jeudi 24 septembre",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "date",
            "texte": "vendredi 25 septembre",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "date",
            "texte": "samedi 26 septembre",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "date",
            "texte": "Dimanche 27 septembre",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          }
        ],
        "etapeDepart": "debut",
        "etapes": {
          "debut": [],
          "debut_1": [],
          "debut_2": [],
          "evt_lyza_nouvelle": [
            {
              "texte": "Accepter",
              "heure": "",
              "majeur": true,
              "notificationConsequence": "Ce choix aura nécessairement des répercussions…",
              "noteConsequenceEditeur": "",
              "souvenir": "",
              "siSouvenir": "",
              "delaiLecture": 2200,
              "finConversation": false,
              "enAttente": false,
              "declencheurs": [],
              "reponses": [],
              "suivant": "evt_lyza_nouvelle_1",
              "reaction": "coeur",
              "texteEnvoye": "Maintenant que j'ai déverrouillé ce téléphone, je me sentirai irresponsable de refuser de vous aider."
            },
            {
              "texte": "Refuser",
              "heure": "",
              "majeur": true,
              "notificationConsequence": "Ce choix aura nécessairement des répercussions…",
              "noteConsequenceEditeur": "",
              "souvenir": "",
              "siSouvenir": "",
              "delaiLecture": 2200,
              "finConversation": false,
              "enAttente": false,
              "declencheurs": [],
              "reponses": [],
              "suivant": "evt_lyza_nouvelle_2",
              "reaction": "enerve",
              "texteEnvoye": "Non désolé, je vais continuer ma vie comme si de rien n'était."
            }
          ],
          "evt_lyza_nouvelle_1": [],
          "evt_lyza_nouvelle_2": []
        },
        "suitesCommunes": [],
        "messagesCommuns": {},
        "messagesCommunsPos": {},
        "messagesCommunsNeg": {},
        "etapeNoms": {},
        "_fileKey": "contact_2"
      },
      {
        "id": "contact_3",
        "nom": "Laura 🤓",
        "avatarLettre": "L",
        "avatarCouleur": "linear-gradient(135deg, #a855f7, #6366f1)",
        "nonLus": 1,
        "heure": "Maintenant",
        "estSms": false,
        "messagesInitiaux": [
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          }
        ],
        "etapeDepart": "debut",
        "etapes": {
          "debut": []
        },
        "suitesCommunes": [],
        "messagesCommuns": {},
        "messagesCommunsPos": {},
        "messagesCommunsNeg": {},
        "etapeNoms": {},
        "_fileKey": "contact_3"
      },
      {
        "id": "contact_4",
        "nom": "Clem",
        "avatarLettre": "C",
        "avatarCouleur": "linear-gradient(135deg, #10b981, #059669)",
        "nonLus": 1,
        "heure": "Maintenant",
        "estSms": false,
        "messagesInitiaux": [
          {
            "qui": "date",
            "texte": "lundi 21 septembre",
            "heure": ""
          },
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          },
          {
            "qui": "autre",
            "texte": "T'es où",
            "heure": "6:57"
          }
        ],
        "etapeDepart": "debut",
        "etapes": {
          "debut": [],
          "debut_1": []
        },
        "suitesCommunes": [],
        "messagesCommuns": {},
        "messagesCommunsPos": {},
        "messagesCommunsNeg": {},
        "etapeNoms": {},
        "_fileKey": "contact_4"
      },
      {
        "id": "contact_5",
        "nom": "Pauline",
        "avatarLettre": "P",
        "avatarCouleur": "linear-gradient(135deg, #38bdf8, #2563eb)",
        "nonLus": 1,
        "heure": "Maintenant",
        "estSms": false,
        "messagesInitiaux": [
          {
            "qui": "appel_manque",
            "texte": "Appel vocal manqué",
            "heure": ""
          }
        ],
        "etapeDepart": "debut",
        "etapes": {
          "debut": []
        },
        "suitesCommunes": [],
        "messagesCommuns": {},
        "messagesCommunsPos": {},
        "messagesCommunsNeg": {},
        "etapeNoms": {},
        "_fileKey": "contact_5"
      }
    ],
    "appels": [
      {
        "contactId": "lyza",
        "nom": "Lyza",
        "numero": "06 91 33 47 18",
        "relation": "Amie proche (Fac)",
        "avatarLettre": "L",
        "avatarCouleur": "linear-gradient(135deg, #38bdf8, #2563eb)",
        "sonneriesMs": 2600,
        "etapeDepart": "debut",
        "etapes": {
          "debut": {
            "texte": "Rose ?! Putain enfin tu décroches ! Ta mère m'a appelée en pleurant, tu es où ?!",
            "audio": "",
            "dureeSecondes": 3.6,
            "tempsReponse": 5,
            "choixMajeur": true,
            "choix": [
              {
                "texte": "Ce n'est pas Rose… j'ai trouvé son téléphone par terre devant la BU.",
                "majeur": true,
                "souvenir": "lyza_verite_appel",
                "notificationConsequence": "Lyza sait que Rose a jeté son téléphone — Cette action aura des conséquences…",
                "suivant": "honnete"
              },
              {
                "texte": "Ne raccroche pas : qui harcelait Rose sur le campus ?",
                "majeur": true,
                "souvenir": "lyza_enquete_appel",
                "notificationConsequence": "Lyza se méfie de vous — Cette action aura des conséquences…",
                "suivant": "enquete"
              }
            ],
            "siTempsEcoule": "silence_1"
          },
          "honnete": {
            "texte": "Attends… quoi ?! Devant la BU ?! Elle a essayé d'effacer ses données ? Non… Je l'ai même pas écoutée jeudi quand elle voulait me parler…",
            "audio": "",
            "dureeSecondes": 4.2,
            "tempsReponse": 5,
            "choix": [
              {
                "texte": "La récupération du téléphone tourne. Dis-moi où elle pourrait être allée.",
                "suivant": "piste"
              },
              {
                "texte": "Préviens Laura, Clémence et Pauline, il faut la retrouver vite.",
                "suivant": "groupe"
              }
            ],
            "siTempsEcoule": "silence_fin"
          },
          "enquete": {
            "texte": "T'es qui toi ?! Pourquoi t'as le téléphone de Rose ?! … Attends. Des messages de harcèlement ? Laura en a vu un il y a deux semaines mais on a cru à une blague !",
            "audio": "",
            "dureeSecondes": 4.2,
            "tempsReponse": 5,
            "choix": [
              {
                "texte": "Je veux juste l'aider. Où va-t-elle quand elle ne va pas bien ?",
                "suivant": "piste"
              },
              {
                "texte": "Parle-moi d'Alejandro, son ex.",
                "suivant": "alejandro"
              }
            ],
            "siTempsEcoule": "silence_fin"
          },
          "piste": {
            "texte": "Elle avait déposé un dossier à la vie étudiante avec Clémence… Et quand elle veut être seule, elle va derrière le campus Nord. J'y cours tout de suite, laisse la récupération avancer !",
            "audio": "",
            "dureeSecondes": 4.5,
            "fin": true,
            "messageFin": "Appel terminé — Lyza part sur le campus"
          },
          "groupe": {
            "texte": "J'envoie un message à Laura, Clémence et Pauline tout de suite. Fouille ses Notes et ses messages restaurés, dis-moi dès que tu trouves quelque chose !",
            "audio": "",
            "dureeSecondes": 4,
            "fin": true,
            "messageFin": "Appel terminé"
          },
          "alejandro": {
            "texte": "Ils se sont disputés fort la semaine dernière, oui… mais Alejandro n'est pas le seul à connaître son emploi du temps. Parle-lui directement en Messages, tu verras sa réaction.",
            "audio": "",
            "dureeSecondes": 4.2,
            "fin": true,
            "messageFin": "Appel terminé"
          },
          "silence_1": {
            "texte": "Allô ?! Rose, tu m'entends ?! Pourquoi tu ne dis rien ?!",
            "audio": "",
            "dureeSecondes": 3,
            "tempsReponse": 5,
            "choix": [
              {
                "texte": "Désolé… je ne suis pas Rose, j'ai trouvé son téléphone.",
                "suivant": "honnete"
              },
              {
                "texte": "Il faut la retrouver vite, elle a essayé d'effacer tout son tel.",
                "suivant": "piste"
              }
            ],
            "siTempsEcoule": "silence_fin"
          },
          "silence_fin": {
            "texte": "Ça coupe… Si tu m'entends, écris-moi en Messages tout de suite !",
            "audio": "",
            "dureeSecondes": 2.8,
            "fin": true,
            "messageFin": "Lyza a raccroché"
          }
        },
        "_fileKey": "lyza"
      }
    ]
  },
  "apps": {
    "kefa": {
      "profils": {},
      "publications": [
        {
          "id": "kp_mx8xl5jm",
          "pseudo": "Squeeze",
          "date": "20/09 18:01",
          "contenu": "Jumbi vient littéralement de chier sur mon clavier, on décale le live de 2h le temps de nettoyer XD",
          "likes": 24294,
          "rekefs": 3943,
          "reponses": [
            {
              "pseudo": "ipourinjonction",
              "date": "20/09 19:12",
              "contenu": "On s'en blc frérot lance ton live"
            },
            {
              "pseudo": "LeGrosPatatouf",
              "date": "20/09 19:34",
              "contenu": "Il est encore en vie lui ?"
            },
            {
              "pseudo": "azerty00242",
              "date": "20/09 19:35",
              "contenu": "2h pour nettoyer, ça se voit c'est ta mère qui fait le ménage dans ta chambre"
            },
            {
              "pseudo": "Simondu34",
              "date": "20/09 19:59",
              "contenu": "Un jour tu seras le meilleur streamer !"
            },
            {
              "pseudo": "TG18",
              "date": "20/09 20:22",
              "contenu": "Il faut interdire \"XD\" à l'aube de 2027"
            }
          ],
          "consequencesLike": []
        }
      ],
      "dms": []
    },
    "notes": [],
    "photos": [],
    "dictaphone": [],
    "surfari": [],
    "banque": {
      "solde": "1 248,60 €",
      "carte": "4912",
      "iban": "FR76 •••• 9042",
      "transactions": []
    },
    "amazoof": {
      "commandes": [],
      "catalogue": []
    },
    "voicemails": [],
    "musique": [],
    "contacts": null,
    "plans": [],
    "fichiers": []
  }
};


/* ===== sound.js ===== */
// Web Audio API synthesized iOS & narrative sound effects (zero external assets required)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.85;
    this.tensionEnabled = true;
    this.menuMusicEnabled = true;
    this.vibrateEnabled = true;
    this.ringTimer = null;
    this.ringNodes = [];
    this.musicNodes = null;
    this._menuAmb = null;
    this.memoTimer = null;
    this._majorLoopTimer = null;
    this._majorLoopStep = 0;
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    this.enabled = this.volume > 0.02;
    if (this._activeVoice) this._activeVoice.volume = this.volume;
    if (this._customAudio) this._customAudio.volume = this.volume;
    if (this._menuAmb && this._menuAmb.master && this.ctx) {
      try {
        this._menuAmb.master.gain.setTargetAtTime(0.16 * this.volume, this.ctx.currentTime, 0.12);
      } catch (_) {}
    }
    if (!this.enabled) {
      this.stopRingback();
      this.stopMusic();
      this.stopMemoAudio();
      this.stopMajorChoiceLoop();
      this.stopMenuAmbience();
    }
  }

  playCustomAudio(src, onEnded) {
    this.stopCustomAudio();
    if (!this.enabled) return null;
    try {
      const a = new Audio(src);
      a.volume = this.volume;
      this._customAudio = a;
      a.onended = () => {
        if (this._customAudio === a) this._customAudio = null;
        if (onEnded) onEnded();
      };
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      return a;
    } catch (_) {
      return null;
    }
  }

  stopCustomAudio() {
    if (this._customAudio) {
      try {
        this._customAudio.pause();
        this._customAudio.currentTime = 0;
      } catch (_) {}
      this._customAudio = null;
    }
  }

  ensureContext() {
    if (!this.enabled) return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
      return this.ctx;
    } catch (_) {
      return null;
    }
  }

  setEnabled(val) {
    this.enabled = !!val;
    if (!this.enabled) {
      this.stopRingback();
      this.stopMusic();
      this.stopMemoAudio();
      this.stopMenuAmbience();
    }
  }

  // Soft iOS key tap
  playTap(pitch = 1.0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(180 * pitch, now + 0.032);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  // DTMF dial pad tone
  playDtmf(digit) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const freqs = {
      '1': [697, 1209], '2': [697, 1336], '3': [697, 1477],
      '4': [770, 1209], '5': [770, 1336], '6': [770, 1477],
      '7': [852, 1209], '8': [852, 1336], '9': [852, 1477],
      '*': [941, 1209], '0': [941, 1336], '#': [941, 1477],
    };
    const pair = freqs[String(digit)] || [770, 1336];
    const now = ctx.currentTime;
    pair.forEach((f) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    });
  }

  // Authentic iPhone unlock sound: crisp latch click + subtle crystalline chime
  playUnlock() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1) Crisp mechanical latch click (filtered noise burst)
    const bufferSize = Math.floor(ctx.sampleRate * 0.03);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.Q.setValueAtTime(1.8, now);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.22, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);

    // 2) Subtle ascending crystalline two-note chime
    const notes = [880, 1318.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + 0.025 + idx * 0.055;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.09, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  // Screen lock click
  playLock() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.045);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  // Wrong Face ID / wrong passcode double thud
  playError() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.11].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, now + offset);
      osc.frequency.exponentialRampToValueAtTime(95, now + offset + 0.08);
      gain.gain.setValueAtTime(0.14, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.1);
    });
    if (this.vibrateEnabled && navigator.vibrate) {
      try { navigator.vibrate([40, 50, 40]); } catch (_) {}
    }
  }

  // iMessage / notification ping
  playNotification() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [1046.5, 1318.5];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + i * 0.075;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.1, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  // Message sent swoosh
  playSend() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(1100, now + 0.09);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  // Camera shutter sound
  playShutter() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.06].forEach((offset, i) => {
      const len = Math.floor(ctx.sampleRate * 0.028);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let j = 0; j < len; j++) {
        d[j] = (Math.random() * 2 - 1) * Math.exp(-j / (len * 0.25));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'highpass';
      filt.frequency.setValueAtTime(i === 0 ? 1500 : 2200, now + offset);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.22, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.03);
      src.connect(filt);
      filt.connect(g);
      g.connect(ctx.destination);
      src.start(now + offset);
    });
  }

  // French phone ringback tone: 440Hz, 1.5s ON, 2.2s OFF (slightly shortened for game pacing)
  startRingback(onRingCount) {
    this.stopRingback();
    let count = 0;
    const playOneRing = () => {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      count += 1;
      if (onRingCount) onRingCount(count);
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.04);
      gain.gain.setValueAtTime(0.08, now + 1.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.5);
      this.ringNodes.push(osc);
    };
    playOneRing();
    this.ringTimer = setInterval(playOneRing, 3200);
  }

  stopRingback() {
    if (this.ringTimer) {
      clearInterval(this.ringTimer);
      this.ringTimer = null;
    }
    this.ringNodes.forEach((n) => {
      try { n.stop(); } catch (_) {}
    });
    this.ringNodes = [];
  }

  playVoicemailBeep() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.setValueAtTime(0.08, now + 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.56);
  }

  // Subtle eerie pocket-recording soundscape for the clue Voice Memo
  playMemoClue(durationSec = 19) {
    this.stopMemoAudio();
    const ctx = this.ensureContext();
    if (!ctx) return;
    const startTime = ctx.currentTime;

    // Low muffled pocket cloth rumble
    const bufLen = ctx.sampleRate * 2;
    const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.25;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuf;
    noise.loop = true;
    const lpf = ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(220, startTime);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.09, startTime);
    noise.connect(lpf);
    lpf.connect(gain);
    gain.connect(ctx.destination);
    noise.start(startTime);

    // Subtle heartbeat / footsteps rhythm
    let step = 0;
    const pulse = () => {
      if (!this.ctx || !this.memoActive) return;
      step += 1;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      // Sudden drop thud around step 18 (~9s)
      if (step === 18) {
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(32, now + 0.25);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      } else if (step < 18) {
        osc.frequency.setValueAtTime(75, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.08);
        g.gain.setValueAtTime(0.08, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      } else if (step === 30) {
        // Car door slam
        osc.frequency.setValueAtTime(95, now);
        osc.frequency.exponentialRampToValueAtTime(28, now + 0.18);
        g.gain.setValueAtTime(0.25, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      } else {
        return;
      }
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    };

    this.memoActive = { noise, timer: setInterval(pulse, 480) };
    this.memoTimer = setTimeout(() => this.stopMemoAudio(), durationSec * 1000);
  }

  stopMemoAudio() {
    if (this.memoTimer) {
      clearTimeout(this.memoTimer);
      this.memoTimer = null;
    }
    if (this.memoActive) {
      clearInterval(this.memoActive.timer);
      try { this.memoActive.noise.stop(); } catch (_) {}
      this.memoActive = null;
    }
  }

  // Ambient synth loop for Music app
  startMusic() {
    this.stopMusic();
    const ctx = this.ensureContext();
    if (!ctx) return;
    const chords = [
      [220, 261.63, 329.63],
      [174.61, 220, 261.63],
      [196, 246.94, 293.66],
      [164.81, 196, 246.94],
    ];
    let idx = 0;
    const playChord = () => {
      if (!this.enabled || !this.musicNodes) return;
      const now = ctx.currentTime;
      const notes = chords[idx % chords.length];
      idx += 1;
      notes.forEach((freq) => {
        const osc = ctx.createOscillator();
        const filt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(620, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.025, now + 0.35);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
        osc.connect(filt);
        filt.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.95);
      });
    };
    this.musicNodes = { timer: setInterval(playChord, 2000) };
    playChord();
  }

  stopMusic() {
    if (this.musicNodes) {
      clearInterval(this.musicNodes.timer);
      this.musicNodes = null;
    }
  }

  // Flappy Patate sounds
  playFlap() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playScore() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [660, 990].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = now + i * 0.06;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.08, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.15);
    });
  }

  playSlice() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Metallic knife slice + thud
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.2);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.23);
  }

  // Patate Bocal sounds + generated French pitch-shifted voices
  playPatateDrop() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.08);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  playPatateBounce(speed = 2) {
    const nowMs = Date.now();
    if (this._lastBounceMs && nowMs - this._lastBounceMs < 75) return;
    this._lastBounceMs = nowMs;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = Math.min(0.08, Math.max(0.015, speed * 0.012));
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240 + Math.random() * 140, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.045);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  isHigherVoiceSpeaking(tier) {
    return (
      this._activeVoice &&
      !this._activeVoice.paused &&
      !this._activeVoice.ended &&
      typeof this._activeVoiceTier === 'number' &&
      tier < this._activeVoiceTier
    );
  }

  playPatateMerge(tier = 1) {
    // Do not play lower-tier merge sound while a bigger potato is speaking
    if (this.isHigherVoiceSpeaking(tier)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Juicy pop gets deeper and heavier as tier increases
    const base = Math.max(130, 560 - tier * 58);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(base * 0.7, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.65, now + 0.075);
    osc.frequency.exponentialRampToValueAtTime(base * 0.9, now + 0.19);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.21);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);

    // Sparkle overtone chime
    const chime = ctx.createOscillator();
    const cg = ctx.createGain();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(base * 2.2, now + 0.04);
    cg.gain.setValueAtTime(0.07, now + 0.04);
    cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    chime.connect(cg);
    cg.connect(ctx.destination);
    chime.start(now + 0.04);
    chime.stop(now + 0.25);
  }

  playPatateVoice(tier = 0, force = false) {
    if (!this.enabled) return false;
    const clamped = Math.max(0, Math.min(7, tier));
    // Priority rule: a lower-tier potato NEVER interrupts a higher-tier potato that is speaking!
    if (!force && this.isHigherVoiceSpeaking(clamped)) {
      return false;
    }
    try {
      if (this._activeVoice) {
        this._activeVoice.pause();
        this._activeVoice.currentTime = 0;
      }
      const customVoice =
        typeof USER_MEDIA !== 'undefined' && USER_MEDIA.potatoVoices
          ? USER_MEDIA.potatoVoices[`patate_${clamped}`]
          : null;
      const audio = new Audio(customVoice || `./assets/voices/patate_${clamped}.m4a?v=2`);
      audio.volume = 1.0;
      this._activeVoice = audio;
      this._activeVoiceTier = clamped;
      audio.onended = () => {
        if (this._activeVoice === audio) {
          this._activeVoice = null;
          this._activeVoiceTier = -1;
        }
      };
      audio.onerror = () => {
        if (this._activeVoice === audio) {
          this._activeVoice = null;
          this._activeVoiceTier = -1;
        }
      };
      const p = audio.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      return true;
    } catch (_) {
      return false;
    }
  }

  stopPatateVoice() {
    if (this._activeVoice) {
      try {
        this._activeVoice.pause();
        this._activeVoice.currentTime = 0;
      } catch (_) {}
      this._activeVoice = null;
    }
    this._activeVoiceTier = -1;
  }

  playPatateGameOver() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [330, 293.66, 261.63, 196];
    notes.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = now + i * 0.14;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.06, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.19);
    });
  }

  // Atmospheric, slightly tense shimmer when a Life-is-Strange style Major Choice appears
  playMajorChoiceAppear() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.18 * (this.volume || 0.8), now + 0.22);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
    master.connect(ctx.destination);

    // Subtle tense low sub-pulse
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(73.42, now); // D2
    sub.frequency.exponentialRampToValueAtTime(65.41, now + 1.8);
    subGain.gain.setValueAtTime(0.42, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.9);
    sub.connect(subGain);
    subGain.connect(master);
    sub.start(now);
    sub.stop(now + 2.0);

    // Ethereal slightly detuned minor-9th shimmer (D4, F4, A4, E5)
    const freqs = [293.66, 349.23, 440.0, 659.25];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const lpf = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f + (idx - 1.5) * 0.9, now + idx * 0.06);
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(420, now);
      lpf.frequency.exponentialRampToValueAtTime(1900, now + 0.65);
      lpf.frequency.exponentialRampToValueAtTime(520, now + 2.1);
      g.gain.setValueAtTime(0.0001, now + idx * 0.06);
      g.gain.linearRampToValueAtTime(0.16, now + idx * 0.06 + 0.25);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.15);
      osc.connect(lpf);
      lpf.connect(g);
      g.connect(master);
      osc.start(now + idx * 0.06);
      osc.stop(now + 2.2);
    });
  }

  // Continuous muffled, tense atmospheric melody while the player is facing a Major Choice
  startMajorChoiceLoop() {
    if (this._majorLoopTimer) return;
    this.playMajorChoiceAppear();
    this._majorLoopStep = 0;

    // Haunting minor atmospheric pattern (D minor / Fmaj7 / Bb / A tension)
    const melody = [
      293.66, 349.23, 440.0, 523.25,
      440.0, 349.23, 329.63, 440.0,
      233.08, 349.23, 440.0, 587.33,
      523.25, 440.0, 329.63, 277.18,
    ];
    const bass = [55.0, 55.0, 65.41, 65.41, 46.25, 46.25, 49.0, 49.0];

    const triggerMuffledThump = (ctx, t, vol, pitch = 58, gainAmt = 0.24) => {
      const osc = ctx.createOscillator();
      const lpf = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch * 1.45, t);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.62, t + 0.22);
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(135, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gainAmt * vol, t + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
      osc.connect(lpf);
      lpf.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    };

    const tick = () => {
      if (!this._majorLoopTimer || !this.tensionEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const vol = this.volume || 0.85;
      const step = this._majorLoopStep;
      this._majorLoopStep += 1;

      // 1) Muffled, ominous low-end double heartbeat thump (deep & stressful!)
      if (step % 2 === 0) {
        const bFreq = bass[Math.floor(step / 2) % bass.length];
        triggerMuffledThump(ctx, now, vol, bFreq, 0.26);
        triggerMuffledThump(ctx, now + 0.19, vol, bFreq * 0.92, 0.16);

        // Dark muffled sub-drone bed underneath
        const dr = ctx.createOscillator();
        const drLpf = ctx.createBiquadFilter();
        const drG = ctx.createGain();
        dr.type = 'triangle';
        dr.frequency.setValueAtTime(bFreq, now);
        drLpf.type = 'lowpass';
        drLpf.frequency.setValueAtTime(115, now);
        drG.gain.setValueAtTime(0.0001, now);
        drG.gain.linearRampToValueAtTime(0.14 * vol, now + 0.09);
        drG.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
        dr.connect(drLpf);
        drLpf.connect(drG);
        drG.connect(ctx.destination);
        dr.start(now);
        dr.stop(now + 0.88);
      }

      // 2) Delicate muffled echoing pluck note
      const noteFreq = melody[step % melody.length];
      const osc = ctx.createOscillator();
      const lpf = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = step % 4 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(noteFreq, now);
      if (step % 5 === 3) {
        osc.frequency.linearRampToValueAtTime(noteFreq * 0.978, now + 0.08);
        osc.frequency.linearRampToValueAtTime(noteFreq, now + 0.19);
      }
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(980, now);
      lpf.frequency.exponentialRampToValueAtTime(290, now + 0.56);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.052 * vol, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
      osc.connect(lpf);
      lpf.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.65);

      // 3) Subtle muffled glitch static crackle
      if (step % 4 === 2) {
        const len = Math.floor(ctx.sampleRate * 0.06);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
        const ns = ctx.createBufferSource();
        ns.buffer = buf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1400 + Math.random() * 900;
        bp.Q.value = 3.2;
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.042 * vol, now);
        ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
        ns.connect(bp);
        bp.connect(ng);
        ng.connect(ctx.destination);
        ns.start(now);
      }
    };

    this._majorLoopTimer = setInterval(tick, 410);
    setTimeout(tick, 240);
  }

  // Short crisp digital glitch burst sound (when damaged phone bugs out or restores a fragment)
  playGlitchBurst(heavy = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.volume || 0.85;
    const dur = heavy ? 0.24 : 0.11;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const gate = Math.sin(i * 0.09) > -0.2 ? 1 : 0.1;
      data[i] = (Math.random() * 2 - 1) * gate * (1 - i / len);
    }
    const ns = ctx.createBufferSource();
    ns.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(heavy ? 1100 : 1850, now);
    bp.frequency.exponentialRampToValueAtTime(420, now + dur);
    bp.Q.value = 2.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime((heavy ? 0.13 : 0.065) * vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    ns.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);
    ns.start(now);

    if (heavy) {
      const sub = ctx.createOscillator();
      const sg = ctx.createGain();
      sub.type = 'sawtooth';
      sub.frequency.setValueAtTime(92, now);
      sub.frequency.exponentialRampToValueAtTime(42, now + 0.18);
      sg.gain.setValueAtTime(0.08 * vol, now);
      sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      sub.connect(sg);
      sg.connect(ctx.destination);
      sub.start(now);
      sub.stop(now + 0.21);
    }
  }

  stopMajorChoiceLoop() {
    if (this._majorLoopTimer) {
      clearInterval(this._majorLoopTimer);
      this._majorLoopTimer = null;
    }
  }

  // Resonant haunting swell when a choice triggers a "This action will have consequences" banner
  playConsequenceSwell() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.volume || 0.8;

    // 1) Reverse-like soft air swell into a dramatic bell chord
    const bufLen = Math.floor(ctx.sampleRate * 0.55);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(i / bufLen, 2.2) * 0.35;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(480, now);
    bp.frequency.exponentialRampToValueAtTime(1650, now + 0.52);
    bp.Q.value = 2.6;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.14 * vol, now);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(ctx.destination);
    noise.start(now);

    // 2) Haunting resonant acoustic/glass chord (A3 + E4 + C5 + B4)
    const tones = [220, 329.63, 523.25, 493.88];
    tones.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = now + 0.16 + i * 0.085;
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime((i === 0 ? 0.12 : 0.075) * vol, t + 0.09);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.3);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 2.35);
    });

    if (this.vibrateEnabled && navigator.vibrate) {
      try { navigator.vibrate([22, 65, 34]); } catch (_) {}
    }
  }

  // Authentic message Tapback reaction pop ('coeur' = warm chime, 'enerve' = tense low pop)
  playReaction(kind = 'coeur') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.volume || 0.85;
    if (kind === 'enerve') {
      [210, 145].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const t = now + i * 0.065;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.65, t + 0.11);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.11 * vol, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.14);
      });
      if (this.vibrateEnabled && navigator.vibrate) {
        try { navigator.vibrate([25, 35, 25]); } catch (_) {}
      }
    } else {
      [660, 990].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const t = now + i * 0.055;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.095 * vol, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.22);
      });
      if (this.vibrateEnabled && navigator.vibrate) {
        try { navigator.vibrate(14); } catch (_) {}
      }
    }
  }

  /* ==================== ARAKNIDE STUDIOS INTRO & CONSOLE MENU AUDIO ==================== */

  // Cinematic 4.2s Araknide Studios ident: spider-silk plucks + damaged-phone signal pulse + dark glass chord
  playAraknideIntro() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.volume || 0.85;

    // 1) Deep cinematic sub-bass swell (rising shadow)
    const sub = ctx.createOscillator();
    const subF = ctx.createBiquadFilter();
    const subG = ctx.createGain();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(55, now);
    sub.frequency.exponentialRampToValueAtTime(36.71, now + 2.4); // D1
    subF.type = 'lowpass';
    subF.frequency.setValueAtTime(85, now);
    subF.frequency.exponentialRampToValueAtTime(240, now + 1.8);
    subF.frequency.exponentialRampToValueAtTime(70, now + 4.0);
    subG.gain.setValueAtTime(0.0001, now);
    subG.gain.linearRampToValueAtTime(0.16 * vol, now + 1.5);
    subG.gain.exponentialRampToValueAtTime(0.0001, now + 4.1);
    sub.connect(subF);
    subF.connect(subG);
    subG.connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 4.15);

    // 2) Delicate spider-web silk thread plucks (8 crystalline harmonics spinning the web)
    const silkNotes = [587.33, 698.46, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0];
    silkNotes.forEach((freq, i) => {
      const t = now + 0.28 + i * 0.145;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.004, t + 0.18);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime((0.068 - i * 0.003) * vol, t + 0.009);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.7);
    });

    // 3) Brief cracked-phone digital glitch crackle + double heartbeat pulse at 1.68s
    const gStart = now + 1.66;
    const bufLen = Math.floor(ctx.sampleRate * 0.18);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      const env = Math.sin((i / bufLen) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * (i % 19 < 7 ? 0.9 : 0.25);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1950, gStart);
    bp.Q.value = 3.2;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.11 * vol, gStart);
    ng.gain.exponentialRampToValueAtTime(0.0001, gStart + 0.19);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(ctx.destination);
    noise.start(gStart);

    // 4) Iconic Araknide Studios signature impact & resonant Dm9 glass chord at 1.92s
    const hitT = now + 1.92;
    const impact = ctx.createOscillator();
    const impG = ctx.createGain();
    impact.type = 'sine';
    impact.frequency.setValueAtTime(115, hitT);
    impact.frequency.exponentialRampToValueAtTime(34, hitT + 0.55);
    impG.gain.setValueAtTime(0.24 * vol, hitT);
    impG.gain.exponentialRampToValueAtTime(0.0001, hitT + 0.62);
    impact.connect(impG);
    impG.connect(ctx.destination);
    impact.start(hitT);
    impact.stop(hitT + 0.65);

    const chord = [146.83, 220.0, 261.63, 329.63, 523.25, 659.25];
    chord.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      const t = hitT + idx * 0.032;
      osc.type = idx < 2 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, t);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(1800, t);
      flt.frequency.exponentialRampToValueAtTime(420, t + 2.3);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime((idx < 2 ? 0.065 : 0.052) * vol, t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
      osc.connect(flt);
      flt.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 2.45);
    });

    if (this.vibrateEnabled && navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
      try { navigator.vibrate([18, 90, 32]); } catch (_) {}
    }
  }

  // Soft cinematic breath / glass transition between boot screens
  playBootTransition() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.volume || 0.85;
    [293.66, 440.0].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = now + i * 0.07;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.055 * vol, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.6);
    });
  }

  // Crisp AAA console menu focus tick
  playMenuHover() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.volume || 0.85;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.028);
    g.gain.setValueAtTime(0.045 * vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.036);
  }

  // Satisfying deep console confirm pulse
  playMenuConfirm() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.volume || 0.85;

    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(145, now);
    sub.frequency.exponentialRampToValueAtTime(52, now + 0.16);
    sg.gain.setValueAtTime(0.14 * vol, now);
    sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
    sub.connect(sg);
    sg.connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 0.2);

    [440, 659.25].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = now + i * 0.055;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.075 * vol, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  // Soft descending console back sound
  playMenuBack() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.volume || 0.85;
    [420, 290].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t = now + i * 0.05;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.055 * vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.15);
    });
  }

  // Atmospheric dark thriller main menu soundtrack (breathing minor pad + sparse fragile notes)
  startMenuAmbience() {
    if (!this.enabled || !this.menuMusicEnabled || this._menuAmb) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = this.volume || 0.85;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.16 * vol, now + 2.2);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, now);
    filter.Q.value = 1.2;
    filter.connect(master);
    master.connect(ctx.destination);

    // Slow breathing filter LFO
    const lfo = ctx.createOscillator();
    const lfoG = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.09, now);
    lfoG.gain.setValueAtTime(140, now);
    lfo.connect(lfoG);
    lfoG.connect(filter.frequency);
    lfo.start(now);

    // Warm dark pad oscillators (Dm9: D2, A2, F3, E3)
    const padFreqs = [73.42, 110.0, 174.61, 164.81];
    const oscs = padFreqs.map((f, idx) => {
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = idx < 2 ? 'sawtooth' : 'triangle';
      o.frequency.setValueAtTime(f, now);
      o.detune.setValueAtTime((idx - 1.5) * 4.5, now);
      og.gain.setValueAtTime(idx < 2 ? 0.18 : 0.12, now);
      o.connect(og);
      og.connect(filter);
      o.start(now);
      return o;
    });

    // Sparse haunting piano-bell motif every 3.2s
    const motif = [587.33, 523.25, 440.0, 659.25, 349.23, 523.25, 440.0, 329.63];
    let step = 0;
    const noteTimer = setInterval(() => {
      if (!this.enabled || !this.menuMusicEnabled || !this._menuAmb) {
        this.stopMenuAmbience();
        return;
      }
      const c = this.ctx;
      if (!c || c.state !== 'running') return;
      const t = c.currentTime;
      const f = motif[step % motif.length];
      step += 1;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.042 * (this.volume || 0.85), t + 0.045);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + 2.7);
    }, 3100);

    this._menuAmb = { master, oscs, lfo, noteTimer };
  }

  stopMenuAmbience() {
    if (!this._menuAmb) return;
    const amb = this._menuAmb;
    this._menuAmb = null;
    if (amb.noteTimer) clearInterval(amb.noteTimer);
    try {
      if (this.ctx && amb.master) {
        const now = this.ctx.currentTime;
        amb.master.gain.cancelScheduledValues(now);
        amb.master.gain.setValueAtTime(Math.max(0.0001, amb.master.gain.value), now);
        amb.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      }
      setTimeout(() => {
        try { amb.lfo.stop(); } catch (_) {}
        (amb.oscs || []).forEach((o) => { try { o.stop(); } catch (_) {} });
      }, 650);
    } catch (_) {}
  }
}

const sound = new SoundEngine();


/* ===== battery.js ===== */
// Syncs the in-game iPhone battery indicator with the user's real device battery via Battery Status API
class BatteryMonitor {
  constructor() {
    this.level = 0.74; // Realistic fallback if browser blocks Battery API (e.g. Safari desktop)
    this.charging = false;
    this.isReal = false;
    this.listeners = new Set();
  }

  async init() {
    if (typeof navigator !== 'undefined' && typeof navigator.getBattery === 'function') {
      try {
        const battery = await navigator.getBattery();
        this.isReal = true;
        this.updateFromBattery(battery);
        battery.addEventListener('levelchange', () => this.updateFromBattery(battery));
        battery.addEventListener('chargingchange', () => this.updateFromBattery(battery));
        return;
      } catch (_) {
        this.isReal = false;
      }
    }
    this.emit();
  }

  updateFromBattery(battery) {
    this.level = Math.max(0.01, Math.min(1, battery.level));
    this.charging = !!battery.charging;
    this.emit();
  }

  getPercent() {
    return Math.round(this.level * 100);
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.getSnapshot());
    return () => this.listeners.delete(fn);
  }

  getSnapshot() {
    return {
      level: this.level,
      percent: this.getPercent(),
      charging: this.charging,
      isReal: this.isReal,
    };
  }

  emit() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }
}

const batteryMonitor = new BatteryMonitor();


/* ===== story.js ===== */
// Every Thorn — 100% Author-Driven Story Data Loader (zero hardcoded fake scenarios!)

const _cfg = (typeof USER_MEDIA !== 'undefined' && USER_MEDIA.config) || {};
const _apps = (typeof USER_MEDIA !== 'undefined' && USER_MEDIA.apps) || {};

const PASSCODE_PHONE = String(_cfg.codeTelephone || '1805');
const PASSCODE_PHOTOS = String(_cfg.codePhotos || '1234');
const PASSCODE_NOTES = String(_cfg.codeNotes || '1234');
const BANK_CREDENTIALS = {
  userId: String(_cfg.banqueIdentifiant || '48291037'),
  password: String(_cfg.banqueMotDePasse || '739104'),
};

const OWNER_PROFILE = Object.assign(
  {
    firstName: 'Rose',
    lastName: 'Moreau',
    birthday: '18 mai',
    email: 'rose.moreau@pcloud.fr',
    phone: '06 78 14 52 90',
    venue: 'Campus Nord — BU',
    concert: 'Université',
  },
  _cfg.proprietaire || {}
);

const EMERGENCY_CONTACTS =
  Array.isArray(_cfg.contactsUrgence) && _cfg.contactsUrgence.length
    ? _cfg.contactsUrgence
    : [
        {
          id: 'maman',
          name: 'Maman ❤️',
          relation: 'Mère',
          phone: '06 42 88 19 04',
          avatarText: 'M',
          avatarColor: 'linear-gradient(135deg, #ff6b8b, #e84393)',
          voicemailTranscript:
            "« Vous êtes sur la messagerie de votre correspondant. Veuillez laisser un message après le bip. »",
        },
      ];

// Purely populated from user scenarios (scenario/contacts.json, scenario/messages/*.json, scenario/appels/*.json)
const CONTACTS = [];
const INITIAL_CALL_RECENTS = [];
const VOICEMAILS = [];
const INITIAL_CONVERSATIONS = [];
const DIALOGUE_CHOICES = {};
const DIALOGUE_STAGE_MESSAGES = {};
const DIALOGUE_STAGE_MESSAGES_POS = {};
const DIALOGUE_STAGE_MESSAGES_NEG = {};
const PHOTOS_GALLERY = [];
const NOTES_DATA = [];
const FILES_DATA = [];
const VOICE_MEMOS = [];
const GOOGOL_TABS = [];
const BANK_INFO = {
  balance: '0,00 €',
  cardLast4: '4912',
  iban: 'FR76 •••• 9042',
};
const BANK_TRANSACTIONS = [];
const AMAZOOF_ORDERS = [];
const AMAZOOF_CATALOG = [];
const KEFA_PROFILES = {};
const KEFA_POSTS = [];
const KEFA_DMS = [];
const KEFA_COMMENTS = {};
const KEFA_COMMENT_CHOICES = {};
const KEFA_PLAYER_POST_CHOICES = [];
const MAP_PLACES = [];
const MUSIC_TRACKS = [];
const CLUE_CATALOG = {};

// PoireStore catalog (non-narrative OS store shell)
const POIRESTORE_APPS = [
  { id: 'ps1', name: 'Instagrom', sub: 'Photos & Stories', cat: 'Réseaux', rating: '4,7', icon: 'camera', bg: 'linear-gradient(135deg, #f59e0b, #ec4899, #8b5cf6)' },
  { id: 'ps2', name: 'TockTock', sub: 'Vidéos courtes', cat: 'Divertissement', rating: '4,8', icon: 'music', bg: 'linear-gradient(135deg, #111827, #06b6d4)' },
  { id: 'ps3', name: 'Snappo', sub: 'Messages éphémères', cat: 'Réseaux', rating: '4,5', icon: 'sparkle', bg: 'linear-gradient(135deg, #facc15, #eab308)' },
  { id: 'ps4', name: 'SpotiPoire', sub: 'Streaming musical', cat: 'Musique', rating: '4,9', icon: 'speaker', bg: 'linear-gradient(135deg, #22c55e, #15803d)' },
  { id: 'ps5', name: 'Clash of Patates', sub: 'Stratégie & Purée', cat: 'Jeux', rating: '4,6', icon: 'gamepad', bg: 'linear-gradient(135deg, #ea580c, #b91c1c)' },
  { id: 'ps6', name: 'MineCroûte', sub: 'Blocs & Survie', cat: 'Jeux', rating: '4,8', icon: 'box', bg: 'linear-gradient(135deg, #16a34a, #713f12)' },
];

const KEFA_PALETTE = [
  'linear-gradient(135deg, #38bdf8, #2563eb)',
  'linear-gradient(135deg, #f472b6, #db2777)',
  'linear-gradient(135deg, #a855f7, #6366f1)',
  'linear-gradient(135deg, #22c55e, #15803d)',
  'linear-gradient(135deg, #f97316, #ea580c)',
  'linear-gradient(135deg, #eab308, #ca8a04)',
  'linear-gradient(135deg, #64748b, #334155)',
];

function hashColor(str) {
  let h = 0;
  const s = String(str || 'u');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return KEFA_PALETTE[h % KEFA_PALETTE.length];
}

function ensureKefaProfile(rawHandle, displayName = '') {
  const clean = String(rawHandle || 'anonyme').replace(/^@+/, '').trim() || 'anonyme';
  if (!KEFA_PROFILES[clean]) {
    const label = displayName || clean;
    KEFA_PROFILES[clean] = {
      handle: clean,
      name: label,
      avatarText: label.charAt(0).toUpperCase(),
      avatarColor: hashColor(clean),
      bannerColor: hashColor(clean + '_b'),
      bio: '',
      location: 'Campus',
      joined: 'Membre Kefa',
      following: 42,
      followers: 88,
    };
  }
  return KEFA_PROFILES[clean];
}

// ===== AUTO-LOADER POUR TOUT LE DOSSIER /scenario =====
(function applyCustomScenarios() {
  if (typeof USER_MEDIA === 'undefined') return;

  // Owner default Kefa profile
  const ownerHandle = String(_cfg.kefaPseudo || 'rose_m').replace(/^@+/, '').trim() || 'rose_m';
  KEFA_PROFILES[ownerHandle] = {
    handle: ownerHandle,
    name: `${OWNER_PROFILE.firstName} ${OWNER_PROFILE.lastName}`.trim(),
    avatarText: String(OWNER_PROFILE.firstName || 'R').charAt(0).toUpperCase(),
    avatarColor: 'linear-gradient(135deg, #f472b6, #9333ea)',
    bannerColor: 'linear-gradient(135deg, #1e1b4b, #6d28d9, #ec4899)',
    bio: _cfg.kefaBio || '',
    location: OWNER_PROFILE.venue || 'Campus',
    joined: 'Membre Kefa',
    following: 64,
    followers: 112,
  };

  // Emergency contacts also available in Contacts list
  EMERGENCY_CONTACTS.forEach((em) => {
    if (!CONTACTS.some((c) => c.id === em.id)) {
      CONTACTS.push({
        id: em.id,
        name: em.name,
        relation: `${em.relation || 'Urgence'} • Contact d’urgence`,
        phone: em.phone || '',
        email: em.email || '',
        note: em.note || '',
        avatarText: em.avatarText || String(em.name || 'U').charAt(0).toUpperCase(),
        avatarColor: em.avatarColor || 'linear-gradient(135deg, #ff6b8b, #e84393)',
        favorite: true,
        emergency: true,
        answerBehavior: 'no-answer',
        voicemailTranscript: em.voicemailTranscript || '',
      });
    }
  });

  // 1) Discussions personnalisées dans scenario/messages/*.json
  const customMsgs = (USER_MEDIA.scenarios && USER_MEDIA.scenarios.messages) || [];
  customMsgs.forEach((sc, idx) => {
    const convId = String(sc.id || sc._fileKey || `perso_${idx}`);
    const stagePrefix = `sc_${convId}_`;

    const mapReplyList = (arr) =>
      (arr || []).map((r) => ({
        pauseMs: Number(r.pauseAvant || r.pauseMs) || 0,
        typingMs: Number(r.tempsEcriture || r.typingMs) || 1900,
        from:
          r.qui === 'appel_manque' || r.from === 'missed_call'
            ? 'missed_call'
            : r.qui === 'date' || r.from === 'date'
              ? 'date'
              : r.qui === 'moi' || r.from === 'me'
                ? 'me'
                : 'them',
        text: typeof r === 'string' ? r : r.texte || r.text || '',
        time: r.heure || r.time || '',
      }));

    if (sc.messagesCommuns && typeof sc.messagesCommuns === 'object') {
      Object.entries(sc.messagesCommuns).forEach(([stageName, msgs]) => {
        if (!Array.isArray(msgs) || !msgs.length) return;
        DIALOGUE_STAGE_MESSAGES[stagePrefix + stageName] = mapReplyList(msgs);
      });
    }
    if (sc.messagesCommunsPos && typeof sc.messagesCommunsPos === 'object') {
      Object.entries(sc.messagesCommunsPos).forEach(([stageName, msgs]) => {
        if (!Array.isArray(msgs) || !msgs.length) return;
        DIALOGUE_STAGE_MESSAGES_POS[stagePrefix + stageName] = mapReplyList(msgs);
      });
    }
    if (sc.messagesCommunsNeg && typeof sc.messagesCommunsNeg === 'object') {
      Object.entries(sc.messagesCommunsNeg).forEach(([stageName, msgs]) => {
        if (!Array.isArray(msgs) || !msgs.length) return;
        DIALOGUE_STAGE_MESSAGES_NEG[stagePrefix + stageName] = mapReplyList(msgs);
      });
    }

    if (sc.etapes && typeof sc.etapes === 'object') {
      Object.entries(sc.etapes).forEach(([stageName, choices]) => {
        if (!Array.isArray(choices)) return;
        DIALOGUE_CHOICES[stagePrefix + stageName] = choices.map((ch, ci) => ({
          id: ch.id || `${stagePrefix}${stageName}_${ci}`,
          text: ch.texte || ch.text || '...',
          sentText: ch.texteEnvoye || ch.sentText || '',
          time: ch.heure || ch.time || '',
          major: Boolean(ch.majeur || ch.major),
          reaction: ch.reaction || '', // '' | 'coeur' | 'enerve'
          requiresRelation: ch.siRelation || '', // '' | 'positif' | 'neutre' | 'negatif'
          consequenceNotif: ch.notificationConsequence || ch.consequenceNotif || '',
          memoryFlag: ch.souvenir || ch.memoryFlag || '',
          requiresFlag: ch.siSouvenir || ch.requiresFlag || '',
          forbidsFlag: ch.siPasSouvenir || ch.forbidsFlag || '',
          readDelay: Number(ch.delaiLecture) > 0 ? Number(ch.delaiLecture) : 2200,
          endConversation: Boolean(ch.finConversation || ch.endConversation),
          waitingConversation: Boolean(ch.enAttente || ch.waitingConversation),
          waitingText: ch.texteAttente || ch.waitingText || '',
          triggers: Array.isArray(ch.declencheurs || ch.triggers) ? (ch.declencheurs || ch.triggers) : [],
          replies: mapReplyList(ch.reponses || ch.replies),
          repliesPos: mapReplyList(ch.reponsesPositives),
          repliesNeg: mapReplyList(ch.reponsesNegatives),
          nextStage: ch.suivant ? stagePrefix + ch.suivant : null,
          clueId: ch.indice || null,
          choiceTag: ch.tagChoix || ch.souvenir || null,
        }));
      });
    }

    const startStage = sc.attendreDeclencheur || sc.cacheAuDepart
      ? null
      : sc.etapeDepart
        ? stagePrefix + sc.etapeDepart
        : null;
    const convObj = {
      id: convId,
      name: sc.nom || convId,
      avatarText: sc.avatarLettre || String(sc.nom || '?').charAt(0).toUpperCase(),
      avatarColor: sc.avatarCouleur || 'linear-gradient(135deg, #0ea5e9, #6366f1)',
      unread: sc.cacheAuDepart ? 0 : (Number(sc.nonLus) || 0),
      timeLabel: sc.heure || 'Maintenant',
      isSms: Boolean(sc.estSms),
      hidden: Boolean(sc.cacheAuDepart),
      defaultStartStage: sc.etapeDepart ? stagePrefix + sc.etapeDepart : `${stagePrefix}debut`,
      ended: false,
      waitingHint: sc.attendreDeclencheur ? (sc.texteAttente || 'En attente de la suite…') : '',
      hasNewChoice: false,
      messages: (sc.messagesInitiaux || []).map((m, mi) => ({
        id: `${convId}_m${mi}`,
        from:
          m.qui === 'date' || m.from === 'date'
            ? 'date'
            : m.qui === 'appel_manque' || m.from === 'missed_call'
              ? 'missed_call'
              : m.qui === 'moi' || m.from === 'me'
                ? 'me'
                : 'them',
        text: m.texte || m.text || '',
        time: m.heure || m.time || '',
      })),
      choiceStage: startStage,
    };

    const existingIdx = INITIAL_CONVERSATIONS.findIndex((c) => c.id === convId);
    if (existingIdx >= 0) INITIAL_CONVERSATIONS[existingIdx] = convObj;
    else INITIAL_CONVERSATIONS.push(convObj);

    // Ensure contact exists in Phone app too
    if (!CONTACTS.some((c) => c.id === convId)) {
      CONTACTS.push({
        id: convId,
        name: convObj.name,
        relation: sc.relation || 'Contact',
        phone: sc.numero || '',
        email: '',
        note: '',
        avatarText: convObj.avatarText,
        avatarColor: convObj.avatarColor,
        favorite: false,
        emergency: false,
        answerBehavior: 'voicemail',
        voicemailTranscript: "« Le correspondant n'est pas joignable pour le moment. »",
      });
    }
  });

  // 2) Appels 5s dans scenario/appels/*.json
  const customCalls = (USER_MEDIA.scenarios && USER_MEDIA.scenarios.appels) || [];
  customCalls.forEach((sc, idx) => {
    const cid = String(sc.contactId || sc.id || sc._fileKey || `appel_${idx}`);
    const existing = CONTACTS.find((c) => c.id === cid);
    if (existing) {
      if (sc.nom) existing.name = sc.nom;
      if (sc.numero) existing.phone = sc.numero;
      if (sc.relation) existing.relation = sc.relation;
      existing.answerBehavior = 'interactive';
    } else {
      CONTACTS.push({
        id: cid,
        name: sc.nom || cid,
        relation: sc.relation || 'Contact',
        phone: sc.numero || '06 00 00 00 00',
        email: sc.email || '',
        note: sc.note || '',
        avatarText: sc.avatarLettre || String(sc.nom || '?').charAt(0).toUpperCase(),
        avatarColor: sc.avatarCouleur || 'linear-gradient(135deg, #22c55e, #16a34a)',
        favorite: Boolean(sc.favori),
        emergency: false,
        answerBehavior: 'interactive',
        voicemailTranscript: '',
      });
    }
  });

  // 3) Kefa (scenario/kefa.json)
  if (_apps.kefa && typeof _apps.kefa === 'object') {
    if (_apps.kefa.profils && typeof _apps.kefa.profils === 'object') {
      Object.entries(_apps.kefa.profils).forEach(([k, p]) => {
        const clean = String(k || p.handle || '').replace(/^@+/, '').trim();
        if (!clean) return;
        KEFA_PROFILES[clean] = Object.assign(ensureKefaProfile(clean, p.nom || p.name || clean), {
          name: p.nom || p.name || clean,
          bio: p.bio || '',
          location: p.lieu || p.location || 'Campus',
          avatarColor: p.couleur || p.avatarColor || hashColor(clean),
          avatarText: (p.nom || p.name || clean).charAt(0).toUpperCase(),
        });
      });
    }
    const posts = Array.isArray(_apps.kefa.publications) ? _apps.kefa.publications : [];
    posts.forEach((p, idx) => {
      const pid = p.id || `kp_${idx}`;
      const handle = String(p.pseudo || p.author || 'anonyme').replace(/^@+/, '').trim() || 'anonyme';
      ensureKefaProfile(handle, p.nomAffiche || handle);
      const replies = Array.isArray(p.reponses) ? p.reponses : [];
      KEFA_POSTS.push({
        id: pid,
        author: handle,
        time: p.date || p.time || 'Récemment',
        text: p.contenu || p.text || '',
        likes: Number(p.likes) || 0,
        rekefs: Number(p.rekefs) || 0,
        replies: replies.length,
        clueId: p.indice || null,
        consequencesLike: Array.isArray(p.consequencesLike) ? p.consequencesLike : [],
        consequencesRekef: Array.isArray(p.consequencesRekef) ? p.consequencesRekef : [],
      });
      KEFA_COMMENTS[pid] = replies.map((r) => {
        const rh = String(r.pseudo || r.author || 'anonyme').replace(/^@+/, '').trim() || 'anonyme';
        ensureKefaProfile(rh, r.nomAffiche || rh);
        return {
          author: rh,
          time: r.date || r.time || '',
          text: r.contenu || r.text || '',
        };
      });
      if (Array.isArray(p.choixCommentaires) && p.choixCommentaires.length) {
        KEFA_COMMENT_CHOICES[pid] = p.choixCommentaires.map((ch, ci) => {
          const replyHandle = ch.reponsePseudo ? String(ch.reponsePseudo).replace(/^@+/, '').trim() : '';
          if (replyHandle) ensureKefaProfile(replyHandle);
          return {
            id: ch.id || `${pid}_kc_${ci}`,
            text: ch.texte || ch.text || '',
            choiceTag: ch.tagChoix || '',
            clueId: ch.indice || null,
            replyAuthor: replyHandle || null,
            replyText: ch.reponseTexte || '',
            consequences: Array.isArray(ch.consequences) ? ch.consequences : [],
          };
        });
      }
    });
    const playerPostChoices = Array.isArray(_apps.kefa.choixPublications) ? _apps.kefa.choixPublications : [];
    playerPostChoices.forEach((cp, ci) => {
      KEFA_PLAYER_POST_CHOICES.push({
        id: cp.id || `kpp_${ci}`,
        text: cp.texte || cp.text || '',
        requiresFlag: cp.siSouvenir || '',
        memoryFlag: cp.souvenir || '',
        choiceTag: cp.tagChoix || cp.souvenir || '',
        consequences: Array.isArray(cp.consequences) ? cp.consequences : [],
      });
    });
    const dms = Array.isArray(_apps.kefa.dms) ? _apps.kefa.dms : [];
    dms.forEach((d, idx) => {
      const wh = String(d.pseudo || d.withHandle || 'anonyme').replace(/^@+/, '').trim() || 'anonyme';
      ensureKefaProfile(wh);
      KEFA_DMS.push({
        id: d.id || `kdm_${idx}`,
        withHandle: wh,
        time: d.date || d.time || '',
        unread: Boolean(d.nonLu),
        clueId: d.indice || null,
        messages: (d.messages || []).map((m) => ({
          from: m.qui === 'moi' || m.from === 'me' ? 'me' : 'them',
          text: m.texte || m.text || '',
          time: m.heure || m.time || '',
        })),
      });
    });
  }

  // 4) Notes (scenario/notes.json)
  if (Array.isArray(_apps.notes)) {
    _apps.notes.forEach((n, idx) => {
      const body = n.contenu || n.body || '';
      NOTES_DATA.push({
        id: n.id || `note_${idx}`,
        title: n.titre || n.title || 'Sans titre',
        folder: n.dossier || n.folder || 'Notes',
        date: n.date || '',
        preview: n.apercu || body.split('\n')[0].slice(0, 70),
        body,
        pinned: Boolean(n.epingle || n.pinned),
        clueId: n.indice || null,
        consequences: Array.isArray(n.consequences) ? n.consequences : [],
      });
    });
  }

  // 5) Photos (scenario/photos.json — merged with raw files in media/photos/)
  const metaPhotos = Array.isArray(_apps.photos) ? _apps.photos : [];
  const referencedFiles = new Set();
  metaPhotos.forEach((p, idx) => {
    const file = p.fichier || p.file || '';
    const src = p.src || (file ? `./media/photos/${encodeURIComponent(file)}` : '');
    if (!src) return;
    if (file) referencedFiles.add(file);
    const isVid = p.mediaType === 'video' || /\.(mp4|mov|webm|m4v)$/i.test(file || src);
    PHOTOS_GALLERY.push({
      id: p.id || `ph_${idx}`,
      src,
      mediaType: isVid ? 'video' : 'image',
      title: p.titre || p.title || file || 'Photo',
      date: p.date || '',
      location: p.lieu || p.location || '',
      album: p.album || 'Récents',
      caption: p.description || p.caption || '',
      clueId: p.indice || null,
      eerie: Boolean(p.important || p.eerie),
      consequences: Array.isArray(p.consequences) ? p.consequences : [],
    });
  });
  (USER_MEDIA.photos || []).forEach((f, idx) => {
    if (referencedFiles.has(f.file)) return;
    PHOTOS_GALLERY.push({
      id: `media_ph_${idx}`,
      src: f.src,
      mediaType: f.mediaType || 'image',
      title: f.title,
      date: f.mediaType === 'video' ? 'Vidéo' : 'Photo',
      location: '',
      album: 'Récents',
      caption: '',
      clueId: null,
    });
  });

  // 6) Dictaphone (scenario/dictaphone.json + media/enregistrements/)
  const metaMemos = Array.isArray(_apps.dictaphone) ? _apps.dictaphone : [];
  const usedMemoFiles = new Set();
  metaMemos.forEach((m, idx) => {
    const file = m.fichier || m.file || '';
    if (file) usedMemoFiles.add(file);
    const lines = String(m.transcription || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const durSec = Number(m.dureeSec) || Math.max(8, lines.length * 3);
    const mins = Math.floor(durSec / 60);
    const secs = durSec % 60;
    VOICE_MEMOS.push({
      id: m.id || `memo_${idx}`,
      title: m.titre || m.title || 'Enregistrement',
      date: m.date || '',
      location: m.lieu || m.location || '',
      durationSec: durSec,
      durationLabel: m.duree || `${mins}:${String(secs).padStart(2, '0')}`,
      audioSrc: m.src || (file ? `./media/enregistrements/${encodeURIComponent(file)}` : null),
      clueId: m.indice || null,
      isClue: Boolean(m.important || m.isClue),
      consequences: Array.isArray(m.consequences) ? m.consequences : [],
      transcriptSteps: lines.length
        ? lines.map((txt, li) => ({ at: Math.round((li * durSec) / Math.max(1, lines.length)), text: txt }))
        : [{ at: 0, text: file ? `Audio : ${file}` : 'Aucune transcription.' }],
    });
  });
  (USER_MEDIA.enregistrements || []).forEach((f, idx) => {
    if (usedMemoFiles.has(f.file)) return;
    VOICE_MEMOS.push({
      id: `media_memo_${idx}`,
      title: f.title,
      date: 'Enregistrement',
      location: '',
      durationSec: 20,
      durationLabel: 'Audio',
      audioSrc: f.src,
      clueId: null,
      isClue: false,
      transcriptSteps: [{ at: 0, text: `Lecture : ${f.file}` }],
    });
  });

  // 7) Surfari / Googol (scenario/surfari.json)
  if (Array.isArray(_apps.surfari)) {
    _apps.surfari.forEach((t, ti) => {
      GOOGOL_TABS.push({
        id: t.id || `stab_${ti}`,
        shortTitle: t.onglet || t.shortTitle || `Onglet ${ti + 1}`,
        query: t.recherche || t.query || '',
        results: (t.resultats || t.results || []).map((r, ri) => ({
          id: r.id || `sres_${ti}_${ri}`,
          site: r.site || 'site.fr',
          title: r.titre || r.title || 'Page',
          snippet: r.extrait || r.snippet || '',
          clueId: r.indice || null,
          pageTheme: r.theme || 'article',
          pageBrand: r.marque || r.site || 'SITE WEB',
          pageHeading: r.titrePage || r.titre || r.title || '',
          pageMeta: r.meta || '',
          consequences: Array.isArray(r.consequences) ? r.consequences : [],
          pageBody: Array.isArray(r.paragraphes)
            ? r.paragraphes
            : String(r.contenu || r.extrait || '')
                .split('\n\n')
                .filter(Boolean),
        })),
      });
    });
  }

  // 8) NéoBanque (scenario/banque.json)
  if (_apps.banque && typeof _apps.banque === 'object') {
    if (_apps.banque.solde) BANK_INFO.balance = String(_apps.banque.solde);
    if (_apps.banque.carte) BANK_INFO.cardLast4 = String(_apps.banque.carte);
    if (_apps.banque.iban) BANK_INFO.iban = String(_apps.banque.iban);
    if (Array.isArray(_apps.banque.transactions)) {
      _apps.banque.transactions.forEach((tx, idx) => {
        BANK_TRANSACTIONS.push({
          id: tx.id || `tx_${idx}`,
          merchant: tx.commercant || tx.merchant || 'Paiement',
          category: tx.categorie || tx.category || 'Autre',
          date: tx.date || '',
          amount: Number(tx.montant ?? tx.amount) || 0,
          ref: tx.libelle || tx.ref || '',
          clueId: tx.indice || null,
          consequences: Array.isArray(tx.consequences) ? tx.consequences : [],
        });
      });
    }
  }

  // 9) Amazoof (scenario/amazoof.json)
  if (_apps.amazoof && typeof _apps.amazoof === 'object') {
    const orders = Array.isArray(_apps.amazoof.commandes) ? _apps.amazoof.commandes : [];
    orders.forEach((o, idx) => {
      AMAZOOF_ORDERS.push({
        id: o.id || `AZ-${10000 + idx}`,
        date: o.date || '',
        status: o.statut || o.status || 'Livré',
        total: Number(o.total) || 0,
        clueId: o.indice || null,
        consequences: Array.isArray(o.consequences) ? o.consequences : [],
        items: (o.articles || o.items || []).map((it) => ({
          name: it.nom || it.name || 'Article',
          price: Number(it.prix ?? it.price) || 0,
          note: it.note || '',
        })),
      });
    });
    const catalog = Array.isArray(_apps.amazoof.catalogue) ? _apps.amazoof.catalogue : [];
    catalog.forEach((c, idx) => {
      AMAZOOF_CATALOG.push({
        id: c.id || `cat_${idx}`,
        name: c.nom || c.name || 'Produit',
        price: Number(c.prix ?? c.price) || 0,
        rating: c.note || '4,7',
        reviews: Number(c.avis) || 120,
        desc: c.description || c.desc || '',
      });
    });
  }

  // 10) Messagerie vocale (scenario/voicemails.json + media/boite-vocale/)
  const metaVms = Array.isArray(_apps.voicemails) ? _apps.voicemails : [];
  const usedVmFiles = new Set();
  metaVms.forEach((v, idx) => {
    const file = v.fichier || v.file || '';
    if (file) usedVmFiles.add(file);
    VOICEMAILS.push({
      id: v.id || `vm_${idx}`,
      from: v.de || v.from || 'Contact',
      contactId: v.contactId || '',
      time: v.heure || v.time || '',
      duration: v.duree || v.duration || '0:15',
      audioSrc: v.src || (file ? `./media/boite-vocale/${encodeURIComponent(file)}` : null),
      transcript: v.transcription || v.transcript || '',
      clueId: v.indice || null,
    });
  });
  (USER_MEDIA.boiteVocale || []).forEach((f, idx) => {
    if (usedVmFiles.has(f.file)) return;
    VOICEMAILS.push({
      id: `media_vm_${idx}`,
      from: f.title,
      contactId: '',
      time: 'Audio',
      duration: 'Audio',
      audioSrc: f.src,
      transcript: `Message vocal : ${f.file}`,
      clueId: null,
    });
  });

  // 11) Musique (scenario/musique.json + media/musique/)
  const metaMusic = Array.isArray(_apps.musique) ? _apps.musique : [];
  const usedMusicFiles = new Set();
  metaMusic.forEach((t, idx) => {
    const file = t.fichier || t.file || '';
    if (file) usedMusicFiles.add(file);
    MUSIC_TRACKS.push({
      id: t.id || `trk_${idx}`,
      title: t.titre || t.title || file || 'Piste',
      artist: t.artiste || t.artist || 'Artiste',
      album: t.album || '',
      duration: t.duree || t.duration || '3:00',
      audioSrc: t.src || (file ? `./media/musique/${encodeURIComponent(file)}` : null),
      color: t.couleur || hashColor(t.titre || idx),
    });
  });
  (USER_MEDIA.musique || []).forEach((f, idx) => {
    if (usedMusicFiles.has(f.file)) return;
    MUSIC_TRACKS.push({
      id: `media_trk_${idx}`,
      title: f.title,
      artist: 'Musique',
      album: '',
      duration: 'Audio',
      audioSrc: f.src,
      color: hashColor(f.title),
    });
  });

  // 12) Plans (scenario/plans.json)
  if (Array.isArray(_apps.plans)) {
    _apps.plans.forEach((p, idx) => {
      MAP_PLACES.push({
        id: p.id || `pl_${idx}`,
        name: p.nom || p.name || 'Lieu',
        subtitle: p.sousTitre || p.subtitle || '',
        x: Number(p.x) || 50,
        y: Number(p.y) || 50,
        color: p.couleur || p.color || '#0a84ff',
        desc: p.description || p.desc || '',
        clueId: p.indice || null,
      });
    });
  }

  // 13) Fichiers / Cours de la fac (scenario/fichiers.json + media/fichiers/)
  const metaFiles = Array.isArray(_apps.fichiers) ? _apps.fichiers : [];
  const usedDocFiles = new Set();
  metaFiles.forEach((f, idx) => {
    const file = f.fichier || f.file || '';
    if (file) usedDocFiles.add(file);
    const ext = file ? (file.split('.').pop() || '').toLowerCase() : '';
    const inferredType =
      f.type ||
      (ext === 'pdf'
        ? 'pdf'
        : ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext)
          ? 'image'
          : ext === 'doc' || ext === 'docx'
            ? 'doc'
            : 'pdf');
    FILES_DATA.push({
      id: f.id || `file_${idx}`,
      title: f.titre || f.title || file || 'Document',
      folder: f.dossier || f.folder || 'Cours Fac',
      type: inferredType,
      date: f.date || '',
      size: f.taille || f.size || (f.contenu ? `${Math.max(12, Math.round(String(f.contenu).length / 40))} Ko` : '148 Ko'),
      content: f.contenu || f.content || '',
      src: f.src || (file ? `./media/fichiers/${encodeURIComponent(file)}` : null),
      fileName: file,
      clueId: f.indice || null,
      consequences: Array.isArray(f.consequences) ? f.consequences : [],
    });
  });
  (USER_MEDIA.fichiers || []).forEach((f, idx) => {
    if (usedDocFiles.has(f.file)) return;
    const ext = (f.file.split('.').pop() || '').toLowerCase();
    FILES_DATA.push({
      id: `media_file_${idx}`,
      title: f.file,
      folder: 'Téléchargements',
      type: ext === 'pdf' ? 'pdf' : ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext) ? 'image' : 'doc',
      date: 'Document',
      size: 'Fichier',
      content: '',
      src: f.src,
      fileName: f.file,
      clueId: null,
    });
  });
})();


/* ===== icons.js ===== */
// Full-bleed custom squircle SVG icons for Home Screen & Dock (including Flappy Patate!)

const HOME_APPS = [
  {
    id: 'photos',
    name: 'Photos',
    bg: 'linear-gradient(180deg, #ffffff, #f2f2f7)',
    lockedBadge: true,
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <ellipse cx="30" cy="14" rx="7.5" ry="12.5" fill="#FF9500" opacity="0.92"/>
      <ellipse cx="41.3" cy="18.7" rx="7.5" ry="12.5" transform="rotate(45 41.3 18.7)" fill="#FFCC00" opacity="0.92"/>
      <ellipse cx="46" cy="30" rx="7.5" ry="12.5" transform="rotate(90 46 30)" fill="#34C759" opacity="0.92"/>
      <ellipse cx="41.3" cy="41.3" rx="7.5" ry="12.5" transform="rotate(135 41.3 41.3)" fill="#00C7BE" opacity="0.92"/>
      <ellipse cx="30" cy="46" rx="7.5" ry="12.5" fill="#007AFF" opacity="0.92"/>
      <ellipse cx="18.7" cy="41.3" rx="7.5" ry="12.5" transform="rotate(45 18.7 41.3)" fill="#5856D6" opacity="0.92"/>
      <ellipse cx="14" cy="30" rx="7.5" ry="12.5" transform="rotate(90 14 30)" fill="#AF52DE" opacity="0.92"/>
      <ellipse cx="18.7" cy="18.7" rx="7.5" ry="12.5" transform="rotate(135 18.7 18.7)" fill="#FF2D55" opacity="0.92"/>
    </svg>`,
  },
  {
    id: 'notes',
    name: 'Notes',
    bg: 'linear-gradient(180deg, #ffd426 0%, #f5b800 28%, #fbfbfd 28%, #ededf2 100%)',
    lockedBadge: true,
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <line x1="0" y1="17.5" x2="60" y2="17.5" stroke="#d1d1d6" stroke-width="1.6" stroke-dasharray="3 2.5"/>
      <line x1="8" y1="27" x2="52" y2="27" stroke="#c7c7cc" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="8" y1="36.5" x2="52" y2="36.5" stroke="#c7c7cc" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="8" y1="46" x2="39" y2="46" stroke="#c7c7cc" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'files',
    name: 'Fichiers',
    bg: 'linear-gradient(180deg, #ffffff, #edf2fb)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <path d="M8 17a5 5 0 015-5h11.5a4 4 0 013.2 1.6L30.5 17H47a5 5 0 015 5v23a5 5 0 01-5 5H13a5 5 0 01-5-5V17z" fill="#3b9eff"/>
      <path d="M8 22a4 4 0 014-4h36a4 4 0 014 4v23a5 5 0 01-5 5H13a5 5 0 01-5-5V22z" fill="url(#filesGrad)"/>
      <rect x="14" y="23" width="32" height="2.4" rx="1.2" fill="#ffffff" opacity="0.5"/>
      <defs>
        <linearGradient id="filesGrad" x1="30" y1="18" x2="30" y2="50" gradientUnits="userSpaceOnUse">
          <stop stop-color="#38bdf8"/>
          <stop offset="1" stop-color="#007aff"/>
        </linearGradient>
      </defs>
    </svg>`,
  },
  {
    id: 'voicememos',
    name: 'Dictaphone',
    bg: 'linear-gradient(180deg, #1f1f24, #09090b)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <line x1="4" y1="30" x2="56" y2="30" stroke="#3a3a3c" stroke-width="1.6"/>
      <rect x="6" y="23" width="4" height="14" rx="2" fill="#ff453a"/>
      <rect x="13" y="16" width="4" height="28" rx="2" fill="#ff453a"/>
      <rect x="20" y="8" width="4" height="44" rx="2" fill="#ff453a"/>
      <rect x="28" y="13" width="4" height="34" rx="2" fill="#ff6961"/>
      <rect x="36" y="6" width="4" height="48" rx="2" fill="#ff453a"/>
      <rect x="43" y="17" width="4" height="26" rx="2" fill="#ff453a"/>
      <rect x="50" y="24" width="4" height="12" rx="2" fill="#ff453a"/>
    </svg>`,
  },
  {
    id: 'maps',
    name: 'Plans',
    bg: 'linear-gradient(135deg, #4cd97b 0%, #32b8f5 52%, #f6c85f 100%)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <path d="M-4 44L30 12L64 44" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.92"/>
      <path d="M10 62L38 26" stroke="#ffd60a" stroke-width="6" stroke-linecap="round" opacity="0.9"/>
      <circle cx="30" cy="30" r="13" fill="#007aff" stroke="#fff" stroke-width="4"/>
      <path d="M30 22l5.2 12-5.2-2.8-5.2 2.8L30 22z" fill="#fff"/>
    </svg>`,
  },
  {
    id: 'calendar',
    name: 'Calendrier',
    bg: 'linear-gradient(180deg, #ffffff, #f2f2f7)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <rect x="0" y="0" width="60" height="19" fill="#ff3b30"/>
      <text x="30" y="13.5" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" letter-spacing="0.8" font-family="-apple-system,sans-serif">SAM.</text>
      <text x="30" y="49" text-anchor="middle" fill="#1c1c1e" font-size="31" font-weight="400" font-family="-apple-system,sans-serif">23</text>
    </svg>`,
  },
  {
    id: 'clock',
    name: 'Horloge',
    bg: 'linear-gradient(180deg, #1c1c1e, #000)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <circle cx="30" cy="30" r="25" fill="#fff"/>
      <line x1="30" y1="30" x2="30" y2="13" stroke="#111" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="30" y1="30" x2="43" y2="30" stroke="#111" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="30" y1="30" x2="19" y2="41" stroke="#ff9500" stroke-width="2" stroke-linecap="round"/>
      <circle cx="30" cy="30" r="3.2" fill="#ff9500"/>
    </svg>`,
  },
  {
    id: 'camera',
    name: 'App. photo',
    bg: 'linear-gradient(180deg, #ececf0, #b4b4ba)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <rect x="6" y="16" width="48" height="33" rx="8" fill="#1c1c1e"/>
      <path d="M19 16l3.5-6h15l3.5 6" fill="#1c1c1e"/>
      <circle cx="30" cy="33" r="11" fill="#3a3a3c" stroke="#98989d" stroke-width="2.6"/>
      <circle cx="30" cy="33" r="5" fill="#0a84ff" opacity="0.72"/>
      <circle cx="27.5" cy="30.5" r="1.8" fill="#ffffff" opacity="0.7"/>
      <circle cx="46" cy="23" r="2.6" fill="#ffcc00"/>
    </svg>`,
  },
  {
    id: 'weather',
    name: 'Météo',
    bg: 'linear-gradient(180deg, #1c4e9c, #4da6ff)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <circle cx="39" cy="21" r="11.5" fill="#ffd60a"/>
      <path d="M15 45h27a9 9 0 001.5-17.8A12 12 0 0021.2 24.4 9.5 9.5 0 0015 45z" fill="#fff" opacity="0.96"/>
    </svg>`,
  },
  {
    id: 'calculator',
    name: 'Calculette',
    bg: 'linear-gradient(145deg, #131b2e, #0b101d)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <rect x="7" y="7" width="20" height="20" rx="6" fill="#25324d"/>
      <rect x="33" y="7" width="20" height="20" rx="6" fill="#06b6d4"/>
      <rect x="7" y="33" width="20" height="20" rx="6" fill="#25324d"/>
      <rect x="33" y="33" width="20" height="20" rx="6" fill="#10b981"/>
      <path d="M17 12.5v9M12.5 17h9M38.5 17h9M38.5 40.5h9M38.5 45.5h9M12.5 43h9" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'bank',
    name: 'NéoBanque',
    bg: 'linear-gradient(135deg, #064e3b, #059669 55%, #10b981)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <path d="M30 9L10 21h40L30 9z" fill="#fff" opacity="0.95"/>
      <rect x="13" y="24" width="6" height="19" rx="2" fill="#d1fae5"/>
      <rect x="27" y="24" width="6" height="19" rx="2" fill="#d1fae5"/>
      <rect x="41" y="24" width="6" height="19" rx="2" fill="#d1fae5"/>
      <rect x="9" y="45" width="42" height="6" rx="3" fill="#fff"/>
    </svg>`,
  },
  {
    id: 'kefa',
    name: 'Kefa',
    bg: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <path d="M16 12v36M16 32l19-18M23 26l19 22" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="44" cy="14" r="4.5" fill="#fde047"/>
    </svg>`,
  },
  {
    id: 'amazoof',
    name: 'Amazoof',
    bg: 'linear-gradient(180deg, #1e293b, #0f172a)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <text x="30" y="34" text-anchor="middle" fill="#fff" font-size="28" font-weight="900" font-family="-apple-system,sans-serif">a</text>
      <path d="M13 40c8 7 24 7 34 0" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      <path d="M43 37l5 2-2 5" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'flappypatate',
    name: 'Flappy Patate',
    bg: 'linear-gradient(180deg, #4ec0ca 0%, #8be0e8 68%, #ded895 68%, #d2c976 100%)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <!-- Top & bottom kitchen knife blades -->
      <path d="M40 0h10v19l-10-4V0z" fill="#e5e7eb" stroke="#64748b" stroke-width="1.4"/>
      <path d="M40 43l10-4v21H40V43z" fill="#e5e7eb" stroke="#64748b" stroke-width="1.4"/>
      <rect x="44" y="0" width="2" height="16" fill="#ffffff" opacity="0.6"/>
      <!-- Cute flying potato -->
      <ellipse cx="22" cy="31" rx="14.5" ry="11.5" transform="rotate(-10 22 31)" fill="#c98e4b" stroke="#6e451b" stroke-width="2.2"/>
      <circle cx="15" cy="34" r="1.4" fill="#9c662c"/>
      <circle cx="24" cy="37" r="1.3" fill="#9c662c"/>
      <circle cx="13" cy="26" r="1.1" fill="#9c662c"/>
      <!-- Tiny wing -->
      <ellipse cx="14" cy="32" rx="4.5" ry="2.8" transform="rotate(-24 14 32)" fill="#e6b676" stroke="#6e451b" stroke-width="1.3"/>
      <!-- Big panicked eyes -->
      <circle cx="26" cy="27.5" r="3.6" fill="#fff" stroke="#1c1c1e" stroke-width="1.2"/>
      <circle cx="31.5" cy="27" r="3.3" fill="#fff" stroke="#1c1c1e" stroke-width="1.2"/>
      <circle cx="27" cy="27.5" r="1.4" fill="#111"/>
      <circle cx="32.5" cy="27" r="1.3" fill="#111"/>
      <ellipse cx="29" cy="33" rx="2.4" ry="1.8" fill="#5a2614"/>
    </svg>`,
  },
  {
    id: 'patatebocal',
    name: 'Patate Bocal',
    bg: 'linear-gradient(180deg, #090a10, #000000)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <defs>
        <linearGradient id="pbNeon" x1="8" y1="16" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#00f0ff"/>
          <stop offset="35%" stop-color="#39ff14"/>
          <stop offset="65%" stop-color="#ffe600"/>
          <stop offset="100%" stop-color="#d946ef"/>
        </linearGradient>
      </defs>
      <!-- White flask neck -->
      <line x1="23" y1="4" x2="23" y2="17" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="37" y1="4" x2="37" y2="17" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Rainbow glowing round jar -->
      <path d="M23 17 A19 19 0 1 0 37 17" stroke="url(#pbNeon)" stroke-width="3" stroke-linecap="round" fill="none"/>
      <!-- Cute expressive potato inside -->
      <ellipse cx="30" cy="40" rx="11.5" ry="9" fill="#f3a638" stroke="#8a4b08" stroke-width="1.6"/>
      <circle cx="24" cy="43" r="1.2" fill="#c97214"/>
      <circle cx="36" cy="42" r="1.1" fill="#c97214"/>
      <!-- Big emotional shiny eyes -->
      <circle cx="26.5" cy="38.5" r="3" fill="#1c1c1e"/>
      <circle cx="33.5" cy="38.5" r="3" fill="#1c1c1e"/>
      <circle cx="25.6" cy="37.5" r="1.1" fill="#fff"/>
      <circle cx="32.6" cy="37.5" r="1.1" fill="#fff"/>
      <path d="M27.5 43.2c1.4 1.1 3.6 1.1 5 0" stroke="#5a2614" stroke-width="1.3" stroke-linecap="round"/>
      <!-- Mini dropping potato in neck -->
      <ellipse cx="30" cy="11" rx="4.5" ry="3.5" fill="#f3a638" stroke="#8a4b08" stroke-width="1"/>
      <circle cx="28.8" cy="10.5" r="0.8" fill="#111"/>
      <circle cx="31.2" cy="10.5" r="0.8" fill="#111"/>
    </svg>`,
  },
  {
    id: 'stickgrappin',
    name: 'Stick-Grappin',
    bg: 'linear-gradient(160deg, #1f2937, #090d16)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <line x1="48" y1="8" x2="26" y2="28" stroke="#38bdf8" stroke-width="2.6" stroke-dasharray="3 2"/>
      <circle cx="48" cy="8" r="4" fill="#38bdf8"/>
      <!-- Black stickman swinging -->
      <circle cx="24" cy="21" r="6" fill="#000" stroke="#fff" stroke-width="1.8"/>
      <path d="M24 27l-2 13m2-9l8-4m-8 4l-9 4m7 5l8 9m-8-9l-8 8" stroke="#000" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M24 27l-2 13m2-9l8-4m-8 4l-9 4m7 5l8 9m-8-9l-8 8" stroke="#e2e8f0" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'groinsaut',
    name: 'Groin-Saut',
    bg: 'linear-gradient(180deg, #fef9e7, #f5e6c4)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <path d="M0 15h60M0 30h60M0 45h60M15 0v60M30 0v60M45 0v60" stroke="#e2d1a8" stroke-width="1"/>
      <rect x="11" y="47" width="38" height="7" rx="3.5" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
      <!-- Cute pink pig jumping -->
      <circle cx="19" cy="18" r="5" fill="#f472b6" stroke="#be185d" stroke-width="1.5"/>
      <circle cx="41" cy="18" r="5" fill="#f472b6" stroke="#be185d" stroke-width="1.5"/>
      <ellipse cx="30" cy="30" rx="14" ry="12" fill="#f9a8d4" stroke="#be185d" stroke-width="1.8"/>
      <ellipse cx="30" cy="32" rx="6.5" ry="4.5" fill="#f472b6" stroke="#be185d" stroke-width="1.2"/>
      <circle cx="28" cy="32" r="1.2" fill="#831843"/>
      <circle cx="32" cy="32" r="1.2" fill="#831843"/>
      <circle cx="24" cy="25" r="2.2" fill="#111"/>
      <circle cx="36" cy="25" r="2.2" fill="#111"/>
      <!-- Little carrot -->
      <path d="M46 11l6-3-3 10-3-7z" fill="#f97316"/>
    </svg>`,
  },
  {
    id: 'appstore',
    name: 'PoireStore',
    bg: 'linear-gradient(155deg, #38bdf8, #2563eb 60%, #1d4ed8)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <line x1="30" y1="13" x2="16" y2="45" stroke="#fff" stroke-width="5.2" stroke-linecap="round"/>
      <line x1="30" y1="13" x2="44" y2="45" stroke="#fff" stroke-width="5.2" stroke-linecap="round"/>
      <line x1="12" y1="36" x2="48" y2="36" stroke="#fff" stroke-width="5.2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'settings',
    name: 'Réglages',
    bg: 'linear-gradient(180deg, #d1d1d6, #8e8e93)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <circle cx="30" cy="30" r="19" stroke="#2c2c2e" stroke-width="6" stroke-dasharray="5.5 4.4"/>
      <circle cx="30" cy="30" r="11" fill="#1c1c1e" stroke="#f2f2f7" stroke-width="2.6"/>
      <circle cx="30" cy="30" r="4.5" fill="#8e8e93"/>
    </svg>`,
  },
];

const DOCK_APPS = [
  {
    id: 'phone',
    name: 'Téléphone',
    bg: 'linear-gradient(180deg, #5ef075, #22c53b)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <path d="M17.2 12.6c1-1 2.6-1.2 3.8-.4l6.2 4.4c1.2.8 1.6 2.4 1 3.7l-2.4 4.8a22.5 22.5 0 008.8 8.8l4.8-2.4c1.3-.6 2.9-.2 3.7 1l4.4 6.2c.8 1.2.6 2.8-.4 3.8l-3 3c-2.8 2.8-7.2 3.6-10.8 1.8-9.4-4.4-17-12-21.4-21.4-1.8-3.6-1-8 1.8-10.8l3.5-2.5z" fill="#fff"/>
    </svg>`,
  },
  {
    id: 'messages',
    name: 'Messages',
    bg: 'linear-gradient(180deg, #5ef075, #22c53b)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <path d="M30 10C17.8 10 8 18.2 8 28.4c0 5.4 2.8 10.2 7.2 13.6-.4 3-1.8 5.6-3.6 7.4 3.6.2 7.4-1 10.2-2.8 2.6.8 5.4 1.2 8.2 1.2 12.2 0 22-8.2 22-18.4S42.2 10 30 10z" fill="#fff"/>
    </svg>`,
  },
  {
    id: 'safari',
    name: 'Surfari',
    bg: 'linear-gradient(180deg, #ffffff, #e9eff7)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <circle cx="30" cy="30" r="24" fill="url(#surfGrad)"/>
      <defs><linearGradient id="surfGrad" x1="30" y1="6" x2="30" y2="54"><stop stop-color="#4cc9ff"/><stop offset="1" stop-color="#007aff"/></linearGradient></defs>
      <circle cx="30" cy="30" r="21" stroke="#fff" stroke-width="1.2" stroke-dasharray="1.5 3.6" opacity="0.7"/>
      <polygon points="43,17 33.4,33.4 17,43 26.6,26.6" fill="#fff"/>
      <polygon points="43,17 33.4,33.4 26.6,26.6" fill="#ff3b30"/>
    </svg>`,
  },
  {
    id: 'music',
    name: 'Musique',
    bg: 'linear-gradient(180deg, #ff5e7e, #fa233b)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <path d="M23 41V18l21-4.8v22.5" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M23 23.5l21-4.8" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/>
      <ellipse cx="18.5" cy="42.5" rx="6" ry="4.8" transform="rotate(-15 18.5 42.5)" fill="#fff"/>
      <ellipse cx="39.5" cy="37" rx="6" ry="4.8" transform="rotate(-15 39.5 37)" fill="#fff"/>
    </svg>`,
  },
];


/* ===== social-commerce.js ===== */
// NéoBanque, Kefa (with clickable Tweet details + Comments + Branching Comment Choices!), Amazoof & PoireStore
// 100% SVG icons — ZERO emojis on UI buttons or symbols!



function escSC(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* ==================== NÉOBANQUE (Bank App with Login) ==================== */
function renderBankApp(container, ctx) {
  if (!ctx.state.bankLoggedIn) {
    container.innerHTML = `
      <div class="bank-login-wrap">
        <div style="text-align:center;margin-bottom:24px;">
          <div style="width:58px;height:58px;border-radius:18px;background:linear-gradient(135deg,#059669,#10b981);display:inline-flex;align-items:center;justify-content:center;color:#fff;margin-bottom:10px;box-shadow:0 8px 22px rgba(16,185,129,0.35);">
            ${svgIcon('bank', 28)}
          </div>
          <h2 style="margin:0;font-size:24px;color:#fff;">NéoBanque</h2>
          <p style="margin:5px 0 0;font-size:13px;color:rgba(255,255,255,0.65);">Espace client sécurisé</p>
        </div>

        <label style="font-size:12px;color:#94a3b8;margin-bottom:4px;display:block;">Numéro d’identifiant</label>
        <input class="bank-input" id="bank-id-input" type="text" readonly inputmode="none" data-vkb="numeric" placeholder="Ex : 48291037" value="${escSC(ctx.state.bankDraftId || '')}" />

        <label style="font-size:12px;color:#94a3b8;margin-bottom:4px;display:block;">Mot de passe / Code secret</label>
        <input class="bank-input" id="bank-pw-input" type="password" readonly inputmode="none" data-vkb="numeric" placeholder="••••••••" />

        <div id="bank-err" style="color:#f87171;font-size:12.5px;min-height:18px;margin-bottom:8px;"></div>
        <button type="button" class="bank-btn" id="bank-login-btn">Se connecter</button>
        <p style="text-align:center;font-size:11.5px;color:rgba(255,255,255,0.58);margin-top:14px;">
          Identifiants oubliés ? Vérifiez vos notes personnelles.
        </p>
      </div>
    `;

    const idInput = container.querySelector('#bank-id-input');
    const pwInput = container.querySelector('#bank-pw-input');
    const errEl = container.querySelector('#bank-err');

    const tryLogin = () => {
      const uid = (idInput.value || '').replace(/\s+/g, '').trim();
      const pw = (pwInput.value || '').replace(/\s+/g, '').trim();
      ctx.state.bankDraftId = uid;
      if (uid === BANK_CREDENTIALS.userId && pw === BANK_CREDENTIALS.password) {
        sound.playUnlock();
        ctx.state.bankLoggedIn = true;
        renderBankApp(container, ctx);
      } else {
        sound.playError();
        errEl.textContent = 'Identifiant ou mot de passe incorrect.';
      }
    };

    container.querySelector('#bank-login-btn')?.addEventListener('click', tryLogin);
    idInput?.addEventListener('click', () => ctx.openVirtualKeyboard(idInput, 'numeric', () => ctx.openVirtualKeyboard(pwInput, 'numeric', tryLogin)));
    pwInput?.addEventListener('click', () => ctx.openVirtualKeyboard(pwInput, 'numeric', tryLogin));
    pwInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') tryLogin();
    });
    return;
  }

  const selectedTx = ctx.state.bankSelectedTx
    ? BANK_TRANSACTIONS.find((t) => t.id === ctx.state.bankSelectedTx)
    : null;

  if (selectedTx) {
    if (selectedTx.clueId) ctx.discoverClue(selectedTx.clueId);
    if (selectedTx.consequences && selectedTx.consequences.length && ctx.triggerActionConsequences) {
      ctx.triggerActionConsequences(`bank_tx_${selectedTx.id}`, selectedTx.consequences);
    }
    container.innerHTML = `
      <div class="ios-nav">
        <button type="button" class="ios-back-btn" id="bank-tx-back" style="color:#10b981;">${svgIcon('chevronLeft', 18)} Compte</button>
        <span class="ios-nav-title">Détail paiement</span>
        <span style="width:48px"></span>
      </div>
      <div class="app-scroll" style="padding:18px 16px;">
        <div style="text-align:center;padding:18px 0 22px;border-bottom:0.5px solid var(--ios-sep-dark);">
          <div style="font-size:14px;opacity:0.7;">${escSC(selectedTx.merchant)}</div>
          <div style="font-size:38px;font-weight:800;margin-top:4px;color:${selectedTx.amount > 0 ? '#10b981' : 'inherit'};">
            ${selectedTx.amount > 0 ? '+' : ''}${selectedTx.amount.toFixed(2).replace('.', ',')} €
          </div>
          <div style="font-size:12.5px;opacity:0.65;margin-top:4px;">${escSC(selectedTx.date)}</div>
        </div>
        <div class="settings-group" style="margin:16px 0;">
          <div class="settings-row"><span>Catégorie</span><span class="settings-val">${escSC(selectedTx.category)}</span></div>
          <div class="settings-row"><span>Statut</span><span class="settings-val" style="color:#10b981;">Confirmé</span></div>
          <div class="settings-row"><span>Carte</span><span class="settings-val">NéoCard •••• 4912</span></div>
          <div class="settings-row" style="flex-direction:column;align-items:flex-start;gap:4px;">
            <span style="font-size:12px;opacity:0.65;">Libellé complet</span>
            <span>${escSC(selectedTx.ref)}</span>
          </div>
        </div>
      </div>
    `;
    container.querySelector('#bank-tx-back')?.addEventListener('click', () => {
      sound.playTap();
      ctx.state.bankSelectedTx = null;
      renderBankApp(container, ctx);
    });
    return;
  }

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#10b981;display:inline-flex;align-items:center;gap:6px;">${svgIcon('bank', 17)} NéoBanque</span>
      <button type="button" class="ios-back-btn" id="bank-logout" style="font-size:12.5px;color:#f87171;">Déconnexion</button>
    </div>
    <div class="app-scroll">
      <div class="bank-card-hero" style="color:#fff;">
        <div style="display:flex;justify-content:space-between;font-size:11.5px;opacity:0.85;">
          <span>COMPTE COURANT</span>
          <span>NÉOCARD •••• ${escSC(BANK_INFO.cardLast4 || '4912')}</span>
        </div>
        <div style="font-size:34px;font-weight:800;margin:10px 0 4px;">${escSC(BANK_INFO.balance || '0,00 €')}</div>
        <div style="font-size:12.5px;opacity:0.85;">${escSC(OWNER_PROFILE.firstName)} ${escSC(OWNER_PROFILE.lastName)} • IBAN ${escSC(BANK_INFO.iban || 'FR76 •••• 9042')}</div>
      </div>

      <div style="padding:8px 16px 4px;font-size:12px;font-weight:700;opacity:0.65;letter-spacing:0.5px;">
        DERNIERS PAIEMENTS
      </div>

      ${
        BANK_TRANSACTIONS.length
          ? BANK_TRANSACTIONS.map(
              (tx) => `
              <button type="button" class="bank-tx-row" data-tx="${tx.id}">
                <div>
                  <div style="font-size:14.5px;font-weight:600;">${escSC(tx.merchant)}</div>
                  <div style="font-size:12px;opacity:0.65;margin-top:2px;">${escSC(tx.date)} • ${escSC(tx.category)}</div>
                </div>
                <div style="font-size:15px;font-weight:700;color:${tx.amount > 0 ? '#10b981' : 'inherit'};">
                  ${tx.amount > 0 ? '+' : ''}${tx.amount.toFixed(2).replace('.', ',')} €
                </div>
              </button>
            `
            ).join('')
          : `<div style="padding:32px 20px;text-align:center;opacity:0.6;font-size:13.5px;">Aucune opération enregistrée.</div>`
      }
    </div>
  `;

  container.querySelectorAll('[data-tx]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.bankSelectedTx = b.dataset.tx;
      renderBankApp(container, ctx);
    });
  });

  container.querySelector('#bank-logout')?.addEventListener('click', () => {
    sound.playLock();
    ctx.state.bankLoggedIn = false;
    ctx.state.bankSelectedTx = null;
    renderBankApp(container, ctx);
  });
}

/* ==================== KEFA (Social Feed — 100% Author-Driven) ==================== */
function getOwnerKefaHandle() {
  const keys = Object.keys(KEFA_PROFILES);
  return keys[0] || 'rose_m';
}

function getAllKefaPosts(ctx) {
  const dyn = Array.isArray(ctx.state.dynamicKefaPosts) ? ctx.state.dynamicKefaPosts : [];
  return [...dyn, ...KEFA_POSTS];
}

function getAvailablePlayerPostChoices(ctx) {
  const flags = ctx.state.storyFlags || new Set();
  const done = ctx.state.publishedKefaChoiceIds || new Set();
  return KEFA_PLAYER_POST_CHOICES.filter((cp) => {
    if (!cp.text || done.has(cp.id)) return false;
    if (cp.requiresFlag && !flags.has(cp.requiresFlag)) return false;
    return true;
  });
}

function renderKefaApp(container, ctx) {
  const ownerHandle = getOwnerKefaHandle();
  const ownerProf = ensureKefaProfile(ownerHandle, `${OWNER_PROFILE.firstName} ${OWNER_PROFILE.lastName}`.trim());
  const tab = ctx.state.kefaTab || 'feed';
  const profileHandle = ctx.state.kefaProfileHandle;
  const activeDmId = ctx.state.kefaDmId;
  const openPostId = ctx.state.kefaOpenPostId;
  const allPosts = getAllKefaPosts(ctx);
  const availPlayerPosts = getAvailablePlayerPostChoices(ctx);

  // 1) Profile View (clickable from ANY post, comment, or DM!)
  if (profileHandle) {
    const p = ensureKefaProfile(profileHandle);
    const posts = allPosts.filter((post) => post.author === profileHandle);
    container.innerHTML = `
      <div class="ios-nav">
        <button type="button" class="ios-back-btn" id="kefa-prof-back" style="color:#38bdf8;">${svgIcon('chevronLeft', 18)} Retour</button>
        <span class="ios-nav-title">${escSC(p.name)}</span>
        <span style="width:48px"></span>
      </div>
      <div class="app-scroll">
        <div style="height:84px;background:${p.bannerColor};"></div>
        <div style="padding:0 16px 14px;border-bottom:0.5px solid var(--ios-sep-dark);">
          <div class="kefa-avatar" style="width:66px;height:66px;font-size:26px;margin-top:-33px;border:3px solid #000;background:${p.avatarColor};cursor:default;">
            ${escSC(p.avatarText)}
          </div>
          <div style="font-size:19px;font-weight:800;margin-top:6px;">${escSC(p.name)}</div>
          <div style="font-size:13px;opacity:0.65;">@${escSC(p.handle)}</div>
          <p style="font-size:13.5px;line-height:1.4;margin:8px 0;">${escSC(p.bio || 'Aucune bio renseignée.')}</p>
          <div style="font-size:12px;opacity:0.65;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span style="display:inline-flex;align-items:center;gap:4px;">${svgIcon('pin', 13)} ${escSC(p.location)}</span>
            <span style="display:inline-flex;align-items:center;gap:4px;">${svgIcon('calendar', 13)} ${escSC(p.joined)}</span>
          </div>
          <div style="display:flex;gap:14px;margin-top:8px;font-size:13px;">
            <span><strong>${p.following}</strong> <span style="opacity:0.65;">abonnements</span></span>
            <span><strong>${p.followers}</strong> <span style="opacity:0.65;">abonnés</span></span>
          </div>
        </div>
        ${
          posts.length
            ? posts.map((post) => renderKefaPostHtml(post, ctx)).join('')
            : `<div style="padding:26px;text-align:center;opacity:0.65;font-size:13.5px;">@${escSC(p.handle)} n’a publié aucun kef.</div>`
        }
      </div>
    `;
    container.querySelector('#kefa-prof-back')?.addEventListener('click', () => {
      sound.playTap();
      ctx.state.kefaProfileHandle = null;
      renderKefaApp(container, ctx);
    });
    wireKefaPostEvents(container, ctx);
    return;
  }

  // 2) Post Detail View
  if (openPostId) {
    const post = allPosts.find((p) => p.id === openPostId);
    if (post) {
      const prof = ensureKefaProfile(post.author);
      const baseComments = KEFA_COMMENTS[post.id] || [];
      const userComments = ctx.state.kefaUserComments[post.id] || [];
      const allComments = [...baseComments, ...userComments];
      const choices = KEFA_COMMENT_CHOICES[post.id];
      const alreadyCommented = ctx.state.kefaCommentedPosts.has(post.id);
      const liked = ctx.state.kefaLikes.has(post.id);
      const rekefed = ctx.state.kefaRekefs.has(post.id);

      container.innerHTML = `
        <div class="ios-nav">
          <button type="button" class="ios-back-btn" id="kefa-post-back" style="color:#38bdf8;">${svgIcon('chevronLeft', 18)} Kef</button>
          <span class="ios-nav-title">Discussion</span>
          <span style="width:48px"></span>
        </div>
        <div class="app-scroll">
          <div style="padding:14px 16px;border-bottom:0.5px solid var(--ios-sep-dark);">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              <button type="button" class="kefa-avatar" data-open-kefa-profile="${prof.handle}" style="background:${prof.avatarColor};">
                ${escSC(prof.avatarText)}
              </button>
              <button type="button" class="kefa-author-btn" data-open-kefa-profile="${prof.handle}">
                <div style="font-weight:700;font-size:15px;">${escSC(prof.name)}</div>
                <div class="kefa-handle">@${escSC(prof.handle)}</div>
              </button>
            </div>
            <div style="font-size:15.5px;line-height:1.45;margin-bottom:10px;">${escSC(post.text)}</div>
            <div style="font-size:12px;opacity:0.6;padding-bottom:10px;border-bottom:0.5px solid var(--ios-sep-dark);">${escSC(post.time)} · Kefa pour pPhone</div>
            <div class="kefa-actions" style="padding-top:10px;justify-content:space-around;">
              <span style="display:inline-flex;align-items:center;gap:5px;">${svgIcon('comment', 16)} ${allComments.length}</span>
              <button type="button" class="kefa-act-btn ${rekefed ? 'rekefed' : ''}" data-kefa-rk="${post.id}" style="display:inline-flex;align-items:center;gap:5px;">
                ${svgIcon('repeat', 16)} ${post.rekefs + (rekefed ? 1 : 0)}
              </button>
              <button type="button" class="kefa-act-btn ${liked ? 'liked' : ''}" data-kefa-like="${post.id}" style="display:inline-flex;align-items:center;gap:5px;">
                ${svgIcon(liked ? 'heartFill' : 'heart', 16)} ${post.likes + (liked ? 1 : 0)}
              </button>
            </div>
          </div>

          <div style="padding:10px 16px 4px;font-size:11.5px;font-weight:700;opacity:0.6;letter-spacing:0.6px;">
            COMMENTAIRES (${allComments.length})
          </div>

          ${
            allComments.length
              ? allComments
                  .map((cm) => {
                    const cp = ensureKefaProfile(cm.author);
                    return `
                      <div class="kefa-post">
                        <button type="button" class="kefa-avatar" data-open-kefa-profile="${cp.handle}" style="width:34px;height:34px;font-size:14px;background:${cp.avatarColor};">
                          ${escSC(cp.avatarText)}
                        </button>
                        <div class="kefa-body">
                          <button type="button" class="kefa-author-btn" data-open-kefa-profile="${cp.handle}">
                            <strong>${escSC(cp.name)}</strong> <span class="kefa-handle">@${escSC(cp.handle)}${cm.time ? ` · ${escSC(cm.time)}` : ''}</span>
                          </button>
                          <div class="kefa-text">${escSC(cm.text)}</div>
                        </div>
                      </div>
                    `;
                  })
                  .join('')
              : `<div style="padding:20px;text-align:center;opacity:0.6;font-size:13px;">Aucun commentaire sur ce kef.</div>`
          }
        </div>
        ${
          choices && choices.length && !alreadyCommented
            ? `
              <div class="choices-dock">
                <div class="choices-label">Commenter en tant que @${escSC(ownerHandle)}</div>
                ${choices
                  .map(
                    (ch) => `<button type="button" class="choice-btn" data-kefa-comment-choice="${ch.id}">${escSC(ch.text)}</button>`
                  )
                  .join('')}
              </div>
            `
            : `<div class="chat-readonly-bar">${alreadyCommented ? 'Votre commentaire a été publié.' : 'Les commentaires sont fermés sur ce kef.'}</div>`
        }
      `;

      container.querySelector('#kefa-post-back')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.kefaOpenPostId = null;
        renderKefaApp(container, ctx);
      });

      container.querySelectorAll('[data-kefa-comment-choice]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ch = choices.find((c) => c.id === btn.dataset.kefaCommentChoice);
          if (!ch) return;
          sound.playSend();
          ctx.state.kefaCommentedPosts.add(post.id);
          if (!ctx.state.kefaUserComments[post.id]) ctx.state.kefaUserComments[post.id] = [];
          ctx.state.kefaUserComments[post.id].push({
            author: ownerHandle,
            time: 'à l’instant',
            text: ch.text,
          });
          if (ch.choiceTag) ctx.state.choicesMade.push(ch.choiceTag);
          if (ch.clueId) ctx.discoverClue(ch.clueId);
          if (ch.consequences && ch.consequences.length && ctx.triggerActionConsequences) {
            ctx.triggerActionConsequences(`kefa_comment_${post.id}_${ch.id}`, ch.consequences);
          }
          renderKefaApp(container, ctx);

          if (ch.replyText && ch.replyAuthor) {
            setTimeout(() => {
              ctx.state.kefaUserComments[post.id].push({
                author: ch.replyAuthor,
                time: 'maint.',
                text: ch.replyText,
              });
              sound.playNotification();
              if (ctx.state.activeApp === 'kefa' && ctx.state.kefaOpenPostId === post.id) {
                renderKefaApp(container, ctx);
              }
            }, 2200);
          }
        });
      });

      wireKefaPostEvents(container, ctx);
      return;
    }
  }

  // 3) DM Thread View
  if (tab === 'dms' && activeDmId) {
    const dm = KEFA_DMS.find((d) => d.id === activeDmId);
    if (dm) {
      if (dm.clueId) ctx.discoverClue(dm.clueId);
      const prof = ensureKefaProfile(dm.withHandle);
      container.innerHTML = `
        <div class="ios-nav">
          <button type="button" class="ios-back-btn" id="kefa-dm-back" style="color:#38bdf8;">${svgIcon('chevronLeft', 18)} Messages</button>
          <button type="button" class="kefa-author-btn" data-open-kefa-profile="${prof.handle}" style="text-align:center;">
            <div style="font-size:14px;font-weight:700;">${escSC(prof.name)}</div>
            <div style="font-size:11px;color:#38bdf8;">@${escSC(prof.handle)} • Voir profil</div>
          </button>
          <span style="width:48px"></span>
        </div>
        <div class="chat-messages">
          ${dm.messages
            .map(
              (m, i) => `
            ${i === 0 && m.time ? `<div class="chat-timestamp">${escSC(m.time)}</div>` : ''}
            <div class="bubble ${m.from}">${escSC(m.text)}</div>
          `
            )
            .join('')}
        </div>
        <div class="chat-readonly-bar">Connecté en tant que @${escSC(ownerHandle)}</div>
      `;
      container.querySelector('#kefa-dm-back')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.kefaDmId = null;
        renderKefaApp(container, ctx);
      });
      wireKefaProfileLinks(container, ctx);
      return;
    }
  }

  let bodyHtml = '';
  if (tab === 'feed') {
    bodyHtml = `
      <div class="ios-nav">
        <button type="button" class="kefa-avatar" data-open-kefa-profile="${ownerHandle}" style="width:30px;height:30px;font-size:13px;background:${ownerProf.avatarColor};">${escSC(ownerProf.avatarText)}</button>
        <span class="ios-nav-title" style="color:#38bdf8;font-weight:900;font-size:18px;">Kefa</span>
        ${
          availPlayerPosts.length
            ? `<button type="button" id="kefa-compose-btn" style="border:none;background:#0ea5e9;color:#fff;font-size:11.5px;font-weight:800;padding:5px 11px;border-radius:99px;cursor:pointer;">+ Keffer</button>`
            : `<span style="font-size:11px;opacity:0.65;">@${escSC(ownerHandle)}</span>`
        }
      </div>
      ${
        ctx.state.kefaComposeOpen && availPlayerPosts.length
          ? `
            <div style="padding:12px 14px;background:rgba(14,165,233,0.12);border-bottom:1px solid rgba(56,189,248,0.28);display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:11.5px;font-weight:800;color:#7dd3fc;">PUBLIER EN TANT QUE @${escSC(ownerHandle)}</span>
                <button type="button" id="kefa-compose-close" style="border:none;background:none;color:rgba(255,255,255,0.65);font-size:12px;cursor:pointer;">Fermer</button>
              </div>
              ${availPlayerPosts
                .map(
                  (cp) => `<button type="button" class="choice-btn" data-kefa-pub-choice="${cp.id}">${escSC(cp.text)}</button>`
                )
                .join('')}
            </div>
          `
          : ''
      }
      <div class="app-scroll">
        ${
          allPosts.length
            ? allPosts.map((post) => renderKefaPostHtml(post, ctx)).join('')
            : `<div style="padding:46px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucune publication pour le moment.</div>`
        }
      </div>
    `;
  } else if (tab === 'dms') {
    bodyHtml = `
      <div class="ios-nav">
        <span class="ios-nav-title">Messages privés</span>
        <span style="font-size:11.5px;color:#38bdf8;">@${escSC(ownerHandle)}</span>
      </div>
      <div class="app-scroll">
        ${
          KEFA_DMS.length
            ? KEFA_DMS.map((dm) => {
                const prof = ensureKefaProfile(dm.withHandle);
                const last = dm.messages[dm.messages.length - 1];
                return `
                  <button type="button" class="msg-list-item" data-kefa-dm="${dm.id}">
                    <span class="msg-unread-dot ${dm.unread && !ctx.state.readKefaDms.has(dm.id) ? '' : 'read'}"></span>
                    <div class="msg-avatar" style="background:${prof.avatarColor}">${escSC(prof.avatarText)}</div>
                    <div class="msg-meta">
                      <div class="msg-row-top">
                        <span class="msg-name">${escSC(prof.name)} <span class="kefa-handle">@${escSC(prof.handle)}</span></span>
                        <span class="msg-time">${escSC(dm.time)}</span>
                      </div>
                      <div class="msg-snip">${escSC(last ? last.text : '')}</div>
                    </div>
                  </button>
                `;
              }).join('')
            : `<div style="padding:46px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucun message privé.</div>`
        }
      </div>
    `;
  }

  container.innerHTML = `
    ${bodyHtml}
    <nav class="ios-tabbar">
      <button type="button" class="ios-tab ${tab === 'feed' ? 'active' : ''}" data-ktab="feed"><span class="tab-ico">${svgIcon('home', 19)}</span>Fil</button>
      <button type="button" class="ios-tab ${tab === 'dms' ? 'active' : ''}" data-ktab="dms"><span class="tab-ico">${svgIcon('mail', 19)}</span>Messages</button>
      <button type="button" class="ios-tab" data-open-kefa-profile="${ownerHandle}"><span class="tab-ico">${svgIcon('user', 19)}</span>Profil</button>
    </nav>
  `;

  container.querySelectorAll('[data-ktab]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.kefaTab = b.dataset.ktab;
      ctx.state.kefaDmId = null;
      ctx.state.kefaProfileHandle = null;
      ctx.state.kefaOpenPostId = null;
      renderKefaApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-kefa-dm]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      const id = b.dataset.kefaDm;
      ctx.state.readKefaDms.add(id);
      ctx.state.kefaDmId = id;
      renderKefaApp(container, ctx);
    });
  });

  container.querySelector('#kefa-compose-btn')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.kefaComposeOpen = !ctx.state.kefaComposeOpen;
    renderKefaApp(container, ctx);
  });
  container.querySelector('#kefa-compose-close')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.kefaComposeOpen = false;
    renderKefaApp(container, ctx);
  });
  container.querySelectorAll('[data-kefa-pub-choice]').forEach((b) => {
    b.addEventListener('click', () => {
      const cp = availPlayerPosts.find((c) => c.id === b.dataset.kefaPubChoice);
      if (!cp) return;
      sound.playSend();
      if (!ctx.state.publishedKefaChoiceIds) ctx.state.publishedKefaChoiceIds = new Set();
      ctx.state.publishedKefaChoiceIds.add(cp.id);
      ctx.state.kefaComposeOpen = false;
      if (!Array.isArray(ctx.state.dynamicKefaPosts)) ctx.state.dynamicKefaPosts = [];
      ctx.state.dynamicKefaPosts.unshift({
        id: `kuser_${Date.now()}`,
        author: ownerHandle,
        time: 'à l’instant',
        text: cp.text,
        likes: 0,
        rekefs: 0,
        replies: 0,
        clueId: null,
        consequencesLike: [],
        consequencesRekef: [],
      });
      if (cp.memoryFlag) ctx.state.storyFlags.add(cp.memoryFlag);
      if (cp.choiceTag) ctx.state.choicesMade.push(cp.choiceTag);
      if (cp.consequences && cp.consequences.length && ctx.triggerActionConsequences) {
        ctx.triggerActionConsequences(`kefa_post_${cp.id}`, cp.consequences);
      }
      if (ctx.triggerAutoSave) ctx.triggerAutoSave(true);
      renderKefaApp(container, ctx);
    });
  });

  wireKefaPostEvents(container, ctx);
}

function renderKefaPostHtml(post, ctx) {
  const prof = ensureKefaProfile(post.author);
  const liked = ctx.state.kefaLikes.has(post.id);
  const rekefed = ctx.state.kefaRekefs.has(post.id);
  const userReplies = (ctx.state.kefaUserComments[post.id] || []).length;
  const baseReplies = (KEFA_COMMENTS[post.id] || []).length;
  const canComment = !!KEFA_COMMENT_CHOICES[post.id] && !ctx.state.kefaCommentedPosts.has(post.id);
  if (post.clueId) ctx.discoverClue(post.clueId);

  return `
    <article class="kefa-post kefa-post-clickable" data-open-kefa-post="${post.id}">
      <button type="button" class="kefa-avatar" data-open-kefa-profile="${prof.handle}" style="background:${prof.avatarColor};">
        ${escSC(prof.avatarText)}
      </button>
      <div class="kefa-body">
        <button type="button" class="kefa-author-btn" data-open-kefa-profile="${prof.handle}">
          <strong>${escSC(prof.name)}</strong> <span class="kefa-handle">@${escSC(prof.handle)} · ${escSC(post.time)}</span>
        </button>
        <div class="kefa-text">${escSC(post.text)}</div>
        <div class="kefa-actions">
          <span style="display:inline-flex;align-items:center;gap:4px;">${svgIcon('comment', 15)} ${baseReplies + userReplies}</span>
          <button type="button" class="kefa-act-btn ${rekefed ? 'rekefed' : ''}" data-kefa-rk="${post.id}" style="display:inline-flex;align-items:center;gap:4px;">
            ${svgIcon('repeat', 15)} ${post.rekefs + (rekefed ? 1 : 0)}
          </button>
          <button type="button" class="kefa-act-btn ${liked ? 'liked' : ''}" data-kefa-like="${post.id}" style="display:inline-flex;align-items:center;gap:4px;">
            ${svgIcon(liked ? 'heartFill' : 'heart', 15)} ${post.likes + (liked ? 1 : 0)}
          </button>
        </div>
        ${canComment ? `<div class="kefa-comment-badge">${svgIcon('comment', 11)} Réponse possible</div>` : ''}
      </div>
    </article>
  `;
}

function wireKefaProfileLinks(container, ctx) {
  container.querySelectorAll('[data-open-kefa-profile]').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      sound.playTap();
      ctx.state.kefaProfileHandle = b.dataset.openKefaProfile;
      renderKefaApp(container, ctx);
    });
  });
}

function wireKefaPostEvents(container, ctx) {
  wireKefaProfileLinks(container, ctx);
  container.querySelectorAll('[data-open-kefa-post]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      sound.playTap();
      ctx.state.kefaOpenPostId = card.dataset.openKefaPost;
      renderKefaApp(container, ctx);
    });
  });
  container.querySelectorAll('[data-kefa-like]').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      sound.playTap(1.15);
      const id = b.dataset.kefaLike;
      if (ctx.state.kefaLikes.has(id)) {
        ctx.state.kefaLikes.delete(id);
      } else {
        ctx.state.kefaLikes.add(id);
        const post = getAllKefaPosts(ctx).find((p) => p.id === id);
        if (post && post.consequencesLike && post.consequencesLike.length && ctx.triggerActionConsequences) {
          ctx.triggerActionConsequences(`kefa_like_${id}`, post.consequencesLike);
        }
      }
      renderKefaApp(container, ctx);
    });
  });
  container.querySelectorAll('[data-kefa-rk]').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      sound.playTap(1.05);
      const id = b.dataset.kefaRk;
      if (ctx.state.kefaRekefs.has(id)) {
        ctx.state.kefaRekefs.delete(id);
      } else {
        ctx.state.kefaRekefs.add(id);
        const post = getAllKefaPosts(ctx).find((p) => p.id === id);
        if (post && post.consequencesRekef && post.consequencesRekef.length && ctx.triggerActionConsequences) {
          ctx.triggerActionConsequences(`kefa_rekef_${id}`, post.consequencesRekef);
        }
      }
      renderKefaApp(container, ctx);
    });
  });
}

/* ==================== AMAZOOF (Fake Amazon — 100% SVG!) ==================== */
function renderAmazoofApp(container, ctx) {
  const tab = ctx.state.azTab || 'orders';
  const cartCount = ctx.state.azCart.length;

  const itemIconFor = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes('gps') || lower.includes('balise')) return svgIcon('pin', 20);
    if (lower.includes('carte sd')) return svgIcon('sdCard', 20);
    if (lower.includes('lampe')) return svgIcon('torch', 20);
    if (lower.includes('batterie')) return svgIcon('battery', 20);
    if (lower.includes('trépied') || lower.includes('photo')) return svgIcon('camera', 20);
    if (lower.includes('bouchons')) return svgIcon('speaker', 20);
    return svgIcon('box', 20);
  };

  let bodyHtml = '';
  if (tab === 'orders') {
    bodyHtml = `
      <div style="padding:10px 14px 2px;font-size:17px;font-weight:800;">Mes commandes récentes</div>
      <div style="padding:0 14px 6px;font-size:12px;opacity:0.68;">Compte : ${escSC(OWNER_PROFILE.firstName)} ${escSC(OWNER_PROFILE.lastName)}</div>
      ${
        AMAZOOF_ORDERS.length
          ? AMAZOOF_ORDERS.map((ord) => {
              if (ord.clueId) ctx.discoverClue(ord.clueId);
              if (ord.consequences && ord.consequences.length && ctx.triggerActionConsequences) {
                ctx.triggerActionConsequences(`amazoof_ord_${ord.id}`, ord.consequences);
              }
              return `
                <div class="az-card">
                  <div style="display:flex;justify-content:space-between;font-size:11.5px;opacity:0.7;border-bottom:0.5px solid var(--ios-sep-dark);padding-bottom:6px;margin-bottom:8px;">
                    <span>CMD #${escSC(ord.id)} • ${escSC(ord.date)}</span>
                    <strong style="color:#f59e0b;">${ord.total.toFixed(2).replace('.', ',')} €</strong>
                  </div>
                  <div style="font-size:12px;color:#10b981;font-weight:700;margin-bottom:8px;display:inline-flex;align-items:center;gap:4px;">
                    ${svgIcon('check', 14)} ${escSC(ord.status)}
                  </div>
                  ${ord.items
                    .map(
                      (it) => `
                    <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;">
                      <div style="width:42px;height:42px;border-radius:10px;background:rgba(56,189,248,0.14);color:#38bdf8;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                        ${itemIconFor(it.name)}
                      </div>
                      <div style="flex:1;min-width:0;">
                        <div style="font-size:13px;font-weight:600;line-height:1.3;">${escSC(it.name)}</div>
                        <div style="font-size:11.5px;opacity:0.7;margin-top:2px;">${escSC(it.note)} • ${it.price.toFixed(2).replace('.', ',')} €</div>
                      </div>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              `;
            }).join('')
          : `<div style="padding:40px 20px;text-align:center;opacity:0.6;font-size:13.5px;">Aucune commande récente.</div>`
      }
    `;
  } else if (tab === 'shop') {
    bodyHtml = `
      <div style="padding:10px 14px 2px;font-size:17px;font-weight:800;">Recommandé pour ${escSC(OWNER_PROFILE.firstName)}</div>
      ${
        AMAZOOF_CATALOG.length
          ? AMAZOOF_CATALOG.map(
              (prod) => `
              <div class="az-card">
                <div style="display:flex;gap:12px;align-items:center;">
                  <div style="width:52px;height:52px;border-radius:14px;background:rgba(245,158,11,0.15);color:#f59e0b;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                    ${itemIconFor(prod.name)}
                  </div>
                  <div style="flex:1;">
                    <div style="font-size:14px;font-weight:700;line-height:1.3;">${escSC(prod.name)}</div>
                    <div style="font-size:12px;color:#f59e0b;margin-top:2px;display:inline-flex;align-items:center;gap:4px;">
                      ${svgIcon('star', 13)} <strong>${prod.rating}</strong> <span style="opacity:0.65;">(${prod.reviews})</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;margin-top:4px;">
                      <strong style="font-size:16px;">${prod.price.toFixed(2).replace('.', ',')} €</strong>
                      <span class="az-prime">${svgIcon('check', 11)} Zoof Prime</span>
                    </div>
                  </div>
                </div>
                <p style="font-size:12px;opacity:0.78;margin:8px 0 2px;line-height:1.4;">${escSC(prod.desc)}</p>
                <button type="button" class="az-buy-btn" data-az-add="${prod.id}">Ajouter au panier</button>
              </div>
            `
            ).join('')
          : `<div style="padding:40px 20px;text-align:center;opacity:0.6;font-size:13.5px;">Catalogue vide.</div>`
      }
    `;
  } else {
    const total = ctx.state.azCart.reduce((acc, item) => acc + item.price, 0);
    bodyHtml = `
      <div style="padding:10px 14px 4px;font-size:17px;font-weight:800;">Votre panier (${cartCount})</div>
      ${
        cartCount === 0
          ? `<div style="padding:40px 20px;text-align:center;opacity:0.65;font-size:13.5px;">Votre panier Amazoof est vide.</div>`
          : `
            ${ctx.state.azCart
              .map(
                (it, idx) => `
              <div class="az-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                <div>
                  <div style="font-size:13.5px;font-weight:600;">${escSC(it.name)}</div>
                  <div style="font-size:12.5px;color:#f59e0b;">${it.price.toFixed(2).replace('.', ',')} €</div>
                </div>
                <button type="button" class="ios-back-btn" data-az-rem="${idx}" style="color:#f87171;font-size:12.5px;">Retirer</button>
              </div>
            `
              )
              .join('')}
            <div style="padding:12px 14px;">
              <div style="font-size:15px;font-weight:700;margin-bottom:8px;">Sous-total : ${total.toFixed(2).replace('.', ',')} €</div>
              <button type="button" class="az-buy-btn" id="az-checkout-btn">Passer la commande</button>
            </div>
          `
      }
    `;
  }

  container.innerHTML = `
    <div class="az-header">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div class="az-brand">amazoof<span>.fr</span></div>
        <span style="font-size:11.5px;color:#cbd5e1;">Livrer à ${escSC(OWNER_PROFILE.firstName)}</span>
      </div>
      <div class="az-search">
        <span style="display:inline-flex;align-items:center;gap:6px;">${svgIcon('search', 14)} Rechercher sur Amazoof…</span>
        <span>${svgIcon('camera', 15)}</span>
      </div>
    </div>
    <div class="app-scroll">${bodyHtml}</div>
    <nav class="ios-tabbar">
      <button type="button" class="ios-tab ${tab === 'orders' ? 'active' : ''}" data-aztab="orders"><span class="tab-ico">${svgIcon('box', 19)}</span>Commandes</button>
      <button type="button" class="ios-tab ${tab === 'shop' ? 'active' : ''}" data-aztab="shop"><span class="tab-ico">${svgIcon('bag', 19)}</span>Boutique</button>
      <button type="button" class="ios-tab ${tab === 'cart' ? 'active' : ''}" data-aztab="cart"><span class="tab-ico">${svgIcon('cart', 19)}</span>Panier (${cartCount})</button>
    </nav>
  `;

  container.querySelectorAll('[data-aztab]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.azTab = b.dataset.aztab;
      renderAmazoofApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-az-add]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playScore();
      const prod = AMAZOOF_CATALOG.find((p) => p.id === b.dataset.azAdd);
      if (prod) ctx.state.azCart.push(prod);
      renderAmazoofApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-az-rem]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.azCart.splice(parseInt(b.dataset.azRem, 10), 1);
      renderAmazoofApp(container, ctx);
    });
  });

  container.querySelector('#az-checkout-btn')?.addEventListener('click', () => {
    sound.playError();
    ctx.showToast(`${svgIcon('bank', 15)} Validation NéoBanque requise`, true);
  });
}

/* ==================== POIRESTORE (Fake App Store — Uninstallable Mock Apps!) ==================== */
function renderAppStoreApp(container, ctx) {
  const tab = ctx.state.storeTab || 'today';
  const filtered =
    tab === 'games'
      ? POIRESTORE_APPS.filter((a) => a.cat === 'Jeux')
      : tab === 'apps'
      ? POIRESTORE_APPS.filter((a) => a.cat !== 'Jeux')
      : POIRESTORE_APPS;

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="display:inline-flex;align-items:center;gap:6px;color:#38bdf8;">${svgIcon('store', 18)} PoireStore</span>
      <span style="font-size:11.5px;opacity:0.65;">${escSC(OWNER_PROFILE.email)}</span>
    </div>
    <div class="app-scroll">
      ${
        tab === 'today'
          ? `
            <div class="store-hero">
              <div style="font-size:10.5px;font-weight:800;letter-spacing:1px;opacity:0.8;">SÉLECTION DU JOUR</div>
              <h2 style="margin:6px 0 4px;font-size:22px;">Les apps indispensables</h2>
              <p style="margin:0;font-size:12.5px;opacity:0.86;">Découvrez les nouveautés du PoireStore pour votre pPhone.</p>
            </div>
          `
          : `<h1 class="ios-large-title">${tab === 'games' ? 'Jeux' : 'Applications'}</h1>`
      }

      ${filtered
        .map(
          (app) => `
        <div class="store-row">
          <div class="store-ico" style="background:${app.bg};">${svgIcon(app.icon, 24)}</div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:15px;font-weight:700;">${escSC(app.name)}</div>
            <div style="font-size:12px;opacity:0.65;">${escSC(app.sub)} · ${escSC(app.cat)}</div>
            <div style="font-size:11.5px;color:#f59e0b;margin-top:2px;display:inline-flex;align-items:center;gap:3px;">
              ${svgIcon('star', 12)} ${app.rating}
            </div>
          </div>
          <button type="button" class="store-get-btn" data-store-get="${app.id}">OBTENIR</button>
        </div>
      `
        )
        .join('')}
    </div>
    <nav class="ios-tabbar">
      <button type="button" class="ios-tab ${tab === 'today' ? 'active' : ''}" data-stab="today"><span class="tab-ico">${svgIcon('sparkle', 19)}</span>Aujourd’hui</button>
      <button type="button" class="ios-tab ${tab === 'games' ? 'active' : ''}" data-stab="games"><span class="tab-ico">${svgIcon('gamepad', 19)}</span>Jeux</button>
      <button type="button" class="ios-tab ${tab === 'apps' ? 'active' : ''}" data-stab="apps"><span class="tab-ico">${svgIcon('store', 19)}</span>Apps</button>
    </nav>
  `;

  container.querySelectorAll('[data-stab]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.storeTab = b.dataset.stab;
      renderAppStoreApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-store-get]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playError();
      btn.textContent = 'Indisponible';
      btn.classList.add('blocked');
      ctx.showToast(`${svgIcon('lock', 14)} Mot de passe pCloud requis pour installer`, true, 2400);
    });
  });
}


/* ===== extra-games.js ===== */
// Two new parodic mini-games: Stick-Grappin (black stickman energy-grapple levels) & Groin-Saut (pig Doodle Jump parody!)

/* ==================== STICK-GRAPPIN (Black Stickman Pendulum Grapple — 3 Levels!) ==================== */
const STICK_LEVELS = [
  {
    name: 'Niveau 1 — Les Toits',
    length: 1150,
    anchors: [210, 410, 610, 810, 990],
    saws: [
      { x: 350, y: 0.72, r: 22, amp: 0, spd: 0 },
      { x: 690, y: 0.64, r: 24, amp: 28, spd: 0.04 },
    ],
    monsters: [
      { x: 520, y: 0.45, r: 17, amp: 45, spd: 0.035 },
    ],
  },
  {
    name: 'Niveau 2 — Couloir des Lames',
    length: 1380,
    anchors: [200, 390, 580, 770, 960, 1170],
    saws: [
      { x: 320, y: 0.56, r: 24, amp: 48, spd: 0.05 },
      { x: 680, y: 0.62, r: 26, amp: 52, spd: 0.055 },
      { x: 1040, y: 0.52, r: 24, amp: 45, spd: 0.06 },
    ],
    monsters: [
      { x: 490, y: 0.36, r: 18, amp: 55, spd: 0.045 },
      { x: 870, y: 0.68, r: 19, amp: 40, spd: 0.05 },
    ],
  },
  {
    name: 'Niveau 3 — La Tour Infernale',
    length: 1620,
    anchors: [190, 370, 550, 740, 930, 1130, 1340, 1490],
    saws: [
      { x: 300, y: 0.62, r: 24, amp: 56, spd: 0.06 },
      { x: 650, y: 0.48, r: 26, amp: 60, spd: 0.065 },
      { x: 1020, y: 0.64, r: 26, amp: 58, spd: 0.065 },
      { x: 1300, y: 0.5, r: 25, amp: 62, spd: 0.07 },
    ],
    monsters: [
      { x: 470, y: 0.36, r: 19, amp: 60, spd: 0.055 },
      { x: 840, y: 0.68, r: 19, amp: 55, spd: 0.06 },
      { x: 1210, y: 0.35, r: 20, amp: 60, spd: 0.06 },
    ],
  },
];

function renderStickGrappinApp(container, ctx) {
  let lvlIdx = ctx.state.stickLevel || 0;

  container.innerHTML = `
    <div class="fp-wrap" id="sg-wrap" style="background:#0f172a;">
      <canvas class="fp-canvas" id="sg-canvas"></canvas>
      <div class="fp-hud" style="top:10px;">
        <div class="fp-best-pill" id="sg-lvl-pill" style="background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.45);font-size:12px;">
          ${STICK_LEVELS[lvlIdx].name}
        </div>
        <div class="fp-best-pill" id="sg-prog-pill" style="margin-top:4px;">0%</div>
      </div>
      <div class="fp-overlay" id="sg-overlay">
        <div class="fp-card" style="background:#111827;color:#f8fafc;border-color:#38bdf8;">
          <div style="font-size:34px;margin-bottom:4px;">🥷⚡</div>
          <h2 id="sg-title" style="color:#38bdf8;">Stick-Grappin</h2>
          <p id="sg-desc" style="color:#cbd5e1;">Maintiens appuyé pour tirer ton <strong>câble-grappin</strong> vers le plafond et te balancer ! Esquive les lames et les monstres jusqu’au drapeau !</p>
          <button class="fp-play-btn" id="sg-play-btn" style="background:linear-gradient(135deg,#0284c7,#38bdf8);box-shadow:0 4px 0 #0369a1;">Jouer</button>
        </div>
      </div>
    </div>
  `;

  const wrap = container.querySelector('#sg-wrap');
  const canvas = container.querySelector('#sg-canvas');
  const c = canvas.getContext('2d');
  const lvlPill = container.querySelector('#sg-lvl-pill');
  const progPill = container.querySelector('#sg-prog-pill');
  const overlay = container.querySelector('#sg-overlay');
  const titleEl = container.querySelector('#sg-title');
  const descEl = container.querySelector('#sg-desc');
  const playBtn = container.querySelector('#sg-play-btn');

  let W = 360;
  let H = 640;
  const resize = () => {
    const r = wrap.getBoundingClientRect();
    W = Math.max(280, Math.floor(r.width));
    H = Math.max(420, Math.floor(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  let phase = 'ready'; // ready | playing | dead | won
  let frame = 0;
  let rafId = null;
  let camX = 0;
  let holding = false;
  let grapple = null; // { ax, ay, len }

  const p = { x: 70, y: 200, vx: 3.4, vy: 0, r: 12 };

  const initLevel = () => {
    const lv = STICK_LEVELS[lvlIdx];
    lvlPill.textContent = lv.name;
    p.x = 70;
    p.y = H * 0.42;
    p.vx = 3.8;
    p.vy = -1.5;
    camX = 0;
    holding = false;
    grapple = null;
    progPill.textContent = '0%';
  };
  initLevel();

  const attachGrapple = () => {
    if (phase !== 'playing') return;
    const lv = STICK_LEVELS[lvlIdx];
    // Pick best anchor slightly ahead of stickman
    let bestAx = lv.anchors[0];
    let bestScore = Infinity;
    for (const ax of lv.anchors) {
      const dx = ax - p.x;
      if (dx > -40 && dx < 320) {
        const sc = Math.abs(dx - 95);
        if (sc < bestScore) {
          bestScore = sc;
          bestAx = ax;
        }
      }
    }
    const ay = 52;
    const len = Math.max(70, Math.min(H * 0.55, Math.hypot(bestAx - p.x, ay - p.y)));
    grapple = { ax: bestAx, ay, len };
    sound.playFlap();
  };

  const failLevel = (reason) => {
    phase = 'dead';
    holding = false;
    grapple = null;
    sound.playSlice();
    titleEl.textContent = 'Aïe ! Piégé !';
    descEl.textContent = reason || 'Réessaie de te balancer au bon moment !';
    playBtn.textContent = 'Réessayer';
    overlay.classList.remove('hidden');
  };

  const winLevel = () => {
    phase = 'won';
    holding = false;
    grapple = null;
    sound.playScore();
    if (lvlIdx < STICK_LEVELS.length - 1) {
      lvlIdx += 1;
      ctx.state.stickLevel = lvlIdx;
      titleEl.textContent = 'Niveau terminé ! 🏁';
      descEl.textContent = `Prêt pour : ${STICK_LEVELS[lvlIdx].name} ?`;
      playBtn.textContent = 'Niveau suivant';
    } else {
      lvlIdx = 0;
      ctx.state.stickLevel = 0;
      titleEl.textContent = 'MAÎTRE DU GRAPPIN ! 🏆';
      descEl.textContent = 'Tu as franchi tous les niveaux de Stick-Grappin !';
      playBtn.textContent = 'Rejouer du début';
    }
    overlay.classList.remove('hidden');
  };

  const startPlay = () => {
    initLevel();
    phase = 'playing';
    overlay.classList.add('hidden');
  };

  const drawStickman = (sx, sy) => {
    const tilt = Math.max(-0.6, Math.min(0.6, p.vx * 0.08));
    c.save();
    c.translate(sx, sy);
    c.rotate(tilt);

    // Pure black stickman with subtle light rim so he pops against dark twilight sky
    c.strokeStyle = 'rgba(255,255,255,0.45)';
    c.lineWidth = 6.5;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, -4); c.lineTo(0, 14);
    c.moveTo(0, 1); c.lineTo(grapple ? 10 : -9, grapple ? -10 : 5);
    c.moveTo(0, 1); c.lineTo(-10, 7);
    c.moveTo(0, 14); c.lineTo(8, 25);
    c.moveTo(0, 14); c.lineTo(-8, 24);
    c.stroke();

    c.strokeStyle = '#000000';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(0, -4); c.lineTo(0, 14);
    c.moveTo(0, 1); c.lineTo(grapple ? 10 : -9, grapple ? -10 : 5);
    c.moveTo(0, 1); c.lineTo(-10, 7);
    c.moveTo(0, 14); c.lineTo(8, 25);
    c.moveTo(0, 14); c.lineTo(-8, 24);
    c.stroke();

    // Pure black head
    c.fillStyle = '#000000';
    c.strokeStyle = 'rgba(255,255,255,0.6)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(0, -11, 7.5, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.restore();
  };

  const loop = () => {
    frame += 1;
    const lv = STICK_LEVELS[lvlIdx];

    if (phase === 'playing') {
      p.vy += 0.28; // Gravity
      if (holding && grapple) {
        const dx = p.x - grapple.ax;
        const dy = p.y - grapple.ay;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist > grapple.len) {
          const nx = dx / dist;
          const ny = dy / dist;
          p.x = grapple.ax + nx * grapple.len;
          p.y = grapple.ay + ny * grapple.len;
          const radialVel = p.vx * nx + p.vy * ny;
          if (radialVel > 0) {
            p.vx -= radialVel * nx;
            p.vy -= radialVel * ny;
          }
          // Gentle forward swing pump
          p.vx += 0.14;
        }
        // Slowly reel slightly up if too low
        if (grapple.len > 110) grapple.len -= 0.4;
      }

      p.vx = Math.max(1.8, Math.min(8.2, p.vx * 0.996));
      p.x += p.vx;
      p.y += p.vy;

      camX = Math.max(0, Math.min(lv.length - W + 160, p.x - W * 0.3));
      const pct = Math.max(0, Math.min(100, Math.round((p.x / lv.length) * 100)));
      progPill.textContent = `${pct}%`;

      // Bounds check (pitfall or ceiling spikes)
      if (p.y > H - 24) failLevel('Tu es tombé dans le vide !');
      if (p.y < 24) { p.y = 24; p.vy = Math.abs(p.vy) * 0.4; }

      // Finish platform check
      if (p.x >= lv.length) {
        winLevel();
      }

      // Saw & Monster collisions
      for (const s of lv.saws) {
        const sy = H * s.y + Math.sin(frame * s.spd) * s.amp;
        if (Math.hypot(p.x - s.x, p.y - sy) < s.r + p.r - 3) {
          failLevel('Découpé par une lame rotative !');
          break;
        }
      }
      if (phase === 'playing') {
        for (const m of lv.monsters) {
          const my = H * m.y + Math.sin(frame * m.spd + 1.5) * m.amp;
          if (Math.hypot(p.x - m.x, p.y - my) < m.r + p.r - 2) {
            failLevel('Croqué par un monstre piquant !');
            break;
          }
        }
      }
    }

    // Twilight city background
    const bg = c.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0f172a');
    bg.addColorStop(0.65, '#1e293b');
    bg.addColorStop(1, '#334155');
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);

    // Parallax building silhouettes
    c.fillStyle = '#0b1120';
    for (let i = 0; i < 16; i++) {
      const bx = i * 90 - ((camX * 0.35) % 90);
      const bh = 110 + ((i * 53) % 140);
      c.fillRect(bx, H - bh, 72, bh);
    }

    // Ceiling rail
    c.fillStyle = '#1e293b';
    c.fillRect(0, 0, W, 52);
    c.strokeStyle = '#38bdf8';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(0, 52); c.lineTo(W, 52);
    c.stroke();

    // Anchor nodes on ceiling
    for (const ax of lv.anchors) {
      const sx = ax - camX;
      if (sx < -30 || sx > W + 30) continue;
      c.fillStyle = '#38bdf8';
      c.beginPath();
      c.arc(sx, 52, 7, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = 'rgba(56,189,248,0.4)';
      c.lineWidth = 2;
      c.beginPath();
      c.arc(sx, 52, 13, 0, Math.PI * 2);
      c.stroke();
    }

    // Energy grappling cable (NOT a spider web!)
    if (holding && grapple) {
      c.save();
      c.strokeStyle = '#38bdf8';
      c.shadowColor = '#38bdf8';
      c.shadowBlur = 10;
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(p.x - camX, p.y - 4);
      c.lineTo(grapple.ax - camX, grapple.ay);
      c.stroke();
      c.restore();
    }

    // Spinning sawblades
    for (const s of lv.saws) {
      const sx = s.x - camX;
      const sy = H * s.y + Math.sin(frame * s.spd) * s.amp;
      if (sx < -40 || sx > W + 40) continue;
      c.save();
      c.translate(sx, sy);
      c.rotate(frame * 0.16);
      c.fillStyle = '#e2e8f0';
      c.strokeStyle = '#ef4444';
      c.lineWidth = 2;
      c.beginPath();
      const teeth = 10;
      for (let i = 0; i < teeth * 2; i++) {
        const a = (i / (teeth * 2)) * Math.PI * 2;
        const rad = i % 2 === 0 ? s.r : s.r * 0.65;
        if (i === 0) c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#ef4444';
      c.beginPath();
      c.arc(0, 0, 5, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    // Spiky patrolling monsters
    for (const m of lv.monsters) {
      const mx = m.x - camX;
      const my = H * m.y + Math.sin(frame * m.spd + 1.5) * m.amp;
      if (mx < -40 || mx > W + 40) continue;
      c.save();
      c.translate(mx, my);
      c.fillStyle = '#a855f7';
      c.strokeStyle = '#f43f5e';
      c.lineWidth = 2;
      c.beginPath();
      c.arc(0, 0, m.r, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      // Angry glowing eyes
      c.fillStyle = '#fef08a';
      c.beginPath();
      c.arc(-6, -3, 3.5, 0, Math.PI * 2);
      c.arc(6, -3, 3.5, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#111';
      c.beginPath();
      c.arc(-6, -3, 1.6, 0, Math.PI * 2);
      c.arc(6, -3, 1.6, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    // Finish line & checkered flag!
    const fx = lv.length - camX;
    if (fx > -40 && fx < W + 80) {
      c.fillStyle = 'rgba(16, 185, 129, 0.25)';
      c.fillRect(fx, 52, 46, H - 52);
      c.strokeStyle = '#10b981';
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(fx, 52); c.lineTo(fx, H);
      c.stroke();
      c.fillStyle = '#fff';
      c.font = 'bold 26px sans-serif';
      c.fillText('🏁', fx + 8, H * 0.45);
    }

    // Draw black stickman!
    drawStickman(p.x - camX, p.y);

    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  const onDown = (e) => {
    if (e.target.closest('button')) return;
    holding = true;
    attachGrapple();
  };
  const onUp = () => {
    holding = false;
    grapple = null;
  };
  const onKeyDown = (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (phase !== 'playing') startPlay();
      else if (!holding) { holding = true; attachGrapple(); }
    }
  };
  const onKeyUp = (e) => {
    if (e.code === 'Space') onUp();
  };

  wrap.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  playBtn.addEventListener('click', startPlay);

  ctx.setAppCleanup(() => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  });
}

/* ==================== GROIN-SAUT (Explicit Pig + Carrots Parody of Doodle Jump!) ==================== */
function renderGroinSautApp(container, ctx) {
  const best = ctx.state.groinBest ?? 420;

  container.innerHTML = `
    <div class="fp-wrap" id="gs-wrap" style="background:#fdf8e8;">
      <canvas class="fp-canvas" id="gs-canvas"></canvas>
      <div class="fp-hud" style="top:10px;flex-direction:row;justify-content:space-between;padding:0 14px;">
        <div class="fp-best-pill" style="background:rgba(190,24,93,0.88);font-size:13px;" id="gs-score">0 pts</div>
        <div class="fp-best-pill" style="background:rgba(234,88,12,0.9);font-size:13px;" id="gs-carrots">🥕 0</div>
        <div class="fp-best-pill" style="background:rgba(30,41,59,0.75);font-size:11.5px;" id="gs-best">Rec. ${best}</div>
      </div>
      <div class="fp-overlay" id="gs-overlay">
        <div class="fp-card" style="background:#fffbeb;color:#451a03;border-color:#ec4899;">
          <div style="font-size:38px;margin-bottom:4px;">🐷🥕</div>
          <h2 id="gs-title" style="color:#be185d;">GROIN-SAUT !</h2>
          <p id="gs-desc">Touche à gauche ou à droite pour diriger le cochon, ramasse les carottes et écrase les brocolis méchants !</p>
          <div class="fp-stats-box" style="background:#fce7f3;">
            <div><small>Score</small><strong id="gs-fscore">0</strong></div>
            <div><small>Record</small><strong id="gs-fbest">${best}</strong></div>
          </div>
          <button class="fp-play-btn" id="gs-play-btn" style="background:linear-gradient(180deg,#f472b6,#db2777);box-shadow:0 4px 0 #9d174d;">Sauter !</button>
        </div>
      </div>
    </div>
  `;

  const wrap = container.querySelector('#gs-wrap');
  const canvas = container.querySelector('#gs-canvas');
  const c = canvas.getContext('2d');
  const scoreEl = container.querySelector('#gs-score');
  const carrotsEl = container.querySelector('#gs-carrots');
  const bestEl = container.querySelector('#gs-best');
  const overlay = container.querySelector('#gs-overlay');
  const titleEl = container.querySelector('#gs-title');
  const descEl = container.querySelector('#gs-desc');
  const fScore = container.querySelector('#gs-fscore');
  const fBest = container.querySelector('#gs-fbest');
  const playBtn = container.querySelector('#gs-play-btn');

  let W = 360;
  let H = 640;
  const resize = () => {
    const r = wrap.getBoundingClientRect();
    W = Math.max(280, Math.floor(r.width));
    H = Math.max(420, Math.floor(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  let phase = 'ready';
  let rafId = null;
  let score = 0;
  let carrotsCollected = 0;
  let maxClimb = 0;
  let moveDir = 0; // -1 | 0 | 1
  let pointerTargetX = null;

  const pig = { x: 180, y: 450, vx: 0, vy: 0, w: 38, h: 34, facing: 1 };
  let plats = [];
  let carrots = [];
  let monsters = [];

  const spawnRow = (y) => {
    const pw = 66;
    const x = 14 + Math.random() * (W - pw - 28);
    const rnd = Math.random();
    const type = rnd < 0.16 ? 'move' : rnd < 0.28 ? 'break' : 'normal';
    const hasSpring = type === 'normal' && Math.random() < 0.14;
    plats.push({ x, y, w: pw, h: 13, type, vx: type === 'move' ? (Math.random() < 0.5 ? 1.5 : -1.5) : 0, broken: false, hasSpring });

    if (Math.random() < 0.36) {
      carrots.push({ x: x + pw / 2, y: y - 22, taken: false });
    } else if (y < H - 280 && Math.random() < 0.13) {
      monsters.push({ x: x + pw / 2, y: y - 26, r: 17, vx: 1.1, dead: false });
    }
  };

  const resetRound = () => {
    score = 0;
    carrotsCollected = 0;
    maxClimb = 0;
    plats = [];
    carrots = [];
    monsters = [];
    pig.x = W / 2;
    pig.y = H - 120;
    pig.vx = 0;
    pig.vy = -10.5;
    plats.push({ x: W / 2 - 42, y: H - 64, w: 84, h: 14, type: 'normal', vx: 0, broken: false, hasSpring: false });
    for (let y = H - 125; y > -200; y -= 62) {
      spawnRow(y);
    }
    scoreEl.textContent = '0 pts';
    carrotsEl.textContent = '🥕 0';
  };
  resetRound();

  const gameOver = (msg) => {
    phase = 'over';
    sound.playPatateGameOver();
    if (score > (ctx.state.groinBest ?? 420)) ctx.state.groinBest = score;
    const curBest = ctx.state.groinBest ?? 420;
    bestEl.textContent = `Rec. ${curBest}`;
    fScore.textContent = String(score);
    fBest.textContent = String(curBest);
    titleEl.textContent = 'Groin-Over ! 🐷';
    descEl.textContent = msg || `Tu as récolté ${carrotsCollected} carottes !`;
    playBtn.textContent = 'Rejouer';
    overlay.classList.remove('hidden');
  };

  const startPlay = () => {
    resetRound();
    phase = 'playing';
    overlay.classList.add('hidden');
  };

  const drawPig = () => {
    c.save();
    c.translate(pig.x, pig.y);
    if (pig.facing < 0) c.scale(-1, 1);

    // Cute curly tail
    c.strokeStyle = '#db2777';
    c.lineWidth = 2.5;
    c.beginPath();
    c.arc(-18, 2, 5, 0, Math.PI * 1.5);
    c.stroke();

    // Ears
    c.fillStyle = '#f472b6';
    c.strokeStyle = '#be185d';
    c.lineWidth = 1.8;
    c.beginPath();
    c.ellipse(-10, -14, 5.5, 7, -0.4, 0, Math.PI * 2);
    c.ellipse(10, -14, 5.5, 7, 0.4, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Chubby pink pig body
    c.fillStyle = '#f9a8d4';
    c.beginPath();
    c.ellipse(0, 0, 18, 15, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Snout
    c.fillStyle = '#f472b6';
    c.beginPath();
    c.ellipse(7, 2, 7.5, 5.5, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.fillStyle = '#831843';
    c.beginPath();
    c.arc(5, 2, 1.5, 0, Math.PI * 2);
    c.arc(9.5, 2, 1.5, 0, Math.PI * 2);
    c.fill();

    // Eyes
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(1, -5, 2.5, 0, Math.PI * 2);
    c.arc(10, -5, 2.5, 0, Math.PI * 2);
    c.fill();
    c.restore();
  };

  const loop = () => {
    // Notebook graph paper background!
    c.fillStyle = '#fdf8e8';
    c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(180, 198, 224, 0.42)';
    c.lineWidth = 1;
    for (let x = 0; x < W; x += 22) {
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke();
    }
    for (let y = 0; y < H; y += 22) {
      c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
    }

    if (phase === 'playing') {
      if (pointerTargetX !== null) {
        const dx = pointerTargetX - pig.x;
        pig.vx = Math.max(-6.5, Math.min(6.5, dx * 0.16));
      } else {
        pig.vx = moveDir * 5.2;
      }
      if (pig.vx > 0.3) pig.facing = 1;
      if (pig.vx < -0.3) pig.facing = -1;

      pig.vy += 0.34;
      pig.x += pig.vx;
      pig.y += pig.vy;

      // Wrap screen horizontally (classic parody mechanic!)
      if (pig.x < -16) pig.x = W + 16;
      if (pig.x > W + 16) pig.x = -16;

      // Moving platforms
      for (const pl of plats) {
        if (pl.type === 'move') {
          pl.x += pl.vx;
          if (pl.x < 8 || pl.x + pl.w > W - 8) pl.vx *= -1;
        }
      }

      // Platform landing check (falling down only)
      if (pig.vy > 0) {
        for (const pl of plats) {
          if (pl.broken) continue;
          if (
            pig.x + 14 > pl.x &&
            pig.x - 14 < pl.x + pl.w &&
            pig.y + 15 >= pl.y &&
            pig.y + 15 <= pl.y + pl.h + pig.vy + 3
          ) {
            if (pl.type === 'break') {
              pl.broken = true;
              sound.playTap(0.6);
            } else {
              pig.vy = pl.hasSpring ? -15.5 : -10.2;
              sound.playFlap();
            }
          }
        }
      }

      // Carrots pickup!
      for (const cr of carrots) {
        if (!cr.taken && Math.hypot(pig.x - cr.x, pig.y - cr.y) < 26) {
          cr.taken = true;
          carrotsCollected += 1;
          score += 15;
          carrotsEl.textContent = `🥕 ${carrotsCollected}`;
          scoreEl.textContent = `${score} pts`;
          sound.playScore();
        }
      }

      // Evil Broccoli Monsters! (Stomp from above or avoid!)
      for (const m of monsters) {
        if (m.dead) continue;
        m.x += m.vx;
        if (m.x < 24 || m.x > W - 24) m.vx *= -1;
        const dist = Math.hypot(pig.x - m.x, pig.y - m.y);
        if (dist < m.r + 14) {
          if (pig.vy > 0 && pig.y < m.y - 4) {
            m.dead = true;
            pig.vy = -12;
            score += 30;
            scoreEl.textContent = `${score} pts`;
            sound.playScore();
          } else {
            gameOver('Un brocoli méchant t’a mangé ! 🥦');
            break;
          }
        }
      }

      // Camera scroll upward when pig climbs above 40% height
      if (pig.y < H * 0.42) {
        const shift = H * 0.42 - pig.y;
        pig.y = H * 0.42;
        maxClimb += shift;
        score = Math.max(score, Math.floor(maxClimb * 0.2) + carrotsCollected * 15);
        scoreEl.textContent = `${score} pts`;

        plats.forEach((pl) => (pl.y += shift));
        carrots.forEach((cr) => (cr.y += shift));
        monsters.forEach((m) => (m.y += shift));

        plats = plats.filter((pl) => pl.y < H + 30);
        carrots = carrots.filter((cr) => cr.y < H + 30 && !cr.taken);
        monsters = monsters.filter((m) => m.y < H + 30 && !m.dead);

        let highestY = Math.min(...plats.map((pl) => pl.y));
        while (highestY > -60) {
          highestY -= 58 + Math.random() * 14;
          spawnRow(highestY);
        }
      }

      if (pig.y > H + 36) {
        gameOver(`Tu as récolté ${carrotsCollected} carottes ! 🥕`);
      }
    }

    // Draw platforms
    for (const pl of plats) {
      if (pl.broken) continue;
      c.fillStyle = pl.type === 'move' ? '#38bdf8' : pl.type === 'break' ? '#a16207' : '#22c55e';
      c.strokeStyle = pl.type === 'move' ? '#0369a1' : pl.type === 'break' ? '#713f12' : '#15803d';
      c.lineWidth = 2;
      c.beginPath();
      c.roundRect(pl.x, pl.y, pl.w, pl.h, 6);
      c.fill();
      c.stroke();
      if (pl.hasSpring) {
        c.fillStyle = '#ef4444';
        c.fillRect(pl.x + pl.w / 2 - 8, pl.y - 7, 16, 7);
      }
    }

    // Draw carrots
    for (const cr of carrots) {
      if (cr.taken) continue;
      c.save();
      c.translate(cr.x, cr.y);
      c.fillStyle = '#22c55e';
      c.beginPath();
      c.arc(-3, -10, 4, 0, Math.PI * 2);
      c.arc(3, -10, 4, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#f97316';
      c.strokeStyle = '#c2410c';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(-7, -7);
      c.lineTo(7, -7);
      c.lineTo(0, 12);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();
    }

    // Draw evil broccoli monsters!
    for (const m of monsters) {
      if (m.dead) continue;
      c.save();
      c.translate(m.x, m.y);
      c.fillStyle = '#15803d';
      c.beginPath();
      c.arc(-8, -5, 10, 0, Math.PI * 2);
      c.arc(8, -5, 10, 0, Math.PI * 2);
      c.arc(0, -10, 11, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#4ade80';
      c.fillRect(-7, 0, 14, 14);
      // Angry eyes
      c.fillStyle = '#fff';
      c.beginPath();
      c.arc(-5, -2, 3.5, 0, Math.PI * 2);
      c.arc(5, -2, 3.5, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#dc2626';
      c.beginPath();
      c.arc(-5, -2, 1.8, 0, Math.PI * 2);
      c.arc(5, -2, 1.8, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    drawPig();
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  const setPointer = (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerTargetX = e.clientX - rect.left;
  };
  const onDown = (e) => { if (!e.target.closest('button')) setPointer(e); };
  const onMove = (e) => { if (e.buttons || e.pointerType === 'touch') setPointer(e); };
  const onUp = () => { pointerTargetX = null; };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') moveDir = -1;
    if (e.key === 'ArrowRight' || e.key === 'd') moveDir = 1;
    if (e.code === 'Space' && phase !== 'playing') startPlay();
  };
  const onKeyUp = (e) => {
    if ((e.key === 'ArrowLeft' || e.key === 'a') && moveDir === -1) moveDir = 0;
    if ((e.key === 'ArrowRight' || e.key === 'd') && moveDir === 1) moveDir = 0;
  };

  wrap.addEventListener('pointerdown', onDown);
  wrap.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  playBtn.addEventListener('click', startPlay);

  ctx.setAppCleanup(() => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  });
}


/* ===== apps.js ===== */
// All deeply-crafted iPhone app views & interactions







function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderApp(appId, container, ctx) {
  sound.stopMemoAudio();
  if (appId !== 'messages' && ctx.setMajorChoiceFx) ctx.setMajorChoiceFx(false);
  switch (appId) {
    case 'messages':
      return renderMessagesApp(container, ctx);
    case 'phone':
      return renderPhoneApp(container, ctx);
    case 'photos':
      return renderPhotosApp(container, ctx);
    case 'notes':
      return renderNotesApp(container, ctx);
    case 'files':
      return renderFilesApp(container, ctx);
    case 'voicememos':
      return renderVoiceMemosApp(container, ctx);
    case 'safari':
      return renderSafariApp(container, ctx);
    case 'maps':
      return renderMapsApp(container, ctx);
    case 'calendar':
      return renderCalendarApp(container, ctx);
    case 'music':
      return renderMusicApp(container, ctx);
    case 'clock':
      return renderClockApp(container, ctx);
    case 'calculator':
      return renderCalculatorApp(container, ctx);
    case 'weather':
      return renderWeatherApp(container, ctx);
    case 'camera':
      return renderCameraApp(container, ctx);
    case 'flappypatate':
      return renderFlappyPatateApp(container, ctx);
    case 'patatebocal':
      return renderPatateBocalApp(container, ctx);
    case 'stickgrappin':
      return renderStickGrappinApp(container, ctx);
    case 'groinsaut':
      return renderGroinSautApp(container, ctx);
    case 'bank':
      return renderBankApp(container, ctx);
    case 'kefa':
      return renderKefaApp(container, ctx);
    case 'amazoof':
      return renderAmazoofApp(container, ctx);
    case 'appstore':
      return renderAppStoreApp(container, ctx);
    case 'settings':
      return renderSettingsApp(container, ctx);
    default:
      container.innerHTML = `<div class="ios-nav"><span class="ios-nav-title">Application</span></div>`;
  }
}

function parseTimeToMinutes(timeStr) {
  if (!timeStr) return null;
  const m = String(timeStr).match(/(\d{1,2})\s*[:hH]\s*(\d{2})/);
  if (!m) return null;
  const h = parseInt(m[1], 10);
  const min = parseInt(m[2], 10);
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
}

// Show a spaced timestamp header ONLY when >= 30 minutes have elapsed (or new day / first message after date)
function shouldShowTimestamp(prev, cur) {
  if (!cur || !cur.time) return false;
  if (!prev) return true;
  if (prev.from === 'date') return true;
  const prevHasDay = /hier|mer\.|lun\.|mar\.|jeu\.|ven\.|sam\.|dim\./i.test(prev.time || '');
  const curHasDay = /hier|mer\.|lun\.|mar\.|jeu\.|ven\.|sam\.|dim\./i.test(cur.time || '');
  if (prevHasDay !== curHasDay) return true;
  const pm = parseTimeToMinutes(prev.time);
  const cm = parseTimeToMinutes(cur.time);
  if (pm === null || cm === null) return false;
  let diff = cm - pm;
  if (diff < 0) diff += 24 * 60; // crossed midnight (e.g. 23:50 -> 03:46)
  return diff >= 30;
}

// Detect if a message consists of a SINGLE emoji (renders giant without bubble box!)
function isSingleEmoji(text) {
  const s = String(text || '').trim();
  if (!s || s.length > 14) return false;
  // Strip variation selectors & ZWJ to check single pictographic cluster
  try {
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
      const segs = Array.from(new Intl.Segmenter('fr', { granularity: 'grapheme' }).segment(s));
      if (segs.length !== 1) return false;
    }
    return /^\p{Extended_Pictographic}(?:\uFE0F|\uFE0E|\p{Emoji_Modifier}|\u200D\p{Extended_Pictographic})*$/u.test(s);
  } catch (_) {
    return false;
  }
}

/* ==================== 1. MESSAGES (Incremental Fluid Animations + Reactions + Relations) ==================== */
function getRelMoodForConv(ctx, convId) {
  const rel = (ctx.state.relationships && ctx.state.relationships[convId]) || { pos: 0, neg: 0, score: 0 };
  if (rel.score >= 1) return 'positif';
  if (rel.score <= -1) return 'negatif';
  return 'neutre';
}

function getAvailableChoices(conv, ctx) {
  if (!conv || !conv.choiceStage || conv.ended) return [];
  const rawChoices = DIALOGUE_CHOICES[conv.choiceStage];
  if (!Array.isArray(rawChoices)) return [];
  const flags = ctx.state.storyFlags || new Set();
  const mood = getRelMoodForConv(ctx, conv.id);
  return rawChoices.filter((ch) => {
    if (ch.requiresFlag && !flags.has(ch.requiresFlag)) return false;
    if (ch.forbidsFlag && flags.has(ch.forbidsFlag)) return false;
    if (ch.requiresRelation && ch.requiresRelation !== mood) return false;
    return true;
  });
}

function reactionEmojiHtml(reaction, anim = false) {
  if (!reaction) return '';
  const emoji = reaction === 'coeur' ? '❤️' : reaction === 'enerve' ? '😠' : '';
  if (!emoji) return '';
  return `<span class="bubble-reaction ${reaction} ${anim ? 'anim-pop' : ''}" title="${reaction === 'coeur' ? 'Réaction positive' : 'Réaction négative'}">${emoji}</span>`;
}

function renderMessageItemHtml(m, prev, next, isLast, conv, animClass = '') {
  if (m.from === 'date') {
    return `<div class="chat-date-divider ${animClass}">${esc(m.text)}</div>`;
  }
  if (m.from === 'missed_call') {
    const gapTime = shouldShowTimestamp(prev, m);
    return `
      ${gapTime && m.time ? `<div class="chat-timestamp chat-time-gap ${animClass}">${esc(m.time)}</div>` : ''}
      <div class="chat-missed-call ${animClass}">
        <span class="cmc-ico">${svgIcon('phone', 15)}</span>
        <span class="cmc-info">
          <span class="cmc-title">${esc(m.text || 'Appel vocal manqué')}</span>
          ${m.time ? `<span class="cmc-time">${esc(m.time)}</span>` : ''}
        </span>
      </div>
    `;
  }
  const showGapHeader = shouldShowTimestamp(prev, m);
  const sameNext = next && next.from === m.from && !shouldShowTimestamp(m, next);
  const singleEmoji = isSingleEmoji(m.text);
  const receiptHtml =
    isLast && m.from === 'me' && m.receipt
      ? `<div class="chat-receipt" data-chat-receipt="true">${esc(m.receipt)}</div>`
      : '';
  const reactHtml = m.reaction ? reactionEmojiHtml(m.reaction, false) : '';
  const inlineTimeHtml = m.time ? `<span class="bub-inline-time">${esc(m.time)}</span>` : '';
  return `
    ${showGapHeader && m.time ? `<div class="chat-timestamp chat-time-gap ${animClass}">${esc(m.time)}</div>` : ''}
    <div class="bubble ${m.from} ${conv.isSms ? 'sms' : ''} ${sameNext ? 'same-sender-next' : ''} ${m.reaction ? 'has-reaction' : ''} ${singleEmoji ? 'single-emoji' : ''} ${animClass}" data-msg-id="${esc(m.id || '')}"><span class="bub-txt">${esc(m.text)}</span>${inlineTimeHtml}${reactHtml}</div>
    ${receiptHtml}
  `;
}

function attachReactionDom(container, msgId, reaction) {
  if (!msgId || !reaction) return false;
  const bubble = container.querySelector(`[data-msg-id="${msgId}"]`);
  if (!bubble) return false;
  bubble.querySelectorAll('.bubble-reaction').forEach((r) => r.remove());
  bubble.classList.add('has-reaction');
  const temp = document.createElement('div');
  temp.innerHTML = reactionEmojiHtml(reaction, true);
  if (temp.firstChild) bubble.appendChild(temp.firstChild);
  const scrollBox = container.querySelector('#chat-messages');
  if (scrollBox) scrollBox.scrollTo({ top: scrollBox.scrollHeight, behavior: 'smooth' });
  return true;
}

function buildInChatDraftChoicesHtml(conv, ctx, animIn = false) {
  const isTyping = ctx.state.typingConvId === conv.id;
  const isWaitingReply = ctx.state.waitingConvId === conv.id;
  if (isTyping || isWaitingReply) return '';
  const choices = getAvailableChoices(conv, ctx);
  if (!choices.length) return '';
  const hasMajorChoice = choices.some((ch) => ch.major);
  return `
    <div class="chat-draft-choices ${animIn ? 'anim-in' : ''}" id="chat-draft-choices">
      <div class="${hasMajorChoice ? 'choice-major-header draft-hdr' : 'draft-choices-hint'}">
        ${hasMajorChoice ? 'Choix important • Conséquences' : 'Appuyez sur la bulle à envoyer'}
      </div>
      ${choices
        .map((ch) => {
          const singleEmoji = isSingleEmoji(ch.text);
          return `
            <button type="button" class="draft-bubble ${conv.isSms ? 'sms' : ''} ${ch.major ? 'choice-major' : ''} ${singleEmoji ? 'single-emoji' : ''}" data-choice-id="${ch.id}">
              <span class="draft-bub-txt">${esc(ch.text)}</span>
              <span class="draft-send-ico" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
              </span>
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}

function buildChatBottomBarHtml(conv, ctx) {
  const isTyping = ctx.state.typingConvId === conv.id;
  const isWaitingReply = ctx.state.waitingConvId === conv.id;
  const choices = getAvailableChoices(conv, ctx);
  const hasMajorChoice = Boolean(choices.length && choices.some((ch) => ch.major));

  if (isTyping) {
    if (ctx.setMajorChoiceFx) ctx.setMajorChoiceFx(false);
    return `<div class="chat-readonly-bar">${esc(conv.name)} est en train d’écrire…</div>`;
  }
  if (isWaitingReply) {
    if (ctx.setMajorChoiceFx) ctx.setMajorChoiceFx(false);
    return `<div class="chat-readonly-bar">Message envoyé…</div>`;
  }
  if (choices.length > 0) {
    if (ctx.setMajorChoiceFx) ctx.setMajorChoiceFx(hasMajorChoice);
    return `<div class="chat-readonly-bar ${hasMajorChoice ? 'major-hint-bar' : ''}">${hasMajorChoice ? 'Votre réponse aura des conséquences…' : 'Sélectionnez une bulle ci-dessus pour l’envoyer'}</div>`;
  }
  if (ctx.setMajorChoiceFx) ctx.setMajorChoiceFx(false);
  if (conv.ended) {
    return `<div class="chat-readonly-bar">Conversation terminée.</div>`;
  }
  if (conv.waitingHint) {
    return `<div class="chat-readonly-bar">${esc(conv.waitingHint)}</div>`;
  }
  return `<div class="chat-readonly-bar">Aucune nouvelle réponse disponible pour le moment.</div>`;
}

function wireDraftChoiceButtons(container, conv, ctx) {
  container.querySelectorAll('#chat-draft-choices [data-choice-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      const choiceId = btn.dataset.choiceId;
      const wrap = container.querySelector('#chat-draft-choices');
      if (wrap) {
        wrap.querySelectorAll('[data-choice-id]').forEach((other) => {
          other.disabled = true;
          if (other !== btn) other.classList.add('draft-dismiss');
          else other.classList.add('draft-picked');
        });
      }
      setTimeout(() => {
        if (wrap) wrap.remove();
        ctx.selectDialogueChoice(conv.id, choiceId);
      }, 170);
    });
  });
}

function appendChatMessageDom(container, conv, msg, isAnim = true) {
  const scrollBox = container.querySelector('#chat-messages');
  if (!scrollBox) return false;
  scrollBox.querySelectorAll('[data-chat-receipt]').forEach((r) => r.remove());
  const typingEl = scrollBox.querySelector('#chat-typing-bubble');
  if (typingEl) typingEl.remove();
  const draftEl = scrollBox.querySelector('#chat-draft-choices');
  if (draftEl) draftEl.remove();

  const idx = conv.messages.length - 1;
  const prev = idx > 0 ? conv.messages[idx - 1] : null;
  const animClass = !isAnim
    ? ''
    : msg.from === 'me'
      ? 'anim-send'
      : msg.from === 'date'
        ? 'anim-fade'
        : 'anim-recv';
  const html = renderMessageItemHtml(msg, prev, null, true, conv, animClass);
  const temp = document.createElement('div');
  temp.innerHTML = html;
  while (temp.firstChild) scrollBox.appendChild(temp.firstChild);
  scrollBox.scrollTo({ top: scrollBox.scrollHeight, behavior: 'smooth' });
  return true;
}

function updateChatReceiptDom(container, receiptText) {
  const el = container.querySelector('[data-chat-receipt]');
  if (el) {
    el.textContent = receiptText;
    el.classList.add('anim-fade');
    return true;
  }
  return false;
}

function setChatTypingDom(container, conv, isTyping) {
  const scrollBox = container.querySelector('#chat-messages');
  if (!scrollBox) return false;
  const existing = scrollBox.querySelector('#chat-typing-bubble');
  if (isTyping) {
    if (!existing) {
      const bubble = document.createElement('div');
      bubble.id = 'chat-typing-bubble';
      bubble.className = 'typing-bubble anim-recv';
      bubble.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
      scrollBox.appendChild(bubble);
    }
    scrollBox.scrollTo({ top: scrollBox.scrollHeight, behavior: 'smooth' });
  } else if (existing) {
    existing.remove();
  }
  return true;
}

function renderChatBottomBarDom(container, conv, ctx, animIn = true) {
  const scrollBox = container.querySelector('#chat-messages');
  if (scrollBox) {
    const oldDrafts = scrollBox.querySelector('#chat-draft-choices');
    if (oldDrafts) oldDrafts.remove();
    const draftHtml = buildInChatDraftChoicesHtml(conv, ctx, animIn);
    if (draftHtml) {
      const temp = document.createElement('div');
      temp.innerHTML = draftHtml;
      while (temp.firstChild) scrollBox.appendChild(temp.firstChild);
      wireDraftChoiceButtons(container, conv, ctx);
    }
    scrollBox.scrollTo({ top: scrollBox.scrollHeight, behavior: 'smooth' });
  }
  const slot = container.querySelector('#chat-bottom-slot');
  if (!slot) return false;
  slot.innerHTML = buildChatBottomBarHtml(conv, ctx);
  return true;
}

function renderMessagesApp(container, ctx) {
  const activeId = ctx.state.activeConversationId;
  if (!activeId) {
    if (ctx.setMajorChoiceFx) ctx.setMajorChoiceFx(false);
    const visibleConvs = ctx.state.conversations.filter((c) => !c.hidden);
    const items = visibleConvs.length
      ? visibleConvs
          .map((conv) => {
            const last = conv.messages[conv.messages.length - 1];
            const avail = getAvailableChoices(conv, ctx);
            const showChoiceBadge = Boolean(conv.hasNewChoice && avail.length > 0);
            return `
              <button class="msg-list-item" data-conv="${conv.id}">
                <span class="msg-unread-dot ${conv.unread > 0 || showChoiceBadge ? '' : 'read'}"></span>
                <div class="msg-avatar" style="background:${conv.avatarColor}">${esc(conv.avatarText)}</div>
                <div class="msg-meta">
                  <div class="msg-row-top">
                    <span class="msg-name">${esc(conv.name)}</span>
                    <span class="msg-time">${esc(conv.timeLabel)} ›</span>
                  </div>
                  <div class="msg-snip">${esc(last ? last.text : '')}</div>
                  ${showChoiceBadge ? `<span class="msg-choice-pill">Réponse disponible</span>` : ''}
                </div>
              </button>
            `;
          })
          .join('')
      : `<div style="padding:52px 24px;text-align:center;opacity:0.6;font-size:13.5px;">Aucune conversation pour le moment.<br/><span style="font-size:12px;opacity:0.75;">Créez vos discussions dans l’éditeur de scénario.</span></div>`;

    container.innerHTML = `
      <div class="ios-nav">
        <span style="width:52px"></span>
        <span class="ios-nav-title">Messages</span>
        <span style="width:52px"></span>
      </div>
      <h1 class="ios-large-title">Messages</h1>
      <div class="app-scroll">${items}</div>
    `;

    container.querySelectorAll('[data-conv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playTap();
        const id = btn.dataset.conv;
        const conv = ctx.state.conversations.find((c) => c.id === id);
        if (conv) {
          conv.unread = 0;
          conv.hasNewChoice = false;
        }
        ctx.state.activeConversationId = id;
        ctx.updateBadges();
        renderMessagesApp(container, ctx);
      });
    });
    return;
  }

  const conv = ctx.state.conversations.find((c) => c.id === activeId);
  if (!conv) {
    ctx.state.activeConversationId = null;
    renderMessagesApp(container, ctx);
    return;
  }

  const isTyping = ctx.state.typingConvId === conv.id;
  const bubblesHtml = conv.messages
    .map((m, idx) => {
      const prev = idx > 0 ? conv.messages[idx - 1] : null;
      const next = idx < conv.messages.length - 1 ? conv.messages[idx + 1] : null;
      const isLast = idx === conv.messages.length - 1;
      return renderMessageItemHtml(m, prev, next, isLast, conv, '');
    })
    .join('');

  const draftChoicesHtml = buildInChatDraftChoicesHtml(conv, ctx, false);
  const bottomBarHtml = buildChatBottomBarHtml(conv, ctx);

  container.innerHTML = `
    <div class="ios-nav">
      <button class="ios-back-btn" id="msg-back">‹ Messages</button>
      <div style="text-align:center;">
        <div class="chat-contact-name" data-text="${esc(conv.name)}" style="font-size:14.5px;font-weight:700;">${esc(conv.name)}</div>
        <div style="font-size:10.5px;color:var(--ios-text-sec);">${conv.isSms ? 'SMS' : 'pMessage'}</div>
      </div>
      <button type="button" class="ios-back-btn" id="msg-call-quick" title="Appeler">${svgIcon('phone', 18)}</button>
    </div>
    <div class="chat-messages" id="chat-messages">
      ${bubblesHtml}
      ${
        isTyping
          ? `<div class="typing-bubble" id="chat-typing-bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`
          : ''
      }
      ${draftChoicesHtml}
    </div>
    <div id="chat-bottom-slot">${bottomBarHtml}</div>
  `;

  const scrollBox = container.querySelector('#chat-messages');
  if (scrollBox) scrollBox.scrollTop = scrollBox.scrollHeight;

  container.querySelector('#msg-back')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.activeConversationId = null;
    renderMessagesApp(container, ctx);
  });

  container.querySelector('#msg-call-quick')?.addEventListener('click', () => {
    const contact = CONTACTS.find((c) => c.id === conv.id);
    if (contact) ctx.startCall(contact);
  });

  wireDraftChoiceButtons(container, conv, ctx);
}

/* ==================== 2. PHONE (Favorites, Recents, Contacts, Dialpad, Voicemail) ==================== */
function renderPhoneApp(container, ctx) {
  const tab = ctx.state.phoneTab || 'recents';
  let bodyHtml = '';

  if (tab === 'favorites') {
    bodyHtml = `
      <h1 class="ios-large-title">Favoris</h1>
      <div class="app-scroll">
        ${CONTACTS.filter((c) => c.favorite)
          .map(
            (c) => `
          <button class="phone-row" data-call-contact="${c.id}">
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="msg-avatar" style="width:38px;height:38px;font-size:15px;background:${c.avatarColor}">${esc(c.avatarText)}</div>
              <div>
                <div class="pr-name">${esc(c.name)}</div>
                <div class="pr-sub">${esc(c.relation)}</div>
              </div>
            </div>
            <span style="color:#30d158;display:inline-flex;">${svgIcon('phone', 18)}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (tab === 'recents') {
    bodyHtml = `
      <h1 class="ios-large-title">Récents</h1>
      <div class="app-scroll">
        ${
          ctx.state.callRecents.length
            ? ctx.state.callRecents
                .map(
                  (r) => `
                <button class="phone-row ${r.type === 'missed' ? 'missed' : ''}" data-call-contact="${r.contactId}">
                  <div>
                    <div class="pr-name">${esc(r.name)}${r.count > 1 ? ` (${r.count})` : ''}</div>
                    <div class="pr-sub">${r.type === 'outgoing' ? '↗ ' : r.type === 'missed' ? '↙ Manqué • ' : '↙ '}${esc(r.sub)}</div>
                  </div>
                  <span class="pr-time">${esc(r.time)}</span>
                </button>
              `
                )
                .join('')
            : `<div style="padding:46px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucun appel récent.</div>`
        }
      </div>
    `;
  } else if (tab === 'contacts') {
    bodyHtml = `
      <h1 class="ios-large-title">Contacts</h1>
      <div class="app-scroll">
        <div class="settings-group" style="margin-top:4px;">
          <div class="settings-row">
            <div>
              <strong>Ma fiche</strong>
              <div style="font-size:12px;color:var(--ios-text-sec);">${esc(OWNER_PROFILE.firstName)} ${esc(OWNER_PROFILE.lastName)} • ${esc(OWNER_PROFILE.phone)}</div>
            </div>
          </div>
        </div>
        ${CONTACTS.filter((c) => c.id !== 'k')
          .map(
            (c) => `
          <div class="settings-group">
            <div class="settings-row">
              <div style="display:flex;align-items:center;gap:11px;">
                <div class="msg-avatar" style="width:40px;height:40px;font-size:16px;background:${c.avatarColor}">${esc(c.avatarText)}</div>
                <div>
                  <div class="pr-name">${esc(c.name)}</div>
                  <div class="pr-sub">${esc(c.phone)}</div>
                </div>
              </div>
              <button class="ios-back-btn" data-call-contact="${c.id}" style="font-size:14px;">Appeler</button>
            </div>
            <div class="settings-row" style="font-size:12.5px;color:var(--ios-text-sec);">
              <span>${esc(c.relation)} — ${esc(c.note)}</span>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  } else if (tab === 'keypad') {
    const keys = [
      ['1', ''], ['2', 'ABC'], ['3', 'DEF'],
      ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
      ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'],
      ['*', ''], ['0', '+'], ['#', ''],
    ];
    bodyHtml = `
      <div class="dialpad-wrap">
        <div class="dial-display" id="dial-display">${esc(ctx.state.dialNumber || '')}</div>
        <div class="dial-grid">
          ${keys
            .map(
              ([d, l]) =>
                `<button class="dial-key" data-dial="${d}"><span>${d}</span><small>${l || '&nbsp;'}</small></button>`
            )
            .join('')}
        </div>
        <div style="display:flex;align-items:center;gap:24px;">
          <div style="width:44px"></div>
          <button type="button" class="dial-call-btn" id="dial-call-btn" aria-label="Appeler">${svgIcon('phone', 26)}</button>
          <button type="button" class="ios-back-btn" id="dial-del-btn" style="width:44px;justify-content:center;color:inherit;" aria-label="Effacer">${svgIcon('backspace', 22)}</button>
        </div>
      </div>
    `;
  } else if (tab === 'voicemail') {
    const allVms = VOICEMAILS;
    bodyHtml = `
      <h1 class="ios-large-title">Messagerie</h1>
      <div class="app-scroll">
        ${
          allVms.length
            ? allVms
                .map(
                  (vm) => `
                <div class="memo-item">
                  <div class="memo-head">
                    <div>
                      <div class="memo-title">${esc(vm.from)}</div>
                      <div class="memo-sub">${esc(vm.time)}${vm.duration ? ` • ${esc(vm.duration)}` : ''}</div>
                    </div>
                    <button type="button" class="memo-play-btn" data-play-vm="${vm.id}" ${vm.audioSrc ? `data-vm-src="${esc(vm.audioSrc)}"` : ''} aria-label="Lire">${svgIcon('play', 16)}</button>
                  </div>
                  <div class="memo-transcript ${ctx.state.openedVoicemails.has(vm.id) ? '' : 'hidden'}" id="vm-tr-${vm.id}">
                    ${esc(vm.transcript)}
                  </div>
                </div>
              `
                )
                .join('')
            : `<div style="padding:46px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucun message vocal.</div>`
        }
      </div>
    `;
  }

  container.innerHTML = `
    ${bodyHtml}
    <nav class="ios-tabbar">
      <button type="button" class="ios-tab ${tab === 'favorites' ? 'active' : ''}" data-ptab="favorites"><span class="tab-ico">${svgIcon('star', 19)}</span>Favoris</button>
      <button type="button" class="ios-tab ${tab === 'recents' ? 'active' : ''}" data-ptab="recents"><span class="tab-ico">${svgIcon('clock', 19)}</span>Récents</button>
      <button type="button" class="ios-tab ${tab === 'contacts' ? 'active' : ''}" data-ptab="contacts"><span class="tab-ico">${svgIcon('user', 19)}</span>Contacts</button>
      <button type="button" class="ios-tab ${tab === 'keypad' ? 'active' : ''}" data-ptab="keypad"><span class="tab-ico">${svgIcon('keypad', 19)}</span>Clavier</button>
      <button type="button" class="ios-tab ${tab === 'voicemail' ? 'active' : ''}" data-ptab="voicemail"><span class="tab-ico">${svgIcon('voicemail', 19)}</span>Messagerie</button>
    </nav>
  `;

  container.querySelectorAll('[data-ptab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      ctx.state.phoneTab = btn.dataset.ptab;
      renderPhoneApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-call-contact]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const contact = CONTACTS.find((c) => c.id === btn.dataset.callContact);
      if (contact) ctx.startCall(contact);
    });
  });

  container.querySelectorAll('[data-dial]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = btn.dataset.dial;
      sound.playDtmf(d);
      if ((ctx.state.dialNumber || '').length < 14) {
        ctx.state.dialNumber = (ctx.state.dialNumber || '') + d;
        const disp = container.querySelector('#dial-display');
        if (disp) disp.textContent = ctx.state.dialNumber;
      }
    });
  });

  container.querySelector('#dial-del-btn')?.addEventListener('click', () => {
    sound.playTap(0.8);
    ctx.state.dialNumber = (ctx.state.dialNumber || '').slice(0, -1);
    const disp = container.querySelector('#dial-display');
    if (disp) disp.textContent = ctx.state.dialNumber;
  });

  container.querySelector('#dial-call-btn')?.addEventListener('click', () => {
    const raw = (ctx.state.dialNumber || '').replace(/\s+/g, '');
    if (!raw) return;
    const match = CONTACTS.find((c) => c.phone.replace(/\s+/g, '') === raw);
    if (match) {
      ctx.startCall(match);
    } else if (raw === '17' || raw === '112' || raw === '15') {
      ctx.startCall({
        id: 'police',
        name: `Urgences (${raw})`,
        phone: raw,
        avatarText: '🚨',
        avatarColor: 'linear-gradient(135deg, #ff3b30, #c81d25)',
        answerBehavior: 'voicemail',
        voicemailTranscript:
          "« Réseau saturé dans la zone du concert Le Hangar — veuillez patienter ou transmettre les preuves dès que possible… »",
      });
    } else {
      ctx.startCall({
        id: 'custom',
        name: raw,
        phone: raw,
        avatarText: '#',
        avatarColor: 'linear-gradient(135deg, #636366, #2c2c2e)',
        answerBehavior: 'no-answer',
        voicemailTranscript: "« Ce numéro n’est pas attribué ou ne répond pas. »",
      });
    }
  });

  container.querySelectorAll('[data-play-vm]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.playVm;
      const customSrc = btn.dataset.vmSrc;
      ctx.state.openedVoicemails.add(id);
      const box = container.querySelector(`#vm-tr-${id}`);
      if (box) box.classList.remove('hidden');
      if (customSrc) {
        sound.playCustomAudio(customSrc);
        return;
      }
      const vm = VOICEMAILS.find((v) => v.id === id);
      if (!vm) return;
      sound.playVoicemailBeep();
      if (vm.clueId) ctx.discoverClue(vm.clueId);
    });
  });
}

/* ==================== 3. PHOTOS (Locked with passcode 1234 + Gallery) ==================== */
function renderPhotosApp(container, ctx) {
  if (!ctx.state.photosUnlocked) {
    let entered = '';
    container.innerHTML = `
      <div class="photos-lock-screen">
        <div class="pl-icon">${svgIcon('lock', 26)}</div>
        <h3>Photos est verrouillée</h3>
        <p id="pl-subtitle">Saisissez le code à 4 chiffres pour ouvrir l’album</p>
        <div class="pc-dots" id="pl-dots">
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
        </div>
        <div class="pc-keypad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
            .map((n) => `<button type="button" class="pc-key" data-pdigit="${n}"><strong>${n}</strong></button>`)
            .join('')}
          <div class="pc-key-empty"></div>
          <button type="button" class="pc-key" data-pdigit="0"><strong>0</strong></button>
          <button type="button" class="pc-key" id="pl-del" style="background:transparent;" aria-label="Effacer">${svgIcon('backspace', 22)}</button>
        </div>
      </div>
    `;

    const dots = container.querySelectorAll('#pl-dots .pc-dot');
    const dotsWrap = container.querySelector('#pl-dots');
    const sub = container.querySelector('#pl-subtitle');

    const refreshDots = () => {
      dots.forEach((d, idx) => d.classList.toggle('filled', idx < entered.length));
    };

    const handleDigit = (d) => {
      if (entered.length >= 4) return;
      sound.playTap(1.1);
      entered += d;
      refreshDots();
      if (entered.length === 4) {
        if (entered === PASSCODE_PHOTOS) {
          sound.playUnlock();
          ctx.state.photosUnlocked = true;
          ctx.renderHomeGrid();
          setTimeout(() => renderPhotosApp(container, ctx), 180);
        } else {
          sound.playError();
          dotsWrap.classList.remove('shake');
          void dotsWrap.offsetWidth;
          dotsWrap.classList.add('shake');
          sub.textContent = 'Code incorrect. Réessayez.';
          sub.style.color = '#ff6961';
          setTimeout(() => {
            entered = '';
            refreshDots();
          }, 380);
        }
      }
    };

    container.querySelectorAll('[data-pdigit]').forEach((b) => {
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        b.classList.add('pressed');
        setTimeout(() => b.classList.remove('pressed'), 110);
        handleDigit(b.dataset.pdigit);
      });
    });
    container.querySelector('#pl-del')?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      sound.playTap(0.8);
      entered = entered.slice(0, -1);
      refreshDots();
    });
    return;
  }

  const allPhotos = PHOTOS_GALLERY;
  const albumNames = ['Toutes', ...Array.from(new Set(allPhotos.map((p) => p.album || 'Récents')))];
  const album = albumNames.includes(ctx.state.photosAlbum) ? ctx.state.photosAlbum : 'Toutes';
  const filtered =
    album === 'Toutes' ? allPhotos : allPhotos.filter((p) => (p.album || 'Récents') === album);

  if (ctx.state.activePhotoId) {
    const photoIdx = filtered.findIndex((p) => p.id === ctx.state.activePhotoId);
    const photo = photoIdx >= 0 ? filtered[photoIdx] : allPhotos.find((p) => p.id === ctx.state.activePhotoId);
    if (photo) {
      if (photo.clueId) ctx.discoverClue(photo.clueId);
      if (photo.consequences && photo.consequences.length && ctx.triggerActionConsequences) {
        ctx.triggerActionConsequences(`photo_${photo.id}`, photo.consequences);
      }
      const idx = photoIdx >= 0 ? photoIdx : 0;
      const list = photoIdx >= 0 ? filtered : allPhotos;
      const slideClass = ctx.state.photoSlideDir ? `slide-${ctx.state.photoSlideDir}` : '';
      const infoOpen = !!ctx.state.photoInfoOpen;
      const isVideo = photo.mediaType === 'video';

      container.innerHTML = `
        <div class="photo-viewer">
          <div class="ios-nav">
            <button type="button" class="ios-back-btn" id="photo-back">${svgIcon('chevronLeft', 18)} Photothèque</button>
            <div style="text-align:center;">
              <div style="font-size:13.5px;font-weight:700;">${esc(photo.date)}</div>
              <div style="font-size:11px;opacity:0.65;">${idx + 1} / ${list.length}</div>
            </div>
            <span style="width:52px"></span>
          </div>

          <div class="photo-viewer-stage" id="photo-stage">
            <button type="button" class="photo-nav-arrow prev" id="photo-prev" ${idx <= 0 ? 'disabled' : ''} aria-label="Photo précédente">${svgIcon('chevronLeft', 20)}</button>
            ${
              isVideo
                ? `<video class="photo-viewer-video ${slideClass}" id="photo-img" src="${photo.src}" controls playsinline></video>`
                : `<img class="photo-viewer-img ${slideClass}" id="photo-img" src="${photo.src}" alt="${esc(photo.title)}" />`
            }
            <button type="button" class="photo-nav-arrow next" id="photo-next" ${idx >= list.length - 1 ? 'disabled' : ''} aria-label="Photo suivante">${svgIcon('chevronRight', 20)}</button>
          </div>

          <div class="photo-info-sheet ${infoOpen ? 'open' : ''}" id="photo-info-sheet">
            <div class="photo-info-handle"></div>
            <strong>${esc(photo.title)}</strong>
            <small style="display:inline-flex;align-items:center;gap:4px;">${svgIcon('pin', 12)} ${esc(photo.location)} • ${esc(photo.date)}</small>
            <p>${esc(photo.caption)}</p>
            <div class="photo-exif-row">
              <span class="photo-exif-pill">pPhone 16 Pro</span>
              <span class="photo-exif-pill">${isVideo ? '4K • 60 fps • MP4' : '24 mm • f/1.8'}</span>
              <span class="photo-exif-pill">${isVideo ? 'Vidéo' : '12 MP • HEIC'}</span>
            </div>
          </div>

          <div class="photo-bottom-bar">
            <span style="font-size:12px;opacity:0.7;min-width:36px;">${idx + 1}/${list.length}</span>
            <div class="photo-dots">
              ${list
                .map(
                  (p, i) => `<span class="photo-dot ${i === idx ? 'active' : ''}"></span>`
                )
                .join('')}
            </div>
            <button type="button" class="photo-bar-btn ${infoOpen ? 'active' : ''}" id="photo-info-btn" title="Informations" aria-label="Informations">${svgIcon('info', 18)}</button>
          </div>
        </div>
      `;

      const goDelta = (delta) => {
        const nextIdx = idx + delta;
        if (nextIdx < 0 || nextIdx >= list.length) return;
        sound.playTap(1.05);
        ctx.state.photoSlideDir = delta > 0 ? 'left' : 'right';
        ctx.state.photoInfoOpen = false;
        ctx.state.activePhotoId = list[nextIdx].id;
        renderPhotosApp(container, ctx);
      };

      container.querySelector('#photo-back')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.activePhotoId = null;
        ctx.state.photoInfoOpen = false;
        ctx.state.photoSlideDir = null;
        renderPhotosApp(container, ctx);
      });

      container.querySelector('#photo-prev')?.addEventListener('click', () => goDelta(-1));
      container.querySelector('#photo-next')?.addEventListener('click', () => goDelta(1));

      container.querySelector('#photo-info-btn')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.photoInfoOpen = !ctx.state.photoInfoOpen;
        container.querySelector('#photo-info-sheet')?.classList.toggle('open', ctx.state.photoInfoOpen);
        container.querySelector('#photo-info-btn')?.classList.toggle('active', ctx.state.photoInfoOpen);
      });

      // Swipe left/right support on photo stage
      const stage = container.querySelector('#photo-stage');
      const imgEl = container.querySelector('#photo-img');
      let startX = null;
      let dragDx = 0;

      stage?.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        startX = e.clientX;
        dragDx = 0;
        if (imgEl) imgEl.style.transition = 'none';
      });
      stage?.addEventListener('pointermove', (e) => {
        if (startX === null) return;
        dragDx = e.clientX - startX;
        if (imgEl) imgEl.style.transform = `translateX(${dragDx * 0.65}px)`;
      });
      const finishSwipe = () => {
        if (startX === null) return;
        if (imgEl) {
          imgEl.style.transition = '';
          imgEl.style.transform = '';
        }
        const dx = dragDx;
        startX = null;
        dragDx = 0;
        if (dx < -45 && idx < list.length - 1) {
          goDelta(1);
        } else if (dx > 45 && idx > 0) {
          goDelta(-1);
        } else if (Math.abs(dx) < 8 && ctx.state.photoInfoOpen) {
          ctx.state.photoInfoOpen = false;
          container.querySelector('#photo-info-sheet')?.classList.remove('open');
          container.querySelector('#photo-info-btn')?.classList.remove('active');
        }
      };
      stage?.addEventListener('pointerup', finishSwipe);
      stage?.addEventListener('pointercancel', finishSwipe);

      const onKey = (e) => {
        if (e.key === 'ArrowRight') goDelta(1);
        if (e.key === 'ArrowLeft') goDelta(-1);
      };
      window.addEventListener('keydown', onKey);
      ctx.setAppCleanup(() => window.removeEventListener('keydown', onKey));
      return;
    }
  }

  // Gallery Grid
  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Photothèque</span>
      <button type="button" class="ios-back-btn" id="photos-relock" style="font-size:13px;">${svgIcon('lock', 14)} Verrouiller</button>
    </div>
    <div class="safari-tabs-bar">
      ${albumNames
        .map(
          (a) =>
            `<button class="safari-tab-pill ${album === a ? 'active' : ''}" data-album="${esc(a)}">${esc(a)}</button>`
        )
        .join('')}
    </div>
    <div class="app-scroll">
      ${
        filtered.length
          ? `<div class="photos-grid">
              ${filtered
                .map(
                  (p) => `
                <button type="button" class="photo-thumb" data-photo="${p.id}">
                  ${
                    p.mediaType === 'video'
                      ? `<video src="${p.src}" muted playsinline preload="metadata"></video><span class="photo-video-badge">${svgIcon('play', 10)} VID</span>`
                      : `<img src="${p.src}" alt="${esc(p.title)}" />`
                  }
                  ${p.eerie ? '<span class="photo-eerie-dot" title="Photo récente"></span>' : ''}
                </button>
              `
                )
                .join('')}
            </div>`
          : `<div style="padding:48px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucune photo ou vidéo dans cet album.</div>`
      }
      <div style="text-align:center;padding:16px;font-size:12px;color:var(--ios-text-sec);">
        ${filtered.length} média${filtered.length > 1 ? 's' : ''} • pCloud
      </div>
    </div>
  `;

  container.querySelectorAll('[data-album]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      ctx.state.photosAlbum = btn.dataset.album;
      renderPhotosApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-photo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      ctx.state.photoSlideDir = null;
      ctx.state.photoInfoOpen = false;
      ctx.state.activePhotoId = btn.dataset.photo;
      renderPhotosApp(container, ctx);
    });
  });

  container.querySelector('#photos-relock')?.addEventListener('click', () => {
    sound.playLock();
    ctx.state.photosUnlocked = false;
    ctx.renderHomeGrid();
    renderPhotosApp(container, ctx);
  });
}

/* ==================== 4. NOTES (Locked with passcode 1234 + Clues + Bank Creds) ==================== */
function renderNotesApp(container, ctx) {
  if (!ctx.state.notesUnlocked) {
    let entered = '';
    container.innerHTML = `
      <div class="photos-lock-screen">
        <div class="pl-icon" style="background:rgba(255,214,10,0.16);color:#ffd60a;">${svgIcon('note', 26)}</div>
        <h3>Notes est verrouillée</h3>
        <p id="nl-subtitle">Saisissez le code à 4 chiffres pour ouvrir les notes</p>
        <div class="pc-dots" id="nl-dots">
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
        </div>
        <div class="pc-keypad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
            .map((n) => `<button type="button" class="pc-key" data-ndigit="${n}"><strong>${n}</strong></button>`)
            .join('')}
          <div class="pc-key-empty"></div>
          <button type="button" class="pc-key" data-ndigit="0"><strong>0</strong></button>
          <button type="button" class="pc-key" id="nl-del" style="background:transparent;" aria-label="Effacer">${svgIcon('backspace', 22)}</button>
        </div>
      </div>
    `;

    const dots = container.querySelectorAll('#nl-dots .pc-dot');
    const dotsWrap = container.querySelector('#nl-dots');
    const sub = container.querySelector('#nl-subtitle');

    const refreshDots = () => {
      dots.forEach((d, idx) => d.classList.toggle('filled', idx < entered.length));
    };

    const handleDigit = (d) => {
      if (entered.length >= 4) return;
      sound.playTap(1.1);
      entered += d;
      refreshDots();
      if (entered.length === 4) {
        if (entered === PASSCODE_NOTES) {
          sound.playUnlock();
          ctx.state.notesUnlocked = true;
          ctx.renderHomeGrid();
          setTimeout(() => renderNotesApp(container, ctx), 180);
        } else {
          sound.playError();
          dotsWrap.classList.remove('shake');
          void dotsWrap.offsetWidth;
          dotsWrap.classList.add('shake');
          sub.textContent = 'Code incorrect. Réessayez.';
          sub.style.color = '#ff6961';
          setTimeout(() => {
            entered = '';
            refreshDots();
          }, 380);
        }
      }
    };

    container.querySelectorAll('[data-ndigit]').forEach((b) => {
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        b.classList.add('pressed');
        setTimeout(() => b.classList.remove('pressed'), 110);
        handleDigit(b.dataset.ndigit);
      });
    });
    container.querySelector('#nl-del')?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      sound.playTap(0.8);
      entered = entered.slice(0, -1);
      refreshDots();
    });
    return;
  }

  if (ctx.state.activeNoteId) {
    const note = NOTES_DATA.find((n) => n.id === ctx.state.activeNoteId);
    if (note) {
      if (note.clueId) ctx.discoverClue(note.clueId);
      if (note.consequences && note.consequences.length && ctx.triggerActionConsequences) {
        ctx.triggerActionConsequences(`note_${note.id}`, note.consequences);
      }
      container.innerHTML = `
        <div class="ios-nav">
          <button class="ios-back-btn" id="note-back" style="color:#ffd60a;">‹ Notes</button>
          <span style="font-size:12px;color:var(--ios-text-sec);">${esc(note.date)}</span>
          <span style="width:46px"></span>
        </div>
        <div class="app-scroll">
          <h2 style="padding:14px 18px 2px;margin:0;font-size:22px;">${esc(note.title)}</h2>
          <div class="note-reader">${esc(note.body)}</div>
        </div>
      `;
      container.querySelector('#note-back')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.activeNoteId = null;
        renderNotesApp(container, ctx);
      });
      return;
    }
  }

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#ffd60a;">Notes</span>
      <button type="button" class="ios-back-btn" id="notes-relock" style="font-size:12.5px;color:#ffd60a;">${svgIcon('lock', 14)} Verrouiller</button>
    </div>
    <h1 class="ios-large-title">Toutes les notes</h1>
    <div class="app-scroll">
      ${
        NOTES_DATA.length
          ? NOTES_DATA.map(
              (n) => `
              <button type="button" class="note-card" data-note="${n.id}">
                <div class="note-card-title">${n.pinned ? `<span style="color:#ffd60a;">${svgIcon('pin', 14)}</span>` : ''}${esc(n.title)}</div>
                <div class="note-card-sub"><strong>${esc(n.date)}</strong>${n.date ? ' — ' : ''}${esc(n.preview)}</div>
              </button>
            `
            ).join('')
          : `<div style="padding:48px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucune note pour le moment.</div>`
      }
    </div>
  `;

  container.querySelectorAll('[data-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      ctx.state.activeNoteId = btn.dataset.note;
      renderNotesApp(container, ctx);
    });
  });

  container.querySelector('#notes-relock')?.addEventListener('click', () => {
    sound.playLock();
    ctx.state.notesUnlocked = false;
    ctx.renderHomeGrid();
    renderNotesApp(container, ctx);
  });
}

/* ==================== 4B. FICHIERS (Cours de fac, PDF, Fiches & Documents) ==================== */
function renderFilesApp(container, ctx) {
  const allFiles = FILES_DATA;
  const folderNames = ['Tous', ...Array.from(new Set(allFiles.map((f) => f.folder || 'Cours Fac')))];
  const curFolder = folderNames.includes(ctx.state.filesFolder) ? ctx.state.filesFolder : 'Tous';
  const filtered = curFolder === 'Tous' ? allFiles : allFiles.filter((f) => (f.folder || 'Cours Fac') === curFolder);

  if (ctx.state.activeFileId) {
    const file = allFiles.find((f) => f.id === ctx.state.activeFileId);
    if (file) {
      if (file.clueId) ctx.discoverClue(file.clueId);
      if (file.consequences && file.consequences.length && ctx.triggerActionConsequences) {
        ctx.triggerActionConsequences(`file_${file.id}`, file.consequences);
      }
      const isImg = file.type === 'image' && file.src;
      const isRealPdf = file.src && /\.pdf$/i.test(file.fileName || file.src);
      const paragraphs = String(file.content || '')
        .split('\n')
        .map((line) => line.trimEnd());

      container.innerHTML = `
        <div class="ios-nav">
          <button type="button" class="ios-back-btn" id="file-back">${svgIcon('chevronLeft', 18)} Fichiers</button>
          <span class="ios-nav-title" style="max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(file.title)}</span>
          <span style="width:52px"></span>
        </div>
        <div class="app-scroll" style="padding:12px;">
          ${
            isImg
              ? `<div style="text-align:center;"><img src="${file.src}" alt="${esc(file.title)}" style="max-width:100%;border-radius:14px;" /></div>`
              : isRealPdf && !file.content
                ? `<iframe src="${file.src}" style="width:100%;height:72vh;border:none;border-radius:14px;background:#fff;" title="${esc(file.title)}"></iframe>`
                : `
                  <article class="doc-paper">
                    <div class="doc-paper-top">
                      <span class="file-type-badge type-${esc(file.type || 'pdf')}">${esc((file.type || 'pdf').toUpperCase())}</span>
                      <span class="doc-paper-meta">${esc(file.folder || 'Cours Fac')}${file.date ? ` • ${esc(file.date)}` : ''}</span>
                    </div>
                    <h2 class="doc-paper-title">${esc(file.title)}</h2>
                    <div class="doc-paper-body">
                      ${
                        file.content
                          ? paragraphs.map((p) => (p ? `<p>${esc(p)}</p>` : `<div style="height:8px;"></div>`)).join('')
                          : `<p style="opacity:0.6;">Document joint : ${esc(file.fileName || file.title)}</p>`
                      }
                    </div>
                    ${
                      isRealPdf
                        ? `<div style="margin-top:14px;"><iframe src="${file.src}" style="width:100%;height:420px;border:1px solid rgba(0,0,0,0.12);border-radius:10px;background:#fff;" title="${esc(file.title)}"></iframe></div>`
                        : ''
                    }
                  </article>
                `
          }
        </div>
      `;
      container.querySelector('#file-back')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.activeFileId = null;
        renderFilesApp(container, ctx);
      });
      return;
    }
  }

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#38bdf8;">Fichiers</span>
      <span style="font-size:12px;color:var(--ios-text-sec);">${filtered.length} doc${filtered.length > 1 ? 's' : ''}</span>
    </div>
    <h1 class="ios-large-title">Fichiers</h1>
    ${
      folderNames.length > 1
        ? `
          <div class="safari-tabs-bar">
            ${folderNames
              .map(
                (fn) =>
                  `<button type="button" class="safari-tab-pill ${curFolder === fn ? 'active' : ''}" data-ffolder="${esc(fn)}">${esc(fn)}</button>`
              )
              .join('')}
          </div>
        `
        : ''
    }
    <div class="app-scroll">
      ${
        filtered.length
          ? filtered
              .map(
                (f) => `
              <button type="button" class="file-row" data-open-file="${esc(f.id)}">
                <div class="file-ico-box type-${esc(f.type || 'pdf')}">
                  ${svgIcon('fileDoc', 20)}
                  <span>${esc((f.type || 'pdf').toUpperCase().slice(0, 3))}</span>
                </div>
                <div class="file-meta">
                  <div class="file-title">${esc(f.title)}</div>
                  <div class="file-sub">${esc(f.folder || 'Cours Fac')}${f.date ? ` • ${esc(f.date)}` : ''}${f.size ? ` • ${esc(f.size)}` : ''}</div>
                </div>
                <span style="opacity:0.45;">${svgIcon('chevronRight', 16)}</span>
              </button>
            `
              )
              .join('')
          : `<div style="padding:52px 24px;text-align:center;opacity:0.6;font-size:13.5px;">Aucun fichier dans ce dossier.<br/><span style="font-size:12px;opacity:0.75;">Ajoutez des cours et documents depuis l’éditeur.</span></div>`
      }
    </div>
  `;

  container.querySelectorAll('[data-ffolder]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.filesFolder = b.dataset.ffolder;
      renderFilesApp(container, ctx);
    });
  });
  container.querySelectorAll('[data-open-file]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.activeFileId = b.dataset.openFile;
      renderFilesApp(container, ctx);
    });
  });
}

/* ==================== 5. VOICE MEMOS (Dictaphone + media/enregistrements/) ==================== */
function renderVoiceMemosApp(container, ctx) {
  let playingId = null;
  let timer = null;
  let elapsed = 0;

  const allMemos = VOICE_MEMOS;

  const stopPlayback = () => {
    if (timer) clearInterval(timer);
    timer = null;
    playingId = null;
    sound.stopMemoAudio();
    sound.stopCustomAudio();
  };

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Dictaphone</span>
      <span style="font-size:12px;color:#ff453a;">${allMemos.length} mémos</span>
    </div>
    <h1 class="ios-large-title">Enregistrements</h1>
    <div class="app-scroll">
      ${
        allMemos.length
          ? allMemos.map((m) => {
        const bars = Array.from({ length: 28 }, (_, i) => {
          const h = 8 + ((i * 19 + (m.isClue ? 7 : 3)) % 26);
          return `<div class="memo-bar" style="height:${h}px" data-bar-idx="${i}"></div>`;
        }).join('');
        return `
          <div class="memo-item" data-memo-card="${m.id}">
            <div class="memo-head">
              <div>
                <div class="memo-title">${esc(m.title)}</div>
                <div class="memo-sub">${esc(m.date)}${m.location ? ` • ${esc(m.location)}` : ''}</div>
              </div>
              <span class="memo-sub" id="memo-time-${m.id}">0:00 / ${esc(m.durationLabel)}</span>
            </div>
            <div class="memo-wave" id="memo-wave-${m.id}">${bars}</div>
            <div class="memo-controls">
              <button type="button" class="memo-play-btn" data-memo-play="${m.id}" aria-label="Lire">${svgIcon('play', 16)}</button>
              <span style="font-size:12.5px;opacity:0.7;">
                ${m.audioSrc ? 'Audio & transcription' : 'Transcription disponible'}
              </span>
            </div>
            <div class="memo-transcript hidden" id="memo-tr-${m.id}">
              ${m.transcriptSteps
                .map(
                  (s, i) =>
                    `<div class="memo-line ${m.isClue && i >= 2 ? 'clue-highlight' : ''}" data-step-at="${s.at}">${esc(s.text)}</div>`
                )
                .join('')}
            </div>
          </div>
        `;
      }).join('')
          : `<div style="padding:48px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucun enregistrement audio.</div>`
      }
    </div>
  `;

  container.querySelectorAll('[data-memo-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.memoPlay;
      const memo = allMemos.find((m) => m.id === id);
      if (!memo) return;

      if (playingId === id) {
        stopPlayback();
        btn.innerHTML = svgIcon('play', 16);
        return;
      }

      stopPlayback();
      container.querySelectorAll('[data-memo-play]').forEach((b) => (b.innerHTML = svgIcon('play', 16)));
      playingId = id;
      elapsed = 0;
      btn.innerHTML = svgIcon('pause', 16);

      const trBox = container.querySelector(`#memo-tr-${id}`);
      const waveBars = container.querySelectorAll(`#memo-wave-${id} .memo-bar`);
      const timeLbl = container.querySelector(`#memo-time-${id}`);
      if (trBox) trBox.classList.remove('hidden');
      if (memo.consequences && memo.consequences.length && ctx.triggerActionConsequences) {
        ctx.triggerActionConsequences(`memo_${memo.id}`, memo.consequences);
      }

      if (memo.audioSrc) {
        sound.playCustomAudio(memo.audioSrc, () => {
          stopPlayback();
          btn.innerHTML = svgIcon('play', 16);
        });
      } else if (memo.isClue) {
        sound.playMemoClue(memo.durationSec);
      } else {
        sound.playTap();
      }

      const tick = () => {
        elapsed += 0.25;
        const pct = Math.min(1, elapsed / memo.durationSec);
        const playedBars = Math.floor(pct * waveBars.length);
        waveBars.forEach((b, idx) => b.classList.toggle('played', idx <= playedBars));
        if (timeLbl) {
          const s = Math.min(memo.durationSec, Math.floor(elapsed));
          timeLbl.textContent = `0:${String(s).padStart(2, '0')} / ${memo.durationLabel}`;
        }
        if (trBox) {
          trBox.querySelectorAll('.memo-line').forEach((line) => {
            const at = parseFloat(line.dataset.stepAt);
            if (elapsed >= at) line.classList.add('active');
          });
        }
        if (memo.clueId && elapsed >= 6.5) {
          ctx.discoverClue(memo.clueId);
        }
        if (!memo.audioSrc && elapsed >= memo.durationSec) {
          stopPlayback();
          btn.innerHTML = svgIcon('play', 16);
        }
      };
      tick();
      timer = setInterval(tick, 250);
    });
  });

  ctx.setAppCleanup(stopPlayback);
}

/* ==================== 6. SURFARI (Googol Search Tabs + Clickable Websites) ==================== */
function renderSafariApp(container, ctx) {
  if (!GOOGOL_TABS.length) {
    container.innerHTML = `
      <div class="ios-nav">
        <span class="ios-nav-title">Surfari</span>
        <span style="font-size:12px;color:var(--ios-text-sec);">0 onglet</span>
      </div>
      <div class="app-scroll" style="padding:48px 22px;text-align:center;">
        <div class="googol-logo" style="margin-bottom:14px;">
          <span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">o</span><span style="color:#ea4335">l</span>
        </div>
        <div style="opacity:0.6;font-size:13.5px;">Aucun onglet ouvert dans l’historique.</div>
      </div>
    `;
    return;
  }
  const activeTabId = ctx.state.safariTabId || GOOGOL_TABS[0].id;
  const tab = GOOGOL_TABS.find((t) => t.id === activeTabId) || GOOGOL_TABS[0];
  const openPageId = ctx.state.safariOpenPageId;
  const openRes = openPageId ? tab.results.find((r) => r.id === openPageId) : null;

  if (openRes) {
    if (openRes.clueId) ctx.discoverClue(openRes.clueId);
    if (openRes.consequences && openRes.consequences.length && ctx.triggerActionConsequences) {
      ctx.triggerActionConsequences(`surfari_page_${openRes.id}`, openRes.consequences);
    }
    const accent =
      openRes.pageTheme === 'news'
        ? '#f59e0b'
        : openRes.pageTheme === 'ticket'
        ? '#8b5cf6'
        : openRes.pageTheme === 'forum'
        ? '#38bdf8'
        : '#10b981';

    container.innerHTML = `
      <div class="ios-nav">
        <button class="ios-back-btn" id="surf-back">‹ Googol</button>
        <span class="ios-nav-title">Surfari</span>
        <span style="width:52px"></span>
      </div>
      <div class="safari-url-bar">${svgIcon('lock', 12)} ${esc(openRes.site.split(' ')[0])}</div>
      <div class="app-scroll">
        <div class="safari-page">
          <div style="font-size:11px;font-weight:800;letter-spacing:0.8px;color:${accent};margin-bottom:6px;">
            ${esc(openRes.pageBrand)}
          </div>
          <h2 style="margin:0 0 6px;font-size:19px;line-height:1.28;">${esc(openRes.pageHeading)}</h2>
          <div style="font-size:11.5px;color:var(--ios-text-sec);padding-bottom:10px;margin-bottom:12px;border-bottom:0.5px solid var(--ios-sep-dark);">
            ${esc(openRes.pageMeta)}
          </div>
          ${openRes.pageBody
            .map(
              (para) =>
                `<p style="font-size:13.8px;line-height:1.55;color:rgba(255,255,255,0.9);margin:0 0 12px;">${esc(para)}</p>`
            )
            .join('')}
        </div>
      </div>
    `;

    container.querySelector('#surf-back')?.addEventListener('click', () => {
      sound.playTap();
      ctx.state.safariOpenPageId = null;
      renderSafariApp(container, ctx);
    });
    return;
  }

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Surfari</span>
      <span style="font-size:12px;color:var(--ios-text-sec);">${GOOGOL_TABS.length} onglets</span>
    </div>
    <div class="safari-tabs-bar">
      ${GOOGOL_TABS.map(
        (t, idx) =>
          `<button class="safari-tab-pill ${t.id === tab.id ? 'active' : ''}" data-stab="${t.id}">${idx + 1}. ${esc(t.shortTitle)}</button>`
      ).join('')}
    </div>
    <div class="safari-url-bar">${svgIcon('lock', 12)} googol.fr/search?q=${encodeURIComponent(tab.query).slice(0, 26)}…</div>
    <div class="app-scroll" style="padding:8px 12px 16px;">
      <div class="googol-logo">
        <span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">o</span><span style="color:#ea4335">l</span>
      </div>
      <div class="googol-searchbox">
        <span>${svgIcon('search', 14)}</span>
        <span>${esc(tab.query)}</span>
      </div>
      <div style="display:flex;gap:14px;font-size:12px;color:#9aa0a6;padding:0 6px 10px;border-bottom:0.5px solid rgba(255,255,255,0.1);margin-bottom:10px;">
        <span style="color:#8ab4f8;font-weight:700;">Tous</span>
        <span>Actualités</span>
        <span>Images</span>
        <span>Cartes</span>
      </div>
      ${tab.results
        .map(
          (r) => `
        <button type="button" class="googol-result" data-open-res="${r.id}">
          <div class="gr-site">${svgIcon('globe', 12)} ${esc(r.site)}</div>
          <div class="gr-title">${esc(r.title)}</div>
          <div class="gr-snip">${esc(r.snippet)}</div>
        </button>
      `
        )
        .join('')}
    </div>
  `;

  container.querySelectorAll('[data-stab]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.safariTabId = b.dataset.stab;
      ctx.state.safariOpenPageId = null;
      renderSafariApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-open-res]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap(1.05);
      ctx.state.safariOpenPageId = b.dataset.openRes;
      renderSafariApp(container, ctx);
    });
  });
}

/* ==================== 7. MAPS (Plans) ==================== */
function renderMapsApp(container, ctx) {
  if (!MAP_PLACES.length) {
    container.innerHTML = `
      <div class="ios-nav">
        <span class="ios-nav-title">Plans</span>
        <span style="font-size:12px;color:#0a84ff;">Historique GPS</span>
      </div>
      <div class="app-scroll" style="padding:48px 22px;text-align:center;opacity:0.6;font-size:13.5px;">
        Aucun lieu enregistré dans l’historique GPS.
      </div>
    `;
    return;
  }
  const selectedId = ctx.state.mapPlaceId || MAP_PLACES[0].id;
  const place = MAP_PLACES.find((p) => p.id === selectedId) || MAP_PLACES[0];
  if (place.clueId) ctx.discoverClue(place.clueId);

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Plans</span>
      <span style="font-size:12px;color:#0a84ff;">Historique GPS</span>
    </div>
    <div class="app-scroll">
      <div class="map-canvas">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;opacity:0.4;">
          <path d="M0 45 L100 42" stroke="#4f6d9a" stroke-width="2.2" fill="none"/>
          <path d="M46 0 L48 100" stroke="#4f6d9a" stroke-width="2.5" fill="none"/>
          <path d="M46 44 L64 32 L74 62" stroke="#ff453a" stroke-width="1.4" stroke-dasharray="2.5 2" fill="none"/>
        </svg>
        ${MAP_PLACES.map(
          (p) => `
          <button class="map-pin" data-place="${p.id}" style="left:${p.x}%;top:${p.y}%;">
            <span class="map-pin-label">${esc(p.name)}</span>
            <span class="map-pin-dot" style="background:${p.color};${p.id === place.id ? 'transform:scale(1.22);' : ''}"></span>
          </button>
        `
        ).join('')}
      </div>
      <div class="map-sheet">
        <div style="font-size:11px;font-weight:700;color:${place.color};text-transform:uppercase;">${esc(place.subtitle)}</div>
        <h3 style="margin:4px 0 6px;font-size:18px;">${esc(place.name)}</h3>
        <p style="margin:0;font-size:13.5px;line-height:1.45;color:rgba(255,255,255,0.82);">${esc(place.desc)}</p>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-place]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.mapPlaceId = b.dataset.place;
      renderMapsApp(container, ctx);
    });
  });
}

/* ==================== 8. CALENDAR ==================== */
function renderCalendarApp(container, ctx) {
  const eventsByDay = {};
  const selectedDay = ctx.state.calDay || 27;
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const evts = eventsByDay[selectedDay] || [];

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#ff453a;">Mai 2026</span>
      <span style="font-size:12px;color:var(--ios-text-sec);">Calendrier</span>
    </div>
    <div class="app-scroll" style="padding:12px 14px;">
      <div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:11px;color:var(--ios-text-sec);margin-bottom:8px;">
        <span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;text-align:center;">
        <span></span><span></span><span></span><span></span>
        ${days
          .map((d) => {
            const has = !!eventsByDay[d];
            const sel = d === selectedDay;
            return `
              <button data-cday="${d}" style="height:36px;border-radius:50%;border:none;cursor:pointer;background:${
                sel ? '#ff453a' : 'transparent'
              };color:#fff;font-size:14px;font-weight:${sel || has ? '700' : '400'};position:relative;">
                ${d}
                ${has ? `<span style="position:absolute;bottom:3px;left:50%;transform:translateX(-50%);width:4px;height:4px;border-radius:50%;background:${sel ? '#fff' : '#0a84ff'};"></span>` : ''}
              </button>
            `;
          })
          .join('')}
      </div>
      <div style="margin-top:18px;">
        <div style="font-size:12px;color:var(--ios-text-sec);margin-bottom:8px;font-weight:700;">ÉVÉNEMENTS DU ${selectedDay} MAI</div>
        ${
          evts.length
            ? evts
                .map(
                  (e) => `
              <div style="background:#1c1c1e;border-left:4px solid ${e.color};border-radius:12px;padding:12px;margin-bottom:8px;">
                <div style="font-size:15px;font-weight:700;">${esc(e.title)}</div>
                <div style="font-size:12.5px;color:var(--ios-text-sec);margin-top:3px;">${esc(e.sub)}</div>
              </div>
            `
                )
                .join('')
            : `<div style="color:var(--ios-text-sec);font-size:13.5px;">Aucun événement prévu ce jour-là.</div>`
        }
      </div>
    </div>
  `;

  container.querySelectorAll('[data-cday]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.calDay = parseInt(b.dataset.cday, 10);
      renderCalendarApp(container, ctx);
    });
  });
}

/* ==================== 9. MUSIC (+ media/musique/) ==================== */
function renderMusicApp(container, ctx) {
  const tracks = MUSIC_TRACKS;
  if (!tracks.length) {
    container.innerHTML = `
      <div class="ios-nav">
        <span class="ios-nav-title" style="color:#fa233b;">Musique</span>
        <span style="font-size:12px;opacity:0.68;">Bibliothèque</span>
      </div>
      <div class="app-scroll" style="padding:52px 22px;text-align:center;opacity:0.6;font-size:13.5px;">
        Aucune musique dans la bibliothèque.
      </div>
    `;
    return;
  }
  const idx = (ctx.state.musicIndex || 0) % tracks.length;
  const track = tracks[idx];
  const playing = ctx.state.musicPlaying;

  const playTrack = (t) => {
    sound.stopMusic();
    sound.stopCustomAudio();
    if (t.audioSrc) {
      sound.playCustomAudio(t.audioSrc, () => {
        ctx.state.musicPlaying = false;
        if (ctx.state.activeApp === 'music') renderMusicApp(container, ctx);
      });
    } else {
      sound.startMusic();
    }
  };

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#fa233b;">Musique</span>
      <span style="font-size:12px;opacity:0.68;">Bibliothèque</span>
    </div>
    <div class="app-scroll" style="padding:14px;">
      <div style="background:${track.color};color:#fff;border-radius:20px;padding:24px 18px;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,0.45);margin-bottom:16px;">
        <div style="margin-bottom:8px;">${svgIcon('music', 42)}</div>
        <div style="font-size:19px;font-weight:800;">${esc(track.title)}</div>
        <div style="font-size:13.5px;opacity:0.85;margin-top:2px;">${esc(track.artist)} — ${esc(track.album)}</div>
        <div style="display:flex;justify-content:center;gap:22px;margin-top:16px;align-items:center;">
          <button type="button" id="mus-prev" style="background:none;border:none;color:#fff;cursor:pointer;" aria-label="Précédent">${svgIcon('prev', 22)}</button>
          <button type="button" id="mus-play" style="width:52px;height:52px;border-radius:50%;border:none;background:#fff;color:#000;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" aria-label="Lecture / Pause">${svgIcon(playing ? 'pause' : 'play', 22)}</button>
          <button type="button" id="mus-next" style="background:none;border:none;color:#fff;cursor:pointer;" aria-label="Suivant">${svgIcon('next', 22)}</button>
        </div>
      </div>
      <div style="font-size:12px;font-weight:700;opacity:0.65;margin-bottom:8px;">À SUIVRE</div>
      ${tracks
        .map(
          (t, i) => `
        <button type="button" class="phone-row" data-track-idx="${i}" style="border-radius:12px;">
          <div>
            <div class="pr-name" style="${i === idx ? 'color:#fa233b;' : ''}">${esc(t.title)}</div>
            <div class="pr-sub">${esc(t.artist)}</div>
          </div>
          <span class="pr-time">${esc(t.duration)}</span>
        </button>
      `
        )
        .join('')}
    </div>
  `;

  container.querySelector('#mus-play')?.addEventListener('click', () => {
    ctx.state.musicPlaying = !ctx.state.musicPlaying;
    if (ctx.state.musicPlaying) playTrack(track);
    else {
      sound.stopMusic();
      sound.stopCustomAudio();
    }
    ctx.syncControlCenterUi();
    renderMusicApp(container, ctx);
  });
  container.querySelector('#mus-prev')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.musicIndex = (idx - 1 + tracks.length) % tracks.length;
    if (ctx.state.musicPlaying) playTrack(tracks[ctx.state.musicIndex]);
    ctx.syncControlCenterUi();
    renderMusicApp(container, ctx);
  });
  container.querySelector('#mus-next')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.musicIndex = (idx + 1) % tracks.length;
    if (ctx.state.musicPlaying) playTrack(tracks[ctx.state.musicIndex]);
    ctx.syncControlCenterUi();
    renderMusicApp(container, ctx);
  });
  container.querySelectorAll('[data-track-idx]').forEach((b) => {
    b.addEventListener('click', () => {
      ctx.state.musicIndex = parseInt(b.dataset.trackIdx, 10);
      ctx.state.musicPlaying = true;
      playTrack(tracks[ctx.state.musicIndex]);
      ctx.syncControlCenterUi();
      renderMusicApp(container, ctx);
    });
  });
}

/* ==================== 10. CLOCK ==================== */
function renderClockApp(container, ctx) {
  const alarms = ctx.state.alarms;
  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Horloge</span>
      <span style="font-size:12px;color:#ff9f0a;">Alarmes</span>
    </div>
    <h1 class="ios-large-title">Alarmes</h1>
    <div class="app-scroll">
      ${alarms
        .map(
          (a, idx) => `
        <div class="settings-row" style="padding:14px 18px;">
          <div>
            <div style="font-size:34px;font-weight:300;line-height:1;">${esc(a.time)}</div>
            <div style="font-size:13px;color:var(--ios-text-sec);margin-top:3px;">${esc(a.label)}</div>
          </div>
          <button class="ios-switch ${a.on ? 'on' : ''}" data-alarm="${idx}"></button>
        </div>
      `
        )
        .join('')}
    </div>
  `;

  container.querySelectorAll('[data-alarm]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      const i = parseInt(b.dataset.alarm, 10);
      alarms[i].on = !alarms[i].on;
      renderClockApp(container, ctx);
    });
  });
}

/* ==================== 11. CALCULATOR (Modern Indigo/Cyan/Emerald — Original Design) ==================== */
function renderCalculatorApp(container) {
  let display = '0';
  let exprText = '';
  let prev = null;
  let op = null;
  let fresh = false;

  const opSymbol = { '+': '+', '-': '−', '*': '×', '/': '÷' };

  const update = () => {
    const el = container.querySelector('#calc-display');
    const ex = container.querySelector('#calc-expr');
    if (el) el.textContent = display.replace('.', ',');
    if (ex) ex.textContent = exprText;
  };

  container.innerHTML = `
    <div class="calc-wrap">
      <div class="calc-expr" id="calc-expr"></div>
      <div class="calc-display" id="calc-display">0</div>
      <div class="calc-grid">
        <button type="button" class="calc-btn fn" data-c="AC">AC</button>
        <button type="button" class="calc-btn fn" data-c="+/-">±</button>
        <button type="button" class="calc-btn fn" data-c="%">%</button>
        <button type="button" class="calc-btn op" data-c="/">÷</button>
        <button type="button" class="calc-btn" data-c="7">7</button>
        <button type="button" class="calc-btn" data-c="8">8</button>
        <button type="button" class="calc-btn" data-c="9">9</button>
        <button type="button" class="calc-btn op" data-c="*">×</button>
        <button type="button" class="calc-btn" data-c="4">4</button>
        <button type="button" class="calc-btn" data-c="5">5</button>
        <button type="button" class="calc-btn" data-c="6">6</button>
        <button type="button" class="calc-btn op" data-c="-">−</button>
        <button type="button" class="calc-btn" data-c="1">1</button>
        <button type="button" class="calc-btn" data-c="2">2</button>
        <button type="button" class="calc-btn" data-c="3">3</button>
        <button type="button" class="calc-btn op" data-c="+">+</button>
        <button type="button" class="calc-btn zero" data-c="0">0</button>
        <button type="button" class="calc-btn" data-c=".">,</button>
        <button type="button" class="calc-btn eq" data-c="=">=</button>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-c]').forEach((b) => {
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      sound.playTap(1.05);
      const val = b.dataset.c;
      if (!isNaN(val) || val === '.') {
        if (fresh || (display === '0' && val !== '.')) {
          display = val === '.' ? '0.' : val;
          fresh = false;
        } else if (!(val === '.' && display.includes('.'))) {
          display += val;
        }
      } else if (val === 'AC') {
        display = '0'; exprText = ''; prev = null; op = null; fresh = false;
      } else if (val === '+/-') {
        display = String(-parseFloat(display));
      } else if (val === '%') {
        display = String(parseFloat(display) / 100);
      } else if (['+', '-', '*', '/'].includes(val)) {
        prev = parseFloat(display);
        op = val;
        exprText = `${display.replace('.', ',')} ${opSymbol[val]}`;
        fresh = true;
      } else if (val === '=' && op && prev !== null) {
        const cur = parseFloat(display);
        exprText = `${String(prev).replace('.', ',')} ${opSymbol[op]} ${display.replace('.', ',')} =`;
        let res = cur;
        if (op === '+') res = prev + cur;
        if (op === '-') res = prev - cur;
        if (op === '*') res = prev * cur;
        if (op === '/') res = cur === 0 ? 'Erreur' : prev / cur;
        display = typeof res === 'number' ? String(Number(res.toFixed(6))) : res;
        prev = null; op = null; fresh = true;
      }
      update();
    });
  });
}

/* ==================== 12. WEATHER (100% SVG) ==================== */
function renderWeatherApp(container) {
  container.innerHTML = `
    <div class="app-scroll" style="background:linear-gradient(180deg,#121c33 0%,#1f3354 60%,#121929 100%);color:#fff;padding:24px 18px;text-align:center;">
      <div style="font-size:24px;font-weight:500;">Quartier du Hangar</div>
      <div style="font-size:74px;font-weight:200;line-height:1.05;margin:4px 0;">11°</div>
      <div style="font-size:16px;color:rgba(255,255,255,0.85);">Pluie fine nocturne</div>
      <div style="font-size:14px;color:rgba(255,255,255,0.68);margin-bottom:22px;">Max. 15°  •  Min. 9°</div>
      <div class="liquid-glass" style="border-radius:18px;padding:14px;text-align:left;margin-bottom:14px;">
        <div style="font-size:11px;font-weight:700;opacity:0.7;margin-bottom:10px;">PRÉVISIONS DE LA NUIT</div>
        <div style="display:flex;justify-content:space-between;text-align:center;font-size:13px;">
          <div><div>Maint.</div><div style="margin:6px 0;">${svgIcon('cloudRain', 20)}</div><strong>11°</strong></div>
          <div><div>01h</div><div style="margin:6px 0;">${svgIcon('cloudRain', 20)}</div><strong>10°</strong></div>
          <div><div>02h</div><div style="margin:6px 0;">${svgIcon('cloud', 20)}</div><strong>10°</strong></div>
          <div><div>03h</div><div style="margin:6px 0;">${svgIcon('cloud', 20)}</div><strong>9°</strong></div>
          <div><div>04h</div><div style="margin:6px 0;">${svgIcon('moon', 20)}</div><strong>9°</strong></div>
        </div>
      </div>
      <div class="liquid-glass" style="border-radius:18px;padding:14px;text-align:left;font-size:13px;line-height:1.5;color:rgba(255,255,255,0.88);">
        <strong>Visibilité réduite :</strong> Brouillard léger près des parkings souterrains et des quais. Chaussée glissante.
      </div>
    </div>
  `;
}

/* ==================== 13. CAMERA ==================== */
function renderCameraApp(container) {
  container.innerHTML = `
    <div style="flex:1;display:flex;flex-direction:column;background:#000;position:relative;">
      <div style="flex:1;position:relative;overflow:hidden;background:radial-gradient(circle at 50% 45%,#1a202c,#050608);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;padding:20px;text-align:center;">
        <div style="width:76px;height:76px;border:1.5px solid rgba(255,214,10,0.65);border-radius:8px;"></div>
        <div style="font-size:12px;color:rgba(255,255,255,0.45);">Vue nocturne — Ruelle près du Hangar</div>
        <div id="cam-flash" style="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity 0.12s ease;"></div>
      </div>
      <div style="padding:18px 20px 14px;background:#000;display:flex;flex-direction:column;align-items:center;gap:14px;">
        <div style="display:flex;gap:18px;font-size:12px;font-weight:700;letter-spacing:0.6px;">
          <span style="opacity:0.45;">VIDÉO</span>
          <span style="color:#ffd60a;">PHOTO</span>
          <span style="opacity:0.45;">PORTRAIT</span>
        </div>
        <button id="cam-shutter" style="width:66px;height:66px;border-radius:50%;border:4px solid #fff;background:#fff;box-shadow:inset 0 0 0 3px #000;cursor:pointer;"></button>
      </div>
    </div>
  `;
  container.querySelector('#cam-shutter')?.addEventListener('click', () => {
    sound.playShutter();
    const fl = container.querySelector('#cam-flash');
    if (fl) {
      fl.style.opacity = '0.9';
      setTimeout(() => (fl.style.opacity = '0'), 110);
    }
  });
}

/* ==================== 14. FLAPPY PATATE (Mini-jeu) ==================== */
function renderFlappyPatateApp(container, ctx) {
  const best = ctx.state.flappyBest ?? 14;
  container.innerHTML = `
    <div class="fp-wrap" id="fp-wrap">
      <canvas class="fp-canvas" id="fp-canvas"></canvas>
      <div class="fp-hud">
        <div class="fp-score" id="fp-score">0</div>
        <div class="fp-best-pill" id="fp-best">Record : ${best}</div>
      </div>
      <div class="fp-overlay" id="fp-overlay">
        <div class="fp-card">
          <div style="font-size:38px;line-height:1;margin-bottom:6px;">🥔🔪</div>
          <h2 id="fp-title">Flappy Patate</h2>
          <p id="fp-desc">Touche l’écran pour faire voler la patate entre les couteaux de cuisine !</p>
          <div class="fp-stats-box">
            <div><small>Score</small><strong id="fp-final-score">0</strong></div>
            <div><small>Record</small><strong id="fp-final-best">${best}</strong></div>
          </div>
          <button class="fp-play-btn" id="fp-play-btn">Jouer</button>
        </div>
      </div>
    </div>
  `;

  const wrap = container.querySelector('#fp-wrap');
  const canvas = container.querySelector('#fp-canvas');
  const c = canvas.getContext('2d');
  const scoreEl = container.querySelector('#fp-score');
  const bestEl = container.querySelector('#fp-best');
  const overlay = container.querySelector('#fp-overlay');
  const titleEl = container.querySelector('#fp-title');
  const descEl = container.querySelector('#fp-desc');
  const finalScoreEl = container.querySelector('#fp-final-score');
  const finalBestEl = container.querySelector('#fp-final-best');
  const playBtn = container.querySelector('#fp-play-btn');

  let W = 360;
  let H = 640;
  const GROUND_H = 74;

  const resize = () => {
    const rect = wrap.getBoundingClientRect();
    W = Math.max(280, Math.floor(rect.width));
    H = Math.max(420, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  let phase = 'ready'; // 'ready' | 'playing' | 'over'
  let rafId = null;
  let score = 0;
  let frame = 0;
  let groundX = 0;

  const potato = { x: 0, y: 0, vy: 0, r: 16 };
  let knives = [];

  const resetRound = () => {
    potato.x = Math.round(W * 0.28);
    potato.y = Math.round((H - GROUND_H) * 0.45);
    potato.vy = 0;
    knives = [];
    score = 0;
    frame = 0;
    scoreEl.textContent = '0';
  };
  resetRound();

  const spawnKnifePair = () => {
    const gap = Math.max(132, Math.min(156, (H - GROUND_H) * 0.26));
    const minTop = 76;
    const maxTop = Math.max(minTop + 40, H - GROUND_H - gap - 76);
    const topH = minTop + Math.random() * (maxTop - minTop);
    knives.push({
      x: W + 44,
      w: 50,
      topH,
      gap,
      passed: false,
    });
  };

  const flap = () => {
    if (phase === 'playing') {
      potato.vy = -6.7;
      sound.playFlap();
    }
  };

  const startGame = () => {
    resetRound();
    phase = 'playing';
    overlay.classList.add('hidden');
    flap();
  };

  const gameOver = () => {
    phase = 'over';
    sound.playSlice();
    if (score > (ctx.state.flappyBest ?? 14)) {
      ctx.state.flappyBest = score;
    }
    const curBest = ctx.state.flappyBest ?? 14;
    bestEl.textContent = `Record : ${curBest}`;
    titleEl.textContent = 'Coupée en frites !';
    descEl.textContent = score >= curBest && score > 0
      ? 'Nouveau record ! Tu as battu le score de Lucas !'
      : 'La patate n’a pas survécu aux couteaux…';
    finalScoreEl.textContent = String(score);
    finalBestEl.textContent = String(curBest);
    playBtn.textContent = 'Rejouer';
    overlay.classList.remove('hidden');
  };

  const drawKnife = (x, y, w, h, pointingDown) => {
    const handleH = Math.min(34, Math.max(18, h * 0.26));
    const bladeH = Math.max(10, h - handleH);

    c.save();
    if (pointingDown) {
      // Dark chef handle at top
      c.fillStyle = '#2b211b';
      c.fillRect(x + w * 0.22, y, w * 0.56, handleH);
      c.fillStyle = '#d4af37';
      c.beginPath();
      c.arc(x + w * 0.5, y + handleH * 0.35, 3, 0, Math.PI * 2);
      c.arc(x + w * 0.5, y + handleH * 0.72, 3, 0, Math.PI * 2);
      c.fill();
      // Bolster
      c.fillStyle = '#94a3b8';
      c.fillRect(x + w * 0.14, y + handleH - 3, w * 0.72, 6);
      // Shiny tapered steel blade pointing down
      const grad = c.createLinearGradient(x, 0, x + w, 0);
      grad.addColorStop(0, '#cbd5e1');
      grad.addColorStop(0.45, '#f8fafc');
      grad.addColorStop(1, '#94a3b8');
      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(x + 4, y + handleH + 3);
      c.lineTo(x + w - 4, y + handleH + 3);
      c.lineTo(x + w - 6, y + handleH + bladeH - 18);
      c.quadraticCurveTo(x + w * 0.65, y + h, x + w * 0.2, y + h);
      c.lineTo(x + 4, y + handleH + bladeH - 4);
      c.closePath();
      c.fill();
      c.strokeStyle = '#475569';
      c.lineWidth = 2;
      c.stroke();
      // Edge gleam
      c.strokeStyle = 'rgba(255,255,255,0.85)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + 11, y + handleH + 8);
      c.lineTo(x + 11, y + h - 10);
      c.stroke();
    } else {
      // Shiny steel blade pointing up
      const bladeTop = y;
      const handleTop = y + bladeH;
      const grad = c.createLinearGradient(x, 0, x + w, 0);
      grad.addColorStop(0, '#cbd5e1');
      grad.addColorStop(0.45, '#f8fafc');
      grad.addColorStop(1, '#94a3b8');
      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(x + w * 0.2, bladeTop);
      c.quadraticCurveTo(x + w * 0.65, bladeTop, x + w - 6, bladeTop + 18);
      c.lineTo(x + w - 4, handleTop - 3);
      c.lineTo(x + 4, handleTop - 3);
      c.lineTo(x + 4, bladeTop + 4);
      c.closePath();
      c.fill();
      c.strokeStyle = '#475569';
      c.lineWidth = 2;
      c.stroke();
      // Edge gleam
      c.strokeStyle = 'rgba(255,255,255,0.85)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + 11, bladeTop + 10);
      c.lineTo(x + 11, handleTop - 8);
      c.stroke();
      // Bolster & dark handle at bottom
      c.fillStyle = '#94a3b8';
      c.fillRect(x + w * 0.14, handleTop - 3, w * 0.72, 6);
      c.fillStyle = '#2b211b';
      c.fillRect(x + w * 0.22, handleTop + 3, w * 0.56, handleH);
      c.fillStyle = '#d4af37';
      c.beginPath();
      c.arc(x + w * 0.5, handleTop + handleH * 0.38, 3, 0, Math.PI * 2);
      c.arc(x + w * 0.5, handleTop + handleH * 0.74, 3, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  };

  const drawPotato = () => {
    const angle = Math.max(-0.5, Math.min(1.05, potato.vy * 0.085));
    c.save();
    c.translate(potato.x, potato.y);
    c.rotate(angle);

    // Potato body
    c.fillStyle = '#c98e4b';
    c.strokeStyle = '#6b4218';
    c.lineWidth = 2.6;
    c.beginPath();
    c.ellipse(0, 0, 21, 16, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Potato speckles
    c.fillStyle = '#9b642a';
    c.beginPath();
    c.arc(-10, -4, 2, 0, Math.PI * 2);
    c.arc(-6, 7, 1.8, 0, Math.PI * 2);
    c.arc(3, 9, 1.5, 0, Math.PI * 2);
    c.fill();

    // Little flapping wing
    const wingY = Math.sin(frame * 0.35) * 3;
    c.fillStyle = '#e7bb7c';
    c.strokeStyle = '#6b4218';
    c.lineWidth = 1.8;
    c.beginPath();
    c.ellipse(-8, 2 + wingY, 7, 4.2, -0.35, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Big expressive eyes
    c.fillStyle = '#fff';
    c.strokeStyle = '#1c1c1e';
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(6, -5, 5, 0, Math.PI * 2);
    c.arc(13.5, -5.5, 4.5, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    c.fillStyle = '#111';
    c.beginPath();
    c.arc(7.5, -5, 2, 0, Math.PI * 2);
    c.arc(15, -5.5, 1.9, 0, Math.PI * 2);
    c.fill();

    // Worried open mouth
    c.fillStyle = '#5a2412';
    c.beginPath();
    c.ellipse(10, 4.5, 3.6, 2.6, 0, 0, Math.PI * 2);
    c.fill();

    c.restore();
  };

  const loop = () => {
    frame += 1;
    // Kitchen sky background
    const sky = c.createLinearGradient(0, 0, 0, H - GROUND_H);
    sky.addColorStop(0, '#3db8c9');
    sky.addColorStop(1, '#a9edf2');
    c.fillStyle = sky;
    c.fillRect(0, 0, W, H - GROUND_H);

    // Subtle drifting clouds
    c.fillStyle = 'rgba(255,255,255,0.45)';
    for (let i = 0; i < 3; i++) {
      const cx = ((i * 150 - frame * 0.35) % (W + 120) + W + 120) % (W + 120) - 60;
      const cy = 70 + i * 55;
      c.beginPath();
      c.arc(cx, cy, 24, 0, Math.PI * 2);
      c.arc(cx + 22, cy - 6, 20, 0, Math.PI * 2);
      c.arc(cx + 42, cy, 18, 0, Math.PI * 2);
      c.fill();
    }

    if (phase === 'playing') {
      potato.vy += 0.34;
      potato.y += potato.vy;
      groundX = (groundX - 2.7) % 36;

      if (frame % 92 === 1) spawnKnifePair();

      for (let i = knives.length - 1; i >= 0; i--) {
        const k = knives[i];
        k.x -= 2.7;

        if (!k.passed && k.x + k.w < potato.x) {
          k.passed = true;
          score += 1;
          scoreEl.textContent = String(score);
          sound.playScore();
        }

        // Collision check (slightly forgiving radius)
        const hitR = 13;
        const inX = potato.x + hitR > k.x + 6 && potato.x - hitR < k.x + k.w - 6;
        if (inX && (potato.y - hitR < k.topH || potato.y + hitR > k.topH + k.gap)) {
          gameOver();
        }

        if (k.x + k.w < -20) knives.splice(i, 1);
      }

      if (potato.y + 14 >= H - GROUND_H || potato.y - 14 <= 0) {
        potato.y = Math.min(H - GROUND_H - 14, Math.max(14, potato.y));
        gameOver();
      }
    } else if (phase === 'ready') {
      potato.y = (H - GROUND_H) * 0.46 + Math.sin(frame * 0.08) * 7;
      groundX = (groundX - 1.4) % 36;
    }

    // Draw knife pairs
    knives.forEach((k) => {
      drawKnife(k.x, 0, k.w, k.topH, true);
      const bottomY = k.topH + k.gap;
      drawKnife(k.x, bottomY, k.w, H - GROUND_H - bottomY, false);
    });

    // Draw wooden cutting-board counter ground
    c.fillStyle = '#c89b62';
    c.fillRect(0, H - GROUND_H, W, GROUND_H);
    c.fillStyle = '#9c6e3b';
    c.fillRect(0, H - GROUND_H, W, 8);
    c.fillStyle = 'rgba(92,56,22,0.22)';
    for (let gx = groundX; gx < W + 36; gx += 36) {
      c.fillRect(gx, H - GROUND_H + 14, 18, 5);
      c.fillRect(gx + 10, H - GROUND_H + 34, 22, 5);
    }

    drawPotato();
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  const onPointerDown = (e) => {
    if (e.target.closest('button')) return;
    flap();
  };
  const onKeyDown = (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
      e.preventDefault();
      if (phase === 'playing') flap();
      else startGame();
    }
  };

  wrap.addEventListener('pointerdown', onPointerDown);
  playBtn.addEventListener('click', startGame);
  window.addEventListener('keydown', onKeyDown);

  ctx.setAppCleanup(() => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
  });
}

/* ==================== 15. PATATE BOCAL (TikTok Potato Merge + Voices) ==================== */
const PATATE_TIERS = [
  { name: 'La Patate Pas Douce', r: 15, pts: 2, color: '#e8a245', stroke: '#87490a' },
  { name: 'La Patate Artiner', r: 20, pts: 4, color: '#f3a435', stroke: '#8f4d06' },
  { name: 'La Super Patate', r: 25, pts: 8, color: '#f2b13c', stroke: '#8e4e08' },
  { name: 'La Patate de Monsieur Patate', r: 31, pts: 16, color: '#d48d46', stroke: '#7c4412' },
  { name: 'La Pas Patate', r: 37, pts: 32, color: '#ef3340', stroke: '#8b1019' },
  { name: 'La Patate Dans Ta Gueule', r: 44, pts: 64, color: '#e88b2e', stroke: '#7a250a' },
  { name: 'La Patate qui en réalité était une frite depuis le début', r: 51, pts: 128, color: '#f6c343', stroke: '#9a6006' },
  { name: 'LA GIGA PATATE ENORMISSIIIIIME', r: 60, pts: 256, color: '#ffd24c', stroke: '#b86b00' },
];

function drawBocalPotato(c, tier, r, animT = 0) {
  const def = PATATE_TIERS[tier] || PATATE_TIERS[0];
  c.save();

  // Flowing red superhero cape behind Tier 2 (La Super Patate)
  if (tier === 2) {
    c.fillStyle = '#dc2626';
    c.beginPath();
    c.moveTo(-r * 0.72, -r * 0.2);
    c.quadraticCurveTo(-r * 1.25, r * 0.25, -r * 0.92, r * 0.95);
    c.lineTo(r * 0.85, r * 0.95);
    c.quadraticCurveTo(r * 1.15, r * 0.25, r * 0.72, -r * 0.2);
    c.closePath();
    c.fill();
  }

  // Pink side ears behind Tier 3 (La Patate de Monsieur Patate)
  if (tier === 3) {
    c.fillStyle = '#f9a8d4';
    c.strokeStyle = '#be185d';
    c.lineWidth = 1.6;
    c.beginPath();
    c.ellipse(-r * 0.96, 0, r * 0.22, r * 0.28, -0.2, 0, Math.PI * 2);
    c.ellipse(r * 0.96, 0, r * 0.22, r * 0.28, 0.2, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  }

  // Cosmic golden glow for final tier (LA GIGA PATATE ENORMISSIIIIIME)
  if (tier === 7) {
    c.shadowColor = '#ffe066';
    c.shadowBlur = 22;
  }

  // Body shape: Tier 4 ("La Pas Patate") is a shiny round RED TOMATO pretending to be a potato!
  const grad = c.createRadialGradient(-r * 0.28, -r * 0.28, r * 0.15, 0, 0, r * 1.12);
  if (tier === 4) {
    grad.addColorStop(0, '#ff8086');
    grad.addColorStop(0.55, '#ef233c');
    grad.addColorStop(1, '#990f1d');
  } else {
    grad.addColorStop(0, tier === 7 ? '#fff5ad' : '#ffd278');
    grad.addColorStop(0.55, def.color);
    grad.addColorStop(1, def.stroke);
  }

  c.fillStyle = grad;
  c.strokeStyle = def.stroke;
  c.lineWidth = Math.max(1.5, r * 0.065);
  c.beginPath();
  if (tier === 4) {
    c.ellipse(0, r * 0.04, r * 0.98, r * 0.9, 0, 0, Math.PI * 2);
  } else {
    const bumps = 14;
    for (let i = 0; i <= bumps; i++) {
      const a = (i / bumps) * Math.PI * 2;
      const wobble = 1 + 0.065 * Math.sin(a * 3 + tier * 1.7) + 0.045 * Math.cos(a * 2 - tier);
      const px = Math.cos(a) * r * wobble;
      const py = Math.sin(a) * r * (0.94 * wobble);
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
  }
  c.closePath();
  c.fill();
  c.shadowBlur = 0;
  c.stroke();

  // Potato speckles (not on the tomato impostor!)
  if (tier !== 4) {
    c.fillStyle = 'rgba(128, 62, 10, 0.32)';
    [
      [-0.52, 0.28, 0.11],
      [0.54, 0.34, 0.09],
      [-0.44, -0.42, 0.08],
      [0.48, -0.35, 0.09],
    ].forEach(([sx, sy, sr]) => {
      c.beginPath();
      c.arc(sx * r, sy * r, sr * r, 0, Math.PI * 2);
      c.fill();
    });
  }

  const eyeY = -r * 0.08;
  const eyeDX = r * 0.27;

  if (tier === 0) {
    // 0: La Patate Pas Douce (tiny grumpy frowning potato with furrowed brows!)
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-eyeDX, eyeY + r * 0.04, r * 0.17, 0, Math.PI * 2);
    c.arc(eyeDX, eyeY + r * 0.04, r * 0.17, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#18181b';
    c.beginPath();
    c.arc(-eyeDX + r * 0.03, eyeY + r * 0.04, r * 0.09, 0, Math.PI * 2);
    c.arc(eyeDX - r * 0.03, eyeY + r * 0.04, r * 0.09, 0, Math.PI * 2);
    c.fill();
    // Grumpy V eyebrows
    c.strokeStyle = '#3b1905';
    c.lineWidth = Math.max(1.8, r * 0.11);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-eyeDX - r * 0.16, eyeY - r * 0.18);
    c.lineTo(-r * 0.04, eyeY - r * 0.04);
    c.moveTo(eyeDX + r * 0.16, eyeY - r * 0.18);
    c.lineTo(r * 0.04, eyeY - r * 0.04);
    c.stroke();
    // Grumpy frown
    c.beginPath();
    c.arc(0, r * 0.42, r * 0.18, 1.15 * Math.PI, 1.85 * Math.PI);
    c.stroke();
  } else if (tier === 1) {
    // 1: La Patate Artiner (goofy tongue + melting butter pat on head!)
    c.fillStyle = '#fff59d';
    c.strokeStyle = '#c9a227';
    c.lineWidth = 1.2;
    c.fillRect(-r * 0.24, -r * 0.96, r * 0.48, r * 0.34);
    c.strokeRect(-r * 0.24, -r * 0.96, r * 0.48, r * 0.34);

    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-eyeDX, eyeY, r * 0.18, 0, Math.PI * 2);
    c.arc(eyeDX, eyeY, r * 0.18, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX + r * 0.04, eyeY, r * 0.09, 0, Math.PI * 2);
    c.arc(eyeDX - r * 0.04, eyeY, r * 0.09, 0, Math.PI * 2);
    c.fill();
    // Sticking-out red tongue
    c.fillStyle = '#ff3b5c';
    c.beginPath();
    c.ellipse(r * 0.08, r * 0.34, r * 0.16, r * 0.22, 0.18, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#5a1a10';
    c.lineWidth = Math.max(1.4, r * 0.07);
    c.beginPath();
    c.moveTo(-r * 0.26, r * 0.2);
    c.quadraticCurveTo(0, r * 0.3, r * 0.26, r * 0.18);
    c.stroke();
  } else if (tier === 2) {
    // 2: La Super Patate (blue superhero domino mask + heroic smile + golden badge!)
    c.fillStyle = '#1d4ed8';
    c.beginPath();
    c.roundRect(-r * 0.72, eyeY - r * 0.2, r * 1.44, r * 0.38, r * 0.16);
    c.fill();

    c.fillStyle = '#fff';
    c.beginPath();
    c.ellipse(-eyeDX, eyeY, r * 0.18, r * 0.13, -0.12, 0, Math.PI * 2);
    c.ellipse(eyeDX, eyeY, r * 0.18, r * 0.13, 0.12, 0, Math.PI * 2);
    c.fill();

    // Heroic bright white smile
    c.fillStyle = '#fff';
    c.strokeStyle = '#4a1d06';
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(0, r * 0.22, r * 0.26, 0.08 * Math.PI, 0.92 * Math.PI);
    c.closePath();
    c.fill();
    c.stroke();

    // Mini diamond "P" crest on belly
    c.fillStyle = '#facc15';
    c.strokeStyle = '#dc2626';
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(0, r * 0.54);
    c.lineTo(r * 0.2, r * 0.7);
    c.lineTo(0, r * 0.86);
    c.lineTo(-r * 0.2, r * 0.7);
    c.closePath();
    c.fill();
    c.stroke();
  } else if (tier === 3) {
    // 3: La Patate de Monsieur Patate (black bowler hat, big pink nose, huge brown mustache!)
    // Bowler hat
    c.fillStyle = '#18181b';
    c.beginPath();
    c.arc(0, -r * 0.62, r * 0.52, Math.PI, 0);
    c.fill();
    c.fillRect(-r * 0.76, -r * 0.68, r * 1.52, r * 0.16);
    c.fillStyle = '#ef4444';
    c.fillRect(-r * 0.5, -r * 0.74, r * 1.0, r * 0.08);

    // Classic Mr. Potato eyes
    c.fillStyle = '#fff';
    c.strokeStyle = '#111';
    c.lineWidth = 1.4;
    c.beginPath();
    c.ellipse(-eyeDX * 0.9, eyeY - r * 0.04, r * 0.18, r * 0.22, 0, 0, Math.PI * 2);
    c.ellipse(eyeDX * 0.9, eyeY - r * 0.04, r * 0.18, r * 0.22, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX * 0.9, eyeY - r * 0.02, r * 0.08, 0, Math.PI * 2);
    c.arc(eyeDX * 0.9, eyeY - r * 0.02, r * 0.08, 0, Math.PI * 2);
    c.fill();

    // Huge brown bushy mustache
    c.fillStyle = '#4a2511';
    c.beginPath();
    c.ellipse(-r * 0.24, r * 0.34, r * 0.3, r * 0.16, -0.25, 0, Math.PI * 2);
    c.ellipse(r * 0.24, r * 0.34, r * 0.3, r * 0.16, 0.25, 0, Math.PI * 2);
    c.fill();

    // Iconic big bulbous pink-red nose on top of mustache
    c.fillStyle = '#fb7185';
    c.strokeStyle = '#9f1239';
    c.lineWidth = 1.5;
    c.beginPath();
    c.ellipse(0, r * 0.16, r * 0.24, r * 0.18, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  } else if (tier === 4) {
    // 4: La Pas Patate (a bright RED TOMATO with green leafy stem & guilty sideways eyes!)
    c.fillStyle = '#22c55e';
    c.strokeStyle = '#14532d';
    c.lineWidth = 1.4;
    for (let i = -2; i <= 2; i++) {
      c.save();
      c.translate(0, -r * 0.78);
      c.rotate(i * 0.45);
      c.beginPath();
      c.ellipse(0, -r * 0.14, r * 0.1, r * 0.28, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.restore();
    }
    // Guilty side-eye pupils + nervous sweat drop
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-eyeDX, eyeY, r * 0.2, 0, Math.PI * 2);
    c.arc(eyeDX, eyeY, r * 0.2, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX + r * 0.08, eyeY, r * 0.09, 0, Math.PI * 2);
    c.arc(eyeDX + r * 0.08, eyeY, r * 0.09, 0, Math.PI * 2);
    c.fill();
    // Sweat drop
    c.fillStyle = '#38bdf8';
    c.beginPath();
    c.moveTo(r * 0.58, -r * 0.38);
    c.quadraticCurveTo(r * 0.72, -r * 0.1, r * 0.58, -r * 0.08);
    c.quadraticCurveTo(r * 0.44, -r * 0.1, r * 0.58, -r * 0.38);
    c.fill();
    // Awkward straight nervous mouth
    c.strokeStyle = '#450a0a';
    c.lineWidth = Math.max(2, r * 0.065);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-r * 0.22, r * 0.32);
    c.lineTo(r * 0.22, r * 0.28);
    c.stroke();
  } else if (tier === 5) {
    // 5: La Patate Dans Ta Gueule (red martial headband + furious eyebrows + gritted teeth!)
    c.fillStyle = '#dc2626';
    c.fillRect(-r * 0.88, -r * 0.56, r * 1.76, r * 0.24);
    c.beginPath();
    c.moveTo(r * 0.82, -r * 0.44);
    c.lineTo(r * 1.15, -r * 0.62);
    c.lineTo(r * 1.05, -r * 0.28);
    c.closePath();
    c.fill();

    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-eyeDX, eyeY + r * 0.05, r * 0.17, 0, Math.PI * 2);
    c.arc(eyeDX, eyeY + r * 0.05, r * 0.17, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX + r * 0.03, eyeY + r * 0.05, r * 0.08, 0, Math.PI * 2);
    c.arc(eyeDX - r * 0.03, eyeY + r * 0.05, r * 0.08, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = '#1c1917';
    c.lineWidth = Math.max(2.6, r * 0.09);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-eyeDX - r * 0.2, eyeY - r * 0.18);
    c.lineTo(-r * 0.05, eyeY - r * 0.02);
    c.moveTo(eyeDX + r * 0.2, eyeY - r * 0.18);
    c.lineTo(r * 0.05, eyeY - r * 0.02);
    c.stroke();

    c.fillStyle = '#fff';
    c.strokeStyle = '#29150c';
    c.lineWidth = 1.6;
    c.beginPath();
    c.roundRect(-r * 0.3, r * 0.22, r * 0.6, r * 0.22, 4);
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(-r * 0.1, r * 0.22); c.lineTo(-r * 0.1, r * 0.44);
    c.moveTo(r * 0.1, r * 0.22); c.lineTo(r * 0.1, r * 0.44);
    c.stroke();
  } else if (tier === 6) {
    // 6: La Patate qui en réalité était une frite depuis le début!
    // Golden crispy French fries bursting out of a ripped red fry-carton top!
    const fries = [
      [-0.42, -1.06, -0.18],
      [-0.14, -1.16, -0.05],
      [0.14, -1.14, 0.08],
      [0.42, -1.02, 0.22],
    ];
    fries.forEach(([fx, fy, rot]) => {
      c.save();
      c.translate(fx * r, -r * 0.38);
      c.rotate(rot);
      c.fillStyle = '#fde047';
      c.strokeStyle = '#ca8a04';
      c.lineWidth = 1.5;
      c.beginPath();
      c.roundRect(-r * 0.11, fy * r + r * 0.38, r * 0.22, r * 0.66, 3);
      c.fill();
      c.stroke();
      c.restore();
    });

    // Red Mc-style fry carton collar wrapping the upper potato disguise
    c.fillStyle = '#dc2626';
    c.strokeStyle = '#7f1d1d';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-r * 0.72, -r * 0.56);
    c.quadraticCurveTo(0, -r * 0.32, r * 0.72, -r * 0.56);
    c.lineTo(r * 0.6, -r * 0.18);
    c.quadraticCurveTo(0, -r * 0.02, -r * 0.6, -r * 0.18);
    c.closePath();
    c.fill();
    c.stroke();

    // Shocked plot-twist O_O eyes + open gasp mouth
    c.fillStyle = '#fff';
    c.strokeStyle = '#111';
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(-eyeDX, r * 0.08, r * 0.2, 0, Math.PI * 2);
    c.arc(eyeDX, r * 0.08, r * 0.2, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX, r * 0.08, r * 0.07, 0, Math.PI * 2);
    c.arc(eyeDX, r * 0.08, r * 0.07, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#5a1a10';
    c.beginPath();
    c.ellipse(0, r * 0.44, r * 0.16, r * 0.2, 0, 0, Math.PI * 2);
    c.fill();
  } else {
    // 7: LA GIGA PATATE ENORMISSIIIIIME (giant golden king crown + cool shades + rainbow energy!)
    c.fillStyle = '#ffd700';
    c.strokeStyle = '#a16207';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-r * 0.54, -r * 0.64);
    c.lineTo(-r * 0.64, -r * 1.18);
    c.lineTo(-r * 0.22, -r * 0.88);
    c.lineTo(0, -r * 1.28);
    c.lineTo(r * 0.22, -r * 0.88);
    c.lineTo(r * 0.64, -r * 1.18);
    c.lineTo(r * 0.54, -r * 0.64);
    c.closePath();
    c.fill();
    c.stroke();

    // Cool sunglasses
    c.fillStyle = '#09090b';
    c.fillRect(-r * 0.62, eyeY - r * 0.15, r * 0.52, r * 0.3);
    c.fillRect(r * 0.1, eyeY - r * 0.15, r * 0.52, r * 0.3);
    c.fillRect(-r * 0.12, eyeY - r * 0.08, r * 0.24, r * 0.08);
    c.strokeStyle = 'rgba(255,255,255,0.65)';
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-r * 0.52, eyeY + r * 0.07); c.lineTo(-r * 0.32, eyeY - r * 0.08);
    c.moveTo(r * 0.2, eyeY + r * 0.07); c.lineTo(r * 0.4, eyeY - r * 0.08);
    c.stroke();

    // Confident mega grin
    c.fillStyle = '#fff';
    c.strokeStyle = '#4a1d06';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(0, r * 0.18, r * 0.34, 0.1 * Math.PI, 0.9 * Math.PI);
    c.closePath();
    c.fill();
    c.stroke();

    // Orbiting twin golden stars
    for (let k = 0; k < 2; k++) {
      const sa = animT * 0.055 + k * Math.PI;
      c.fillStyle = k === 0 ? '#fff59d' : '#00f0ff';
      c.beginPath();
      c.arc(Math.cos(sa) * r * 1.06, Math.sin(sa) * r * 1.06, 4.2, 0, Math.PI * 2);
      c.fill();
    }
  }

  c.restore();
}

function renderPatateBocalApp(container, ctx) {
  const best = ctx.state.patateBocalBest ?? 124;

  container.innerHTML = `
    <div class="pb-wrap" id="pb-wrap">
      <div class="pb-topbar">
        <span class="pb-pill" id="pb-best-pill">Record : ${best}</span>
        <button class="pb-reset-btn" id="pb-reset-btn" title="Recommencer">↺</button>
      </div>
      <div class="pb-announce" id="pb-announce"></div>
      <div class="pb-canvas-wrap" id="pb-canvas-wrap">
        <canvas class="pb-canvas" id="pb-canvas"></canvas>
      </div>
      <div class="pb-bottom">
        <div class="pb-score-line">SCORE: <span id="pb-score">0</span></div>
        <div class="pb-evo-bar" id="pb-evo-bar"></div>
      </div>
      <div class="pb-gameover hidden" id="pb-gameover">
        <div class="pb-gameover-card">
          <h2>Bocal débordé ! 🥔</h2>
          <p id="pb-go-text">Score final : 0</p>
          <button class="fp-play-btn" id="pb-retry-btn">Rejouer</button>
        </div>
      </div>
    </div>
  `;

  const wrap = container.querySelector('#pb-wrap');
  const canvasWrap = container.querySelector('#pb-canvas-wrap');
  const canvas = container.querySelector('#pb-canvas');
  const c = canvas.getContext('2d');
  const scoreEl = container.querySelector('#pb-score');
  const bestPill = container.querySelector('#pb-best-pill');
  const announceEl = container.querySelector('#pb-announce');
  const evoBar = container.querySelector('#pb-evo-bar');
  const goOverlay = container.querySelector('#pb-gameover');
  const goText = container.querySelector('#pb-go-text');
  const retryBtn = container.querySelector('#pb-retry-btn');
  const resetBtn = container.querySelector('#pb-reset-btn');

  let W = 360;
  let H = 560;
  let cx = 180;
  let cy = 360;
  let jarR = 148;
  let neckHalfW = 54;
  let neckBottomY = 222;
  let neckTopY = 24;
  let dangerY = 120;

  const resize = () => {
    const rect = canvasWrap.getBoundingClientRect();
    W = Math.max(280, Math.floor(rect.width));
    H = Math.max(380, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    cx = W / 2;
    jarR = Math.min(W * 0.43, H * 0.34);
    cy = H - jarR - 14;
    neckHalfW = jarR * 0.37;
    neckBottomY = cy - Math.sqrt(Math.max(1, jarR * jarR - neckHalfW * neckHalfW));
    neckTopY = 8;
    dangerY = neckBottomY - 34;
  };
  resize();

  let bodies = [];
  let particles = [];
  let rings = [];
  let unlocked = new Set([0]);
  let score = 0;
  let aimX = cx;
  let nextTier = 0;
  let dropCooldown = 0;
  let frame = 0;
  let shakeMag = 0;
  let dangerFrames = 0;
  let isOver = false;
  let announceTimer = null;
  let firstDropDone = false;
  let rafId = null;

  const showAnnouncement = (text, isNew = false) => {
    clearTimeout(announceTimer);
    announceEl.textContent = isNew ? `NOUVEAU : ${text}` : text;
    announceEl.classList.remove('show');
    void announceEl.offsetWidth;
    announceEl.classList.add('show');
    announceTimer = setTimeout(() => {
      announceEl.classList.remove('show');
    }, 2200);
  };

  const renderEvoBar = () => {
    evoBar.innerHTML = '';
    PATATE_TIERS.forEach((t, idx) => {
      const slot = document.createElement('div');
      slot.className = `pb-evo-slot ${unlocked.has(idx) ? 'unlocked' : ''}`;
      slot.title = unlocked.has(idx) ? `${t.name} (cliquer pour écouter la voix)` : 'Patate mystère';
      if (unlocked.has(idx)) {
        slot.style.cursor = 'pointer';
        const mini = document.createElement('canvas');
        mini.width = 60;
        mini.height = 60;
        const mc = mini.getContext('2d');
        mc.translate(30, 32);
        drawBocalPotato(mc, idx, 21, 0);
        slot.appendChild(mini);
        slot.addEventListener('click', (e) => {
          e.stopPropagation();
          sound.playPatateVoice(idx, true);
          showAnnouncement(t.name, false);
        });
      } else {
        slot.textContent = '?';
      }
      evoBar.appendChild(slot);
    });
  };

  const resetGame = () => {
    bodies = [];
    particles = [];
    rings = [];
    unlocked = new Set([0]);
    score = 0;
    nextTier = 0;
    aimX = cx;
    dropCooldown = 0;
    dangerFrames = 0;
    shakeMag = 0;
    isOver = false;
    firstDropDone = false;
    scoreEl.textContent = '0';
    goOverlay.classList.add('hidden');
    announceEl.classList.remove('show');
    renderEvoBar();
  };
  resetGame();

  const pickNextTier = () => {
    const maxDrop = unlocked.size >= 4 ? 3 : unlocked.size >= 2 ? 2 : 1;
    const r = Math.random();
    if (maxDrop === 1) return r < 0.72 ? 0 : 1;
    if (maxDrop === 2) return r < 0.5 ? 0 : r < 0.85 ? 1 : 2;
    return r < 0.42 ? 0 : r < 0.72 ? 1 : r < 0.92 ? 2 : 3;
  };

  const spawnBurst = (x, y, color, count = 16) => {
    rings.push({ x, y, r: 8, maxR: 58, alpha: 0.9, color });
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 1.8 + Math.random() * 3.8;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 1.2,
        r: 2.5 + Math.random() * 3.5,
        life: 1,
        color: ['#00f0ff', '#39ff14', '#ffe600', '#ff2a85', color][i % 5],
      });
    }
  };

  const clampAimX = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    const localX = clientX - rect.left;
    const pr = PATATE_TIERS[nextTier].r;
    const minX = cx - neckHalfW + pr + 4;
    const maxX = cx + neckHalfW - pr - 4;
    aimX = Math.max(minX, Math.min(maxX, localX));
  };

  const dropPotato = () => {
    if (isOver || dropCooldown > 0) return;
    sound.ensureContext();
    const tier = nextTier;
    const pr = PATATE_TIERS[tier].r;
    const minX = cx - neckHalfW + pr + 4;
    const maxX = cx + neckHalfW - pr - 4;
    const spawnX = Math.max(minX, Math.min(maxX, aimX)) + (Math.random() - 0.5) * 1.5;

    bodies.push({
      id: Date.now() + Math.random(),
      tier,
      r: pr,
      x: spawnX,
      y: Math.max(neckTopY + pr + 10, neckBottomY - 62),
      vx: (Math.random() - 0.5) * 0.4,
      vy: 1.2,
      angle: (Math.random() - 0.5) * 0.3,
      omega: (Math.random() - 0.5) * 0.04,
      age: 0,
      scale: 1,
    });

    sound.playPatateDrop();
    if (!firstDropDone) {
      firstDropDone = true;
      sound.playPatateVoice(0);
      showAnnouncement(PATATE_TIERS[0].name, true);
    }

    dropCooldown = 24;
    nextTier = pickNextTier();
  };

  const stepPhysics = () => {
    const substeps = 5;
    const gravity = 0.42 / substeps;
    const lipLeftX = cx - neckHalfW;
    const lipRightX = cx + neckHalfW;
    const lipY = neckBottomY;
    const maxBounceSpeed = 8.6;
    const minWallBounce = 3.8;

    for (let s = 0; s < substeps; s++) {
      // Integrate motion (zero damping so potatoes bounce infinitely around the jar!)
      for (const b of bodies) {
        b.vy += gravity * 0.45;
        b.x += b.vx / substeps;
        b.y += b.vy / substeps;
        b.angle += b.omega / substeps;
        // Mark potato as inside circular jar once it drops past the neck lip
        if (!b.enteredJar && b.y > lipY + b.r * 0.65) {
          b.enteredJar = true;
          if (Math.abs(b.vx) < 1.2) {
            b.vx += (Math.random() < 0.5 ? -1 : 1) * (1.8 + Math.random() * 1.6);
          }
        }
        // Keep velocity bounded so infinite bouncing stays lively & readable
        const spd = Math.hypot(b.vx, b.vy);
        if (spd > maxBounceSpeed) {
          b.vx = (b.vx / spd) * maxBounceSpeed;
          b.vy = (b.vy / spd) * maxBounceSpeed;
        }
      }

      // Jar & Neck boundary collisions — INFINITE ELASTIC BOUNCE OFF EVERY WALL!
      for (const b of bodies) {
        if (!b.enteredJar && b.y < lipY) {
          // Inside neck: elastic bounce off vertical white walls
          if (b.x - b.r < lipLeftX) {
            b.x = lipLeftX + b.r;
            if (b.vx < 0) b.vx = Math.max(-b.vx, 2.2);
          }
          if (b.x + b.r > lipRightX) {
            b.x = lipRightX - b.r;
            if (b.vx > 0) b.vx = -Math.max(b.vx, 2.2);
          }
        } else {
          // Inside round rainbow jar: once inside, bounce off ALL 360° of the jar wall infinitely!
          const dx = b.x - cx;
          const dy = b.y - cy;
          const dist = Math.hypot(dx, dy);
          const maxDist = jarR - b.r - 2;
          if (dist > maxDist && dist > 0.001) {
            const inOpening = !b.enteredJar && b.y < cy && Math.abs(dx) < neckHalfW - b.r * 0.35;
            if (!inOpening) {
              const nx = dx / dist;
              const ny = dy / dist;
              b.x = cx + nx * maxDist;
              b.y = cy + ny * maxDist;
              const vn = b.vx * nx + b.vy * ny;
              if (vn > 0) {
                if (vn > 3.6 && s === 0 && Math.random() < 0.35) sound.playPatateBounce(vn);
                const bounceVn = Math.max(vn, minWallBounce);
                b.vx -= (vn + bounceVn) * nx;
                b.vy -= (vn + bounceVn) * ny;
                // Keep a little tangential energy so it never bounces straight up-down forever in one spot
                const tx = -ny;
                const ty = nx;
                const vt = b.vx * tx + b.vy * ty;
                if (Math.abs(vt) < 1.1) {
                  const kick = (Math.random() < 0.5 ? -1 : 1) * 1.4;
                  b.vx += tx * kick;
                  b.vy += ty * kick;
                }
                b.omega = Math.max(-0.18, Math.min(0.18, b.omega + (b.vx * ny - b.vy * nx) * 0.005));
              }
            }
          }
        }

        // Smooth elastic collision with the 2 lip corners while entering
        if (!b.enteredJar) {
          [lipLeftX, lipRightX].forEach((lx) => {
            const dx = b.x - lx;
            const dy = b.y - lipY;
            const dist = Math.hypot(dx, dy);
            if (dist < b.r + 2 && dist > 0.001) {
              const nx = dx / dist;
              const ny = dy / dist;
              b.x = lx + nx * (b.r + 2);
              b.y = lipY + ny * (b.r + 2);
              const vn = b.vx * nx + b.vy * ny;
              if (vn < 0) {
                b.vx -= 1.85 * vn * nx;
                b.vy -= 1.85 * vn * ny;
              }
            }
          });
        }
      }

      // Circle-circle collisions & merges
      const toRemove = new Set();
      const toAdd = [];

      for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i];
        if (toRemove.has(a.id)) continue;
        for (let j = i + 1; j < bodies.length; j++) {
          const b = bodies[j];
          if (toRemove.has(b.id)) continue;

          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          const minDist = a.r + b.r;

          if (dist < minDist) {
            // Merge if same tier and below max tier!
            if (a.tier === b.tier && a.tier < PATATE_TIERS.length - 1) {
              toRemove.add(a.id);
              toRemove.add(b.id);
              const newTier = a.tier + 1;
              const def = PATATE_TIERS[newTier];
              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2;
              toAdd.push({
                id: Date.now() + Math.random(),
                tier: newTier,
                r: def.r,
                x: mx,
                y: my,
                vx: (a.vx + b.vx) * 0.55 + (Math.random() - 0.5) * 3.5,
                vy: Math.min((a.vy + b.vy) * 0.55, -3.6),
                angle: 0,
                omega: (Math.random() - 0.5) * 0.1,
                age: 0,
                scale: 0.45,
                enteredJar: true,
              });

              score += def.pts;
              scoreEl.textContent = String(score);
              if (score > (ctx.state.patateBocalBest ?? 124)) {
                ctx.state.patateBocalBest = score;
                bestPill.textContent = `Record : ${score}`;
              }

              const isNew = !unlocked.has(newTier);
              if (isNew) {
                unlocked.add(newTier);
                renderEvoBar();
              }

              shakeMag = Math.min(10, 3 + newTier * 1.1);
              spawnBurst(mx, my, def.color, 12 + newTier * 3);
              sound.playPatateMerge(newTier);
              const voicePlayed = sound.playPatateVoice(newTier, false);
              if (voicePlayed || isNew) {
                showAnnouncement(def.name, isNew);
              }
              break;
            }

            // Solid elastic collision
            const safeDist = dist || 0.01;
            const nx = dx / safeDist;
            const ny = dy / safeDist;
            const overlap = minDist - safeDist;
            const totalMass = a.r * a.r + b.r * b.r;
            const ratioA = (b.r * b.r) / totalMass;
            const ratioB = (a.r * a.r) / totalMass;

            a.x -= nx * overlap * ratioA;
            a.y -= ny * overlap * ratioA;
            b.x += nx * overlap * ratioB;
            b.y += ny * overlap * ratioB;

            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const vn = rvx * nx + rvy * ny;
            if (vn < 0) {
              if (-vn > 3.5 && s === 0 && Math.random() < 0.4) sound.playPatateBounce(-vn);
              const restitution = 0.96;
              const imp = -(1 + restitution) * vn;
              a.vx -= imp * ratioA * nx;
              a.vy -= imp * ratioA * ny;
              b.vx += imp * ratioB * nx;
              b.vy += imp * ratioB * ny;
              a.omega += (rvx * ny - rvy * nx) * 0.003;
              b.omega -= (rvx * ny - rvy * nx) * 0.003;
            }
          }
        }
      }

      if (toRemove.size > 0) {
        bodies = bodies.filter((b) => !toRemove.has(b.id));
        bodies.push(...toAdd);
      }
    }

    // Age & pop-in scale animation + overflow check
    let anyDanger = false;
    for (const b of bodies) {
      b.age += 1;
      if (b.scale < 1) b.scale = Math.min(1, b.scale + 0.12);
      if (b.age > 55 && b.y - b.r < dangerY) {
        anyDanger = true;
      }
    }

    if (anyDanger) {
      dangerFrames += 1;
      if (dangerFrames > 140) {
        isOver = true;
        sound.playPatateGameOver();
        const maxTier = Math.max(...Array.from(unlocked));
        goText.textContent = `Score : ${score} • Meilleure patate : ${PATATE_TIERS[maxTier].name}`;
        goOverlay.classList.remove('hidden');
      }
    } else {
      dangerFrames = Math.max(0, dangerFrames - 3);
    }
  };

  const drawNeonFlask = () => {
    const openAngle = Math.asin(Math.min(0.95, neckHalfW / jarR));
    const startA = -Math.PI / 2 + openAngle;
    const endA = Math.PI * 1.5 - openAngle;

    // Draw rainbow neon circular body in smooth colored segments
    const segs = 72;
    c.save();
    c.lineWidth = 5;
    c.lineCap = 'round';
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs;
      const t1 = (i + 1.15) / segs;
      const a0 = startA + (endA - startA) * t0;
      const a1 = startA + (endA - startA) * Math.min(1, t1);
      // Purple right -> magenta -> yellow bottom -> lime green left -> cyan top-left (like screenshot!)
      const hue = (275 - t0 * 260 + 360) % 360;
      const col = `hsl(${hue}, 100%, 56%)`;
      c.strokeStyle = col;
      c.shadowColor = col;
      c.shadowBlur = 12;
      c.beginPath();
      c.arc(cx, cy, jarR, a0, a1);
      c.stroke();
    }

    // Crisp glowing white vertical neck lines
    c.strokeStyle = '#ffffff';
    c.shadowColor = 'rgba(255, 255, 255, 0.75)';
    c.shadowBlur = 10;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(cx - neckHalfW, neckTopY);
    c.lineTo(cx - neckHalfW, neckBottomY + 2);
    c.moveTo(cx + neckHalfW, neckTopY);
    c.lineTo(cx + neckHalfW, neckBottomY + 2);
    c.stroke();
    c.restore();

    // Pulsing red overflow warning line when potatoes get close
    if (dangerFrames > 15) {
      c.save();
      c.strokeStyle = `rgba(255, 59, 48, ${0.35 + 0.45 * Math.sin(frame * 0.25)})`;
      c.setLineDash([6, 6]);
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(cx - neckHalfW + 4, dangerY);
      c.lineTo(cx + neckHalfW - 4, dangerY);
      c.stroke();
      c.restore();
    }
  };

  const loop = () => {
    frame += 1;
    if (dropCooldown > 0) dropCooldown -= 1;
    if (!isOver) stepPhysics();

    c.fillStyle = '#000000';
    c.fillRect(0, 0, W, H);

    c.save();
    if (shakeMag > 0.2) {
      c.translate((Math.random() - 0.5) * shakeMag, (Math.random() - 0.5) * shakeMag);
      shakeMag *= 0.84;
    }

    // Drop preview potato & vertical guide inside neck
    if (!isOver && dropCooldown <= 4) {
      const pr = PATATE_TIERS[nextTier].r;
      const clampedX = Math.max(cx - neckHalfW + pr + 4, Math.min(cx + neckHalfW - pr - 4, aimX));
      const previewY = Math.max(neckTopY + pr + 10, neckBottomY - 62);
      c.save();
      c.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      c.setLineDash([4, 6]);
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(clampedX, previewY + pr);
      c.lineTo(clampedX, cy + jarR - 10);
      c.stroke();
      c.restore();

      c.save();
      c.translate(clampedX, previewY);
      drawBocalPotato(c, nextTier, pr, frame);
      c.restore();
    }

    // Draw physics potatoes
    for (const b of bodies) {
      c.save();
      c.translate(b.x, b.y);
      c.rotate(b.angle);
      c.scale(b.scale, b.scale);
      drawBocalPotato(c, b.tier, b.r, frame);
      c.restore();
    }

    // Draw neon jar walls on top for crisp glass rim
    drawNeonFlask();

    // Draw shockwave rings & particles
    for (let i = rings.length - 1; i >= 0; i--) {
      const rg = rings[i];
      rg.r += 3.2;
      rg.alpha *= 0.88;
      if (rg.alpha < 0.04) {
        rings.splice(i, 1);
        continue;
      }
      c.save();
      c.strokeStyle = rg.color;
      c.globalAlpha = rg.alpha;
      c.lineWidth = 3;
      c.beginPath();
      c.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.1;
      p.life -= 0.032;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      c.save();
      c.globalAlpha = p.life;
      c.fillStyle = p.color;
      c.beginPath();
      c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    c.restore();
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  let pointerActive = false;
  canvasWrap.addEventListener('pointerdown', (e) => {
    pointerActive = true;
    clampAimX(e.clientX);
  });
  canvasWrap.addEventListener('pointermove', (e) => {
    if (pointerActive || e.pointerType === 'mouse') {
      clampAimX(e.clientX);
    }
  });
  canvasWrap.addEventListener('pointerup', (e) => {
    if (!pointerActive) return;
    pointerActive = false;
    clampAimX(e.clientX);
    dropPotato();
  });

  resetBtn.addEventListener('click', () => {
    sound.playTap();
    resetGame();
  });
  retryBtn.addEventListener('click', () => {
    sound.playTap();
    resetGame();
  });

  ctx.setAppCleanup(() => {
    if (rafId) cancelAnimationFrame(rafId);
    clearTimeout(announceTimer);
    sound.stopPatateVoice();
  });
}

/* ==================== 16. SETTINGS (pOS Recovery inside + Game Settings Sub-screen!) ==================== */
function renderSettingsApp(container, ctx) {
  const gs = ctx.getGameSettings ? ctx.getGameSettings() : { volume: sound.volume, sfx: sound.enabled, tensionMelody: true, vibrations: true, glitchLevel: 'high', msgSpeed: 'normal' };

  // Sub-screen: Réglages du jeu (real video-game settings!)
  if (ctx.state.settingsView === 'game') {
    container.innerHTML = `
      <div class="ios-nav">
        <button type="button" class="ios-back-btn" id="gs-back">‹ Réglages</button>
        <span class="ios-nav-title">Réglages du jeu</span>
        <span style="width:52px"></span>
      </div>
      <div class="app-scroll">
        <div style="padding:14px 16px 6px;font-size:11.5px;font-weight:700;opacity:0.6;letter-spacing:0.6px;">AUDIO & IMMERSION</div>
        <div class="settings-group">
          <div class="settings-row" style="flex-direction:column;align-items:stretch;gap:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('speaker', 17)} Volume général</span>
              <span class="settings-val" id="gs-vol-val">${Math.round((gs.volume ?? 0.85) * 100)}%</span>
            </div>
            <input type="range" id="gs-vol-slider" min="0" max="100" value="${Math.round((gs.volume ?? 0.85) * 100)}" style="width:100%;accent-color:#0a84ff;cursor:pointer;" />
          </div>
          <div class="settings-row">
            <span>Sons & bruitages</span>
            <button type="button" class="ios-switch ${gs.sfx ? 'on' : ''}" id="gs-sfx-sw" aria-label="Sons"></button>
          </div>
          <div class="settings-row">
            <span>Mélodie de tension (choix majeurs)</span>
            <button type="button" class="ios-switch ${gs.tensionMelody ? 'on' : ''}" id="gs-tension-sw" aria-label="Mélodie de tension"></button>
          </div>
          <div class="settings-row">
            <span>Vibrations</span>
            <button type="button" class="ios-switch ${gs.vibrations ? 'on' : ''}" id="gs-vib-sw" aria-label="Vibrations"></button>
          </div>
        </div>

        <div style="padding:12px 16px 6px;font-size:11.5px;font-weight:700;opacity:0.6;letter-spacing:0.6px;">CONFORT & EFFETS</div>
        <div class="settings-group">
          <div class="settings-row" style="flex-direction:column;align-items:stretch;gap:8px;">
            <span>Effets visuels de bug (glitchs)</span>
            <div class="gs-seg-row">
              <button type="button" class="gs-seg-btn ${gs.glitchLevel === 'high' ? 'active' : ''}" data-gs-glitch="high">Intense</button>
              <button type="button" class="gs-seg-btn ${gs.glitchLevel === 'medium' ? 'active' : ''}" data-gs-glitch="medium">Modéré</button>
              <button type="button" class="gs-seg-btn ${gs.glitchLevel === 'off' ? 'active' : ''}" data-gs-glitch="off">Désactivé</button>
            </div>
          </div>
          <div class="settings-row" style="flex-direction:column;align-items:stretch;gap:8px;">
            <span>Vitesse des réponses SMS</span>
            <div class="gs-seg-row">
              <button type="button" class="gs-seg-btn ${gs.msgSpeed === 'normal' ? 'active' : ''}" data-gs-speed="normal">Normale</button>
              <button type="button" class="gs-seg-btn ${gs.msgSpeed === 'fast' ? 'active' : ''}" data-gs-speed="fast">Rapide</button>
              <button type="button" class="gs-seg-btn ${gs.msgSpeed === 'instant' ? 'active' : ''}" data-gs-speed="instant">Instantanée</button>
            </div>
          </div>
        </div>

        <div style="padding:12px 16px 6px;font-size:11.5px;font-weight:700;opacity:0.6;letter-spacing:0.6px;">PARTIE — EVERY THORN</div>
        <div class="settings-group">
          <div class="settings-row">
            <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('gamepad', 17)} Retour au menu principal</span>
            <button type="button" class="ios-back-btn" id="gs-main-menu-btn" style="font-size:14px;">Menu</button>
          </div>
          <div class="settings-row">
            <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('refresh', 17)} Recommencer la partie</span>
            <button type="button" class="ios-back-btn" id="gs-reset-btn" style="font-size:14px;color:#ff453a;">Réinitialiser</button>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#gs-back')?.addEventListener('click', () => {
      sound.playTap();
      ctx.state.settingsView = 'main';
      renderSettingsApp(container, ctx);
    });
    container.querySelector('#gs-vol-slider')?.addEventListener('input', (e) => {
      const v = parseInt(e.target.value, 10) / 100;
      const lbl = container.querySelector('#gs-vol-val');
      if (lbl) lbl.textContent = `${Math.round(v * 100)}%`;
      ctx.updateGameSettings({ volume: v, sfx: v > 0.02 });
    });
    container.querySelector('#gs-sfx-sw')?.addEventListener('click', () => {
      ctx.updateGameSettings({ sfx: !gs.sfx });
      renderSettingsApp(container, ctx);
    });
    container.querySelector('#gs-tension-sw')?.addEventListener('click', () => {
      sound.playTap();
      ctx.updateGameSettings({ tensionMelody: !gs.tensionMelody });
      renderSettingsApp(container, ctx);
    });
    container.querySelector('#gs-vib-sw')?.addEventListener('click', () => {
      sound.playTap();
      ctx.updateGameSettings({ vibrations: !gs.vibrations });
      renderSettingsApp(container, ctx);
    });
    container.querySelectorAll('[data-gs-glitch]').forEach((b) => {
      b.addEventListener('click', () => {
        sound.playTap();
        ctx.updateGameSettings({ glitchLevel: b.dataset.gsGlitch });
        renderSettingsApp(container, ctx);
      });
    });
    container.querySelectorAll('[data-gs-speed]').forEach((b) => {
      b.addEventListener('click', () => {
        sound.playTap();
        ctx.updateGameSettings({ msgSpeed: b.dataset.gsSpeed });
        renderSettingsApp(container, ctx);
      });
    });
    container.querySelector('#gs-main-menu-btn')?.addEventListener('click', () => {
      sound.playMenuBack();
      if (ctx.openConsoleMenu) ctx.openConsoleMenu(true);
    });
    container.querySelector('#gs-reset-btn')?.addEventListener('click', () => ctx.resetGame());
    return;
  }

  const bat = batteryMonitor.getSnapshot();
  const isLight = ctx.state.theme === 'light';
  const initials = `${String(OWNER_PROFILE.firstName || 'R')[0] || ''}${String(OWNER_PROFILE.lastName || 'M')[0] || ''}`.toUpperCase();
  const recPct = Math.min(100, Math.round(ctx.state.recoveryPercent || 18));
  const recCount = ctx.state.recoveredMilestones ? ctx.state.recoveredMilestones.size : 0;

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Réglages</span>
      <span style="width:40px"></span>
    </div>
    <h1 class="ios-large-title">Réglages</h1>
    <div class="app-scroll">
      <div class="settings-group">
        <div class="settings-row">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="msg-avatar" style="background:linear-gradient(135deg,#f472b6,#9333ea);color:#fff;">${esc(initials)}</div>
            <div>
              <div style="font-size:16px;font-weight:600;">${esc(OWNER_PROFILE.firstName)} ${esc(OWNER_PROFILE.lastName)}</div>
              <div style="font-size:12px;opacity:0.65;">${esc(OWNER_PROFILE.email)}</div>
            </div>
          </div>
        </div>
      </div>

      <div style="padding:6px 16px 2px;font-size:11.5px;font-weight:700;opacity:0.6;letter-spacing:0.6px;">SYSTÈME & RÉCUPÉRATION</div>
      <div class="settings-group" style="padding:12px 14px;" id="set-recovery-card">
        <div class="rw-top" style="margin-bottom:8px;">
          <span class="rw-tag"><span class="rw-dot"></span> pOS Recovery • Suppression interrompue</span>
          <span class="rw-pct">${recPct}%</span>
        </div>
        <div class="rw-bar" style="margin-bottom:7px;"><div class="rw-fill" style="width:${recPct}%;"></div></div>
        <div class="rw-sub" style="opacity:0.75;">
          ${
            recPct >= 100
              ? 'Récupération terminée — Tous les fragments accessibles ont été restaurés.'
              : `Système endommagé — Fichiers récupérés au fil de votre avancée (${recCount} restaurés).`
          }
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-row">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon(isLight ? 'sun' : 'moon', 17)} Apparence (${isLight ? 'Mode Clair' : 'Mode Sombre'})</span>
          <button type="button" class="ios-switch ${isLight ? 'on' : ''}" id="set-theme-switch" aria-label="Changer mode sombre/clair"></button>
        </div>
        <div class="settings-row">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('wifi', 17)} Wi-Fi</span>
          <span class="settings-val">${ctx.state.ccWifi ? 'Campus_WiFi' : 'Désactivé'}</span>
        </div>
        <div class="settings-row">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('signal', 17)} Réseau cellulaire</span>
          <span class="settings-val">${ctx.state.ccAirplane ? 'Mode Avion' : ctx.state.ccCellular ? '5G' : 'Coupé'}</span>
        </div>
        <div class="settings-row">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('battery', 17)} Batterie</span>
          <span class="settings-val" style="color:${bat.charging ? '#10b981' : 'inherit'};">
            ${bat.percent}% ${bat.charging ? 'En charge' : ''}
          </span>
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-row">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('lock', 17)} Verrouiller le pPhone</span>
          <button type="button" class="ios-back-btn" id="set-lock-btn" style="font-size:14px;">Verrouiller</button>
        </div>
      </div>

      <div class="settings-group" style="margin-top:16px;margin-bottom:24px;">
        <button type="button" class="settings-row settings-game-btn" id="set-game-settings-btn">
          <span style="display:inline-flex;align-items:center;gap:9px;font-weight:700;">
            ${svgIcon('gamepad', 18)} Réglages du jeu
          </span>
          <span style="opacity:0.65;display:inline-flex;align-items:center;gap:4px;">Every Thorn ${svgIcon('chevronRight', 15)}</span>
        </button>
      </div>
    </div>
  `;

  container.querySelector('#set-theme-switch')?.addEventListener('click', () => {
    ctx.toggleTheme();
    renderSettingsApp(container, ctx);
  });
  container.querySelector('#set-lock-btn')?.addEventListener('click', () => ctx.lockPhone());
  container.querySelector('#set-game-settings-btn')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.settingsView = 'game';
    renderSettingsApp(container, ctx);
  });
}


/* ===== main.js ===== */
// Main pOS Kernel: Z Fold 8 Ultra Duo Unfold, Real Flashlight LED, Liquid Glass Control Center, Light/Dark Mode & SVG UI







const LAYOUT_KEY = 'rose_home_layout_v4';
const GAME_SETTINGS_KEY = 'rose_is_alive_game_settings_v1';

function loadGameSettings() {
  const def = {
    volume: 0.85,
    sfx: true,
    menuMusic: true,
    tensionMelody: true,
    vibrations: true,
    glitchLevel: 'high', // 'high' | 'medium' | 'off'
    msgSpeed: 'normal',  // 'normal' | 'fast' | 'instant'
  };
  try {
    const raw = localStorage.getItem(GAME_SETTINGS_KEY);
    if (!raw) return def;
    return Object.assign(def, JSON.parse(raw));
  } catch (_) {
    return def;
  }
}

let gameSettings = loadGameSettings();

function applyGameSettings() {
  sound.volume = typeof gameSettings.volume === 'number' ? gameSettings.volume : 0.85;
  sound.enabled = Boolean(gameSettings.sfx && sound.volume > 0.02);
  sound.menuMusicEnabled = Boolean(gameSettings.menuMusic);
  sound.tensionEnabled = Boolean(gameSettings.tensionMelody);
  sound.vibrateEnabled = Boolean(gameSettings.vibrations);
  if (!sound.tensionEnabled) sound.stopMajorChoiceLoop();
  if (!sound.enabled || !sound.menuMusicEnabled) sound.stopMenuAmbience();
  if (typeof els !== 'undefined' && els.iphoneScreen) {
    els.iphoneScreen.classList.remove('glitch-off', 'glitch-medium', 'glitch-high');
    els.iphoneScreen.classList.add(`glitch-${gameSettings.glitchLevel || 'high'}`);
  }
}

function updateGameSettings(patch) {
  gameSettings = Object.assign({}, gameSettings, patch);
  try {
    localStorage.setItem(GAME_SETTINGS_KEY, JSON.stringify(gameSettings));
  } catch (_) {}
  applyGameSettings();
  syncControlCenterUi();
  updateCompanionSoundIcon();
}

function getGameSettings() {
  return Object.assign({}, gameSettings);
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function getDefaultHomeLayout() {
  return HOME_APPS.map((a) => ({ type: 'app', id: a.id }));
}

function loadHomeLayout() {
  try {
    const raw = localStorage.getItem(LAYOUT_KEY);
    if (!raw) return getDefaultHomeLayout();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return getDefaultHomeLayout();
    const present = new Set();
    parsed.forEach((item) => {
      if (item.type === 'app') present.add(item.id);
      else if (item.type === 'folder' && Array.isArray(item.apps)) {
        item.apps.forEach((id) => present.add(id));
      }
    });
    HOME_APPS.forEach((a) => {
      if (!present.has(a.id)) parsed.push({ type: 'app', id: a.id });
    });
    return parsed;
  } catch (_) {
    return getDefaultHomeLayout();
  }
}

function saveHomeLayout(layout) {
  try {
    localStorage.setItem(LAYOUT_KEY, JSON.stringify(layout));
  } catch (_) {}
}

function getAppDef(id) {
  return HOME_APPS.find((a) => a.id === id) || DOCK_APPS.find((a) => a.id === id);
}

function createInitialNotifications() {
  const list = [];
  INITIAL_CONVERSATIONS.forEach((conv) => {
    if ((conv.unread || 0) > 0 && conv.messages.length) {
      const last = conv.messages[conv.messages.length - 1];
      list.push({
        id: `n-init-${conv.id}`,
        iconKey: 'message',
        iconBg: '#22c55e',
        app: 'Messages',
        title: conv.name,
        text: last.text || 'Nouveau message',
        time: conv.timeLabel || 'maint.',
        targetApp: 'messages',
        convId: conv.id,
      });
    }
  });
  return list;
}

function renderLockScreenNotifs() {
  const box = document.getElementById('lock-notifs');
  if (!box) return;
  const notifs = state.notifications.slice(0, 3);
  if (!notifs.length) {
    box.innerHTML = '';
    return;
  }
  box.innerHTML = notifs
    .map(
      (n) => `
      <div class="lock-notif liquid-glass" data-open-passcode="true">
        <div class="ln-icon ${n.iconKey === 'phone' ? 'ln-phone' : 'ln-msg'}">
          ${svgIcon(n.iconKey || 'message', 17)}
        </div>
        <div class="ln-content">
          <div class="ln-row"><strong>${n.title}</strong><span>${n.time}</span></div>
          <div class="ln-preview">Nouveau message (contenu masqué)</div>
        </div>
      </div>
    `
    )
    .join('');
  box.querySelectorAll('[data-open-passcode]').forEach((el) => {
    el.addEventListener('click', openPasscodeSheet);
  });
}

function createInitialState() {
  return {
    unlocked: false,
    passcodeOpen: false,
    emergencyOpen: false,
    notifCenterOpen: false,
    controlCenterOpen: false,
    recentsOpen: false,
    openApps: [],
    editMode: false,
    openFolderId: null,
    activeApp: null,
    theme: 'dark', // 'dark' | 'light'
    brightness: 1.0,
    ccAirplane: false,
    ccCellular: true,
    ccWifi: true,
    ccBluetooth: true,
    ccDnd: false,
    ccRotLock: false,
    photosUnlocked: false,
    notesUnlocked: false,
    photosAlbum: 'Toutes',
    activePhotoId: null,
    photoSlideDir: null,
    photoInfoOpen: false,
    activeNoteId: null,
    filesFolder: 'Tous',
    activeFileId: null,
    activeConversationId: null,
    typingConvId: null,
    waitingConvId: null,
    phoneTab: 'recents',
    dialNumber: '',
    safariTabId: null,
    safariOpenPageId: null,
    mapPlaceId: null,
    settingsView: 'main',
    calDay: 27,
    musicIndex: 0,
    musicPlaying: false,
    torchOn: false,
    bankLoggedIn: false,
    bankDraftId: '',
    bankSelectedTx: null,
    kefaTab: 'feed',
    kefaProfileHandle: null,
    kefaDmId: null,
    kefaOpenPostId: null,
    kefaComposeOpen: false,
    dynamicKefaPosts: [],
    publishedKefaChoiceIds: new Set(),
    kefaUserComments: {},
    kefaCommentedPosts: new Set(),
    kefaLikes: new Set(),
    kefaRekefs: new Set(),
    readKefaDms: new Set(),
    azTab: 'orders',
    azCart: [],
    storeTab: 'today',
    flappyBest: 14,
    patateBocalBest: 124,
    stickLevel: 0,
    groinBest: 420,
    failedPasscodeCount: 0,
    lockoutUntil: 0,
    homeLayout: loadHomeLayout(),
    notifications: createInitialNotifications(),
    alarms: [
      { time: '07:30', label: 'Cours fac', on: true },
      { time: '09:30', label: 'Week-end', on: false },
    ],
    conversations: clone(INITIAL_CONVERSATIONS),
    callRecents: clone(INITIAL_CALL_RECENTS),
    openedVoicemails: new Set(),
    clues: new Set(),
    storyFlags: new Set(),
    triggeredActions: new Set(),
    relationships: {}, // convId -> { pos: 0, neg: 0, score: 0 }
    playedMajorStages: new Set(),
    recoveryPercent: 18,
    recoveredMilestones: new Set(),
    choicesMade: [],
    climaxTriggered: false,
    endingShown: false,
  };
}

let state = createInitialState();
let phonePasscodeInput = '';
let activeCallContact = null;
let callTimeout = null;
let bannerTimer = null;
let toastTimer = null;
let conseqTimer = null;
let lockoutInterval = null;
let activeAppCleanup = null;
let hwTorchStream = null;
let lastFoldUnfolded = null;
let foldAnimRaf = null;
let currentFoldP = 0;

function hideAnimated(el, ms = 240, onDone = null) {
  if (!el || el.classList.contains('hidden')) {
    if (onDone) onDone();
    return;
  }
  el.classList.remove('is-closing');
  void el.offsetWidth;
  el.classList.add('is-closing');
  setTimeout(() => {
    el.classList.add('hidden');
    el.classList.remove('is-closing');
    if (onDone) onDone();
  }, ms);
}

function renderAppArt(app) {
  const custom = USER_MEDIA && USER_MEDIA.icons ? USER_MEDIA.icons[app.id] : null;
  if (custom) {
    return `<img class="app-custom-img" src="${custom}" alt="${app.name}" />`;
  }
  return app.svg;
}

function applyCustomWallpapers() {
  const wp = (USER_MEDIA && USER_MEDIA.wallpapers) || {};
  if (wp.lock) {
    const lw = document.querySelector('.lock-wallpaper');
    if (lw) {
      lw.style.backgroundImage = `url('${wp.lock}')`;
      lw.style.backgroundSize = 'cover';
      lw.style.backgroundPosition = 'center';
    }
  }
  if (wp.home) {
    const hw = document.querySelector('.home-wallpaper');
    if (hw) hw.style.backgroundImage = `url('${wp.home}')`;
  }
}

function runAppCleanup() {
  if (typeof activeAppCleanup === 'function') {
    try { activeAppCleanup(); } catch (_) {}
    activeAppCleanup = null;
  }
}

const $ = (id) => document.getElementById(id);

const els = {
  iphoneShell: $('iphone-shell'),
  iphoneScreen: $('iphone-screen'),
  brightnessVeil: $('brightness-veil'),
  foldHingeFx: $('fold-hinge-fx'),
  sbTime: $('sb-time'),
  sbNetLabel: $('sb-net-label'),
  statusBar: $('status-bar'),
  notifPullHandle: $('notif-pull-handle'),
  nphCount: $('nph-count'),
  ccTriggerBtn: $('cc-trigger-btn'),
  systemToast: $('system-toast'),
  sbBattery: $('sb-battery'),
  sbBatFill: $('sb-bat-fill'),
  sbBatPct: $('sb-bat-pct'),
  sbBatBolt: $('sb-bat-bolt'),
  notifCenter: $('notif-center'),
  ncList: $('nc-list'),
  ncClearBtn: $('nc-clear-btn'),
  ncCloseBtn: $('nc-close-btn'),
  controlCenter: $('control-center'),
  ccCloseTop: $('cc-close-top'),
  ccCloseBtn: $('cc-close-btn'),
  ccAirplane: $('cc-airplane'),
  ccCellular: $('cc-cellular'),
  ccWifi: $('cc-wifi'),
  ccBluetooth: $('cc-bluetooth'),
  ccRotlock: $('cc-rotlock'),
  ccTheme: $('cc-theme'),
  ccDnd: $('cc-dnd'),
  ccTorch: $('cc-torch'),
  ccCalc: $('cc-calc'),
  ccCam: $('cc-cam'),
  ccMute: $('cc-mute'),
  ccMusicTitle: $('cc-music-title'),
  ccMusicArtist: $('cc-music-artist'),
  ccMPrev: $('cc-m-prev'),
  ccMPlay: $('cc-m-play'),
  ccMNext: $('cc-m-next'),
  ccBrightSlider: $('cc-bright-slider'),
  ccBrightFill: $('cc-bright-fill'),
  ccVolSlider: $('cc-vol-slider'),
  ccVolFill: $('cc-vol-fill'),
  autosaveHud: $('autosave-hud'),
  gameBootLayer: $('game-boot-layer'),
  bootStudio: $('boot-studio'),
  bootDisclaimer: $('boot-disclaimer'),
  bootSymbols: $('boot-symbols'),
  bootDots: $('boot-dots'),
  bootNextBtn: $('boot-next-btn'),
  bootNextLabel: $('boot-next-label'),
  consoleMenu: $('console-menu'),
  cmBgCanvas: $('cm-bg-canvas'),
  cmNavList: $('cm-nav-list'),
  cmShowcase: $('cm-showcase'),
  cmSubpanel: $('cm-subpanel'),
  cmFootSlot: $('cm-foot-slot'),
  cmAudioBtn: $('cm-audio-btn'),
  consequenceBanner: $('consequence-banner'),
  conseqText: $('conseq-text'),
  lockScreen: $('lock-screen'),
  lockDate: $('lock-date'),
  lockClock: $('lock-clock'),
  lockFaceIdStatus: $('lock-faceid-status'),
  lockPadlock: $('lock-padlock'),
  lockFaceIdMsg: $('lock-faceid-msg'),
  lockSwipeZone: $('lock-swipe-zone'),
  lockEmergencyBtn: $('lock-emergency-btn'),
  lockTorchBtn: $('lock-torch-btn'),
  lockCamBtn: $('lock-cam-btn'),
  torchOverlay: $('torch-overlay'),
  passcodeSheet: $('passcode-sheet'),
  pcTitle: $('pc-title'),
  pcLockoutBanner: $('pc-lockout-banner'),
  pcDots: $('pc-dots'),
  pcKeypad: $('pc-keypad'),
  pcEmergencyBtn: $('pc-emergency-btn'),
  pcCancelBtn: $('pc-cancel-btn'),
  emergencySheet: $('emergency-sheet'),
  emCloseBtn: $('em-close-btn'),
  emContactsList: $('em-contacts-list'),
  homeScreen: $('home-screen'),
  homeContent: $('home-content'),
  homeEditBar: $('home-edit-bar'),
  homeEditDone: $('home-edit-done'),
  recoveryWidget: $('recovery-widget'),
  rwPct: $('rw-pct'),
  rwFill: $('rw-fill'),
  rwSub: $('rw-sub'),
  appGrid: $('app-grid'),
  homeDock: $('home-dock'),
  folderModal: $('folder-modal'),
  folderModalCard: $('folder-modal-card'),
  folderNameInput: $('folder-name-input'),
  folderModalGrid: $('folder-modal-grid'),
  appViewport: $('app-viewport'),
  appContainer: $('app-container'),
  recentsView: $('recents-view'),
  rvCount: $('rv-count'),
  rvCards: $('rv-cards'),
  rvCloseAllBtn: $('rv-close-all-btn'),
  homePillHitbox: $('home-pill-hitbox'),
  virtualKeyboard: $('virtual-keyboard'),
  vkbPreview: $('vkb-preview'),
  vkbDoneBtn: $('vkb-done-btn'),
  vkbKeys: $('vkb-keys'),
  cpFoldSlider: $('cp-fold-slider'),
  cpFoldPct: $('cp-fold-pct'),
  callScreen: $('call-screen'),
  callAvatar: $('call-avatar'),
  callName: $('call-name'),
  callStatus: $('call-status'),
  callVoicemailBox: $('call-voicemail-box'),
  callVoicemailText: $('call-voicemail-text'),
  callLiveWrap: $('call-live-wrap'),
  callSpeechCard: $('call-speech-card'),
  callWave: $('call-wave'),
  callSpeechSpeaker: $('call-speech-speaker'),
  callSpeechText: $('call-speech-text'),
  callChoicesPanel: $('call-choices-panel'),
  callTimerSec: $('call-timer-sec'),
  callTimerBar: $('call-timer-bar'),
  callChoicesList: $('call-choices-list'),
  callHangupBtn: $('call-hangup-btn'),
  callRetryBtn: $('call-retry-btn'),
  callMuteBtn: $('call-mute-btn'),
  callSpeakerBtn: $('call-speaker-btn'),
  iosBanner: $('ios-banner'),
  bannerIcon: $('banner-icon'),
  bannerApp: $('banner-app'),
  bannerTitle: $('banner-title'),
  bannerText: $('banner-text'),
  endingOverlay: $('ending-overlay'),
  endingSummary: $('ending-summary'),
  endingStats: $('ending-stats'),
  endingContinueBtn: $('ending-continue-btn'),
  endingMenuBtn: $('ending-menu-btn'),
  endingResetBtn: $('ending-reset-btn'),
  hwPowerBtn: $('hw-power-btn'),
  cpSoundBtn: $('cp-sound-btn'),
  cpMenuBtn: $('cp-menu-btn'),
  cpFoldBtn: $('cp-fold-btn'),
  cpThemeBtn: $('cp-theme-btn'),
  cpClueCount: $('cp-clue-count'),
  cpCluesList: $('cp-clues-list'),
  cpChoicesList: $('cp-choices-list'),
  cpLockBtn: $('cp-lock-btn'),
  cpResetBtn: $('cp-reset-btn'),
  cpBatteryInfo: $('cp-battery-info'),
};

/* ==================== Z FOLD 8 ULTRA — CONTINUOUS DUO PROGRESSIVE BLUR ANIMATION ==================== */
function applyFoldProgress(p, isDesktopSlider = false) {
  const clamped = Math.max(0, Math.min(1, p));
  currentFoldP = clamped;

  // Bell curve blur: sharp at 0 (folded) -> peak blur ~20px at 0.5 (mid-hinge) -> sharp at 1 (unfolded)!
  const blurPx = Math.sin(clamped * Math.PI) * 20;
  const scaleX = 1 - Math.sin(clamped * Math.PI) * 0.04;
  els.iphoneScreen.style.filter = blurPx > 0.25 ? `blur(${blurPx.toFixed(1)}px)` : '';
  els.iphoneScreen.style.transform = blurPx > 0.25 ? `scaleX(${scaleX.toFixed(4)})` : '';

  // Hinge glass glint intensity follows mid-fold curve
  const glintOpacity = Math.sin(clamped * Math.PI);
  if (glintOpacity > 0.05) {
    els.foldHingeFx.classList.remove('hidden');
    els.foldHingeFx.style.animation = 'none';
    els.foldHingeFx.style.opacity = String(glintOpacity.toFixed(2));
    els.foldHingeFx.style.width = `${Math.round(8 + glintOpacity * 34)}px`;
  } else {
    els.foldHingeFx.classList.add('hidden');
    els.foldHingeFx.style.opacity = '';
  }

  const unfolded = clamped >= 0.5;
  els.iphoneScreen.classList.toggle('is-unfolded', unfolded);

  if (isDesktopSlider) {
    const minW = 393;
    const maxW = Math.min(740, Math.max(540, window.innerWidth - 390));
    if (clamped > 0.02) {
      els.iphoneShell.classList.add('zfold-unfolded');
      els.iphoneShell.style.width = `${Math.round(minW + (maxW - minW) * clamped)}px`;
    } else {
      els.iphoneShell.classList.remove('zfold-unfolded');
      els.iphoneShell.style.width = '';
    }
    if (els.cpFoldBtn) els.cpFoldBtn.textContent = unfolded ? 'Plier Z Fold' : 'Déplier Z Fold';
  }
  if (els.cpFoldSlider) els.cpFoldSlider.value = String(Math.round(clamped * 100));
  if (els.cpFoldPct) els.cpFoldPct.textContent = `${Math.round(clamped * 100)}%`;
}

function animateFoldTransition(targetP, isDesktop = false) {
  if (foldAnimRaf) cancelAnimationFrame(foldAnimRaf);
  const startP = currentFoldP;
  const startT = performance.now();
  const dur = 560;
  sound.playTap(targetP > startP ? 1.18 : 0.85);

  const step = (now) => {
    const t = Math.min(1, (now - startT) / dur);
    // Smooth easeInOutCubic
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const p = startP + (targetP - startP) * ease;
    applyFoldProgress(p, isDesktop);
    if (t < 1) {
      foldAnimRaf = requestAnimationFrame(step);
    } else {
      applyFoldProgress(targetP, isDesktop);
      foldAnimRaf = null;
    }
  };
  foldAnimRaf = requestAnimationFrame(step);
}

function syncFoldableState(animateOnChange = true) {
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 1024;
  if (!isTouchDevice) return;
  const w = window.innerWidth;
  // Continuous mapping between folded cover screen (~390px) and unfolded inner Z Fold (~680px+)
  const rawP = Math.max(0, Math.min(1, (w - 430) / 220));
  const nowUnfolded = w >= 560;

  if (animateOnChange && lastFoldUnfolded !== null) {
    // If real foldable reports intermediate widths continuously, track live; if it snaps abruptly, run smooth Duo blur animation!
    if (rawP > 0.08 && rawP < 0.92) {
      applyFoldProgress(rawP, false);
    } else if (lastFoldUnfolded !== nowUnfolded) {
      animateFoldTransition(nowUnfolded ? 1 : 0, false);
    }
  } else {
    applyFoldProgress(nowUnfolded ? 1 : 0, false);
  }
  lastFoldUnfolded = nowUnfolded;
}

window.addEventListener('resize', () => syncFoldableState(true));
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', () => syncFoldableState(true));
}

/* ==================== FLASHLIGHT (ZERO CAMERA PERMISSION PROMPT!) ==================== */
function toggleRealTorch() {
  sound.playTap(state.torchOn ? 0.85 : 1.15);
  const nextState = !state.torchOn;
  state.torchOn = nextState;
  els.lockTorchBtn.classList.toggle('on', nextState);
  els.ccTorch.classList.toggle('active', nextState);
  els.torchOverlay.classList.toggle('hidden', !nextState);
  showToast(
    `${svgIcon('torch', 14)} <span>${nextState ? 'Lampe torche activée' : 'Lampe torche éteinte'}</span>`,
    false,
    1300
  );
}

/* ==================== THEME (DARK / LIGHT MODE LIQUID GLASS) ==================== */
function applyTheme() {
  const isLight = state.theme === 'light';
  els.iphoneScreen.classList.toggle('light-mode', isLight);
  els.statusBar.classList.toggle('in-app-light', isLight && !!state.activeApp);
  els.ccTheme.classList.toggle('active', isLight);
  if (els.cpThemeBtn) els.cpThemeBtn.textContent = isLight ? 'Mode Sombre' : 'Mode Clair';
}

function toggleTheme() {
  sound.playTap();
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  applyTheme();
  showToast(
    `${svgIcon(state.theme === 'light' ? 'sun' : 'moon', 14)} <span>${state.theme === 'light' ? 'Mode Clair activé' : 'Mode Sombre activé'}</span>`,
    false,
    1400
  );
}

/* ==================== CLOCK & REAL BATTERY ==================== */
function updateClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const timeStr = `${hh}:${mm}`;
  els.sbTime.textContent = timeStr;
  els.lockClock.textContent = timeStr;

  try {
    const dateStr = now.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    els.lockDate.textContent = dateStr;
  } catch (_) {
    els.lockDate.textContent = 'samedi 23 mai';
  }
}

function initBattery() {
  batteryMonitor.subscribe((snap) => {
    const pct = snap.percent;
    els.sbBatFill.style.width = `${Math.max(8, pct)}%`;
    els.sbBatPct.textContent = String(pct);
    els.sbBattery.classList.toggle('charging', snap.charging);
    els.sbBattery.classList.toggle('low', !snap.charging && pct <= 20);
    els.sbBatBolt.classList.toggle('hidden', !snap.charging);
    if (els.cpBatteryInfo) {
      els.cpBatteryInfo.textContent = `${pct}% ${snap.charging ? '(en charge)' : ''} — ${
        snap.isReal ? 'Synchronisée avec votre appareil' : 'Niveau par défaut'
      }`;
    }
  });
  batteryMonitor.init();
}

/* ==================== SYSTEM TOAST & SWIPEABLE BANNER ==================== */
function showToast(html, isError = false, duration = 2000) {
  clearTimeout(toastTimer);
  els.systemToast.classList.remove('is-closing');
  els.systemToast.innerHTML = html;
  els.systemToast.classList.toggle('error', !!isError);
  els.systemToast.classList.remove('hidden');
  toastTimer = setTimeout(() => {
    hideAnimated(els.systemToast, 200, () => els.systemToast.classList.remove('error'));
  }, duration);
}

// Dramatic damaged-phone glitch animation (respects Game Settings glitchLevel!)
let glitchBurstTimer = null;
function triggerGlitchBurst(heavy = false) {
  if (!els.iphoneScreen || gameSettings.glitchLevel === 'off') return;
  clearTimeout(glitchBurstTimer);
  els.iphoneScreen.classList.remove('glitch-burst');
  void els.iphoneScreen.offsetWidth;
  els.iphoneScreen.classList.add('glitch-burst');
  sound.playGlitchBurst(heavy && gameSettings.glitchLevel === 'high');
  glitchBurstTimer = setTimeout(() => {
    els.iphoneScreen.classList.remove('glitch-burst');
  }, heavy ? 390 : 280);
}

// Progressive pOS Recovery system (visible inside Réglages -> pOS Recovery)
function updateRecoveryUi() {
  if (state.activeApp === 'settings' && state.settingsView !== 'game') {
    renderApp('settings', els.appContainer, appContext);
  }
}

function advanceRecovery(delta = 8) {
  if (!state.unlocked) return;
  const prev = state.recoveryPercent || 18;
  if (prev >= 100) return;
  state.recoveryPercent = Math.min(100, prev + delta);
  updateRecoveryUi();
}

// Whole-phone iridescent soap-bubble glow + subtle glitch + continuous tense melody during Major Choices
function setMajorChoiceFx(active) {
  if (!els.iphoneScreen) return;
  if (active) {
    els.iphoneScreen.classList.add('major-choice-active');
    sound.startMajorChoiceLoop();
  } else {
    els.iphoneScreen.classList.remove('major-choice-active');
    sound.stopMajorChoiceLoop();
  }
}

// Consequence Notification ("Cette action aura des conséquences...")
function showConsequenceBanner(text = 'Cette action aura des conséquences…', duration = 4300) {
  if (!els.consequenceBanner) return;
  clearTimeout(conseqTimer);
  sound.playConsequenceSwell();
  els.conseqText.textContent = text || 'Cette action aura des conséquences…';
  els.consequenceBanner.classList.remove('is-closing');
  els.consequenceBanner.classList.remove('hidden');
  conseqTimer = setTimeout(() => {
    hideAnimated(els.consequenceBanner, 340);
  }, duration);
}

let pendingBannerAction = null;
function showBanner({ iconKey = 'message', iconBg = '#22c55e', app = 'Messages', title, text, onClick, targetApp, convId, kefaDm }) {
  if (state.ccDnd) return;
  clearTimeout(bannerTimer);
  sound.playNotification();
  els.bannerIcon.innerHTML = svgIcon(iconKey, 20);
  els.bannerIcon.style.background = iconBg;
  els.bannerIcon.style.color = '#fff';
  els.bannerApp.textContent = app;
  els.bannerTitle.textContent = title;
  els.bannerText.textContent = text;
  pendingBannerAction = onClick || null;
  els.iosBanner.style.transform = '';
  els.iosBanner.style.opacity = '';
  els.iosBanner.classList.remove('hidden');

  state.notifications = state.notifications.filter((x) => !(x.title === title && x.app === app));
  state.notifications.unshift({
    id: `n-${Date.now()}-${Math.random()}`,
    iconKey,
    iconBg,
    app,
    title,
    text,
    time: 'maint.',
    targetApp: targetApp || (app.includes('Messages') ? 'messages' : null),
    convId,
    kefaDm,
  });
  updateNotifHandleCount();
  if (state.notifCenterOpen) renderNotifCenter();

  bannerTimer = setTimeout(() => {
    els.iosBanner.classList.add('hidden');
  }, 5500);
}

function initBannerGestures() {
  let startY = null;
  let dy = 0;

  els.iosBanner.addEventListener('pointerdown', (e) => {
    startY = e.clientY;
    dy = 0;
    els.iosBanner.style.transition = 'none';
  });

  els.iosBanner.addEventListener('pointermove', (e) => {
    if (startY === null) return;
    dy = e.clientY - startY;
    if (dy < 0) {
      els.iosBanner.style.transform = `translateY(${dy}px)`;
      els.iosBanner.style.opacity = String(Math.max(0.1, 1 + dy / 90));
    }
  });

  const finish = () => {
    if (startY === null) return;
    els.iosBanner.style.transition = '';
    if (dy < -24) {
      clearTimeout(bannerTimer);
      els.iosBanner.style.transform = 'translateY(-110px)';
      els.iosBanner.style.opacity = '0';
      setTimeout(() => {
        els.iosBanner.classList.add('hidden');
        els.iosBanner.style.transform = '';
        els.iosBanner.style.opacity = '';
      }, 190);
    } else if (Math.abs(dy) < 10) {
      clearTimeout(bannerTimer);
      els.iosBanner.classList.add('hidden');
      if (pendingBannerAction) pendingBannerAction();
    } else {
      els.iosBanner.style.transform = '';
      els.iosBanner.style.opacity = '';
    }
    startY = null;
    dy = 0;
  };

  els.iosBanner.addEventListener('pointerup', finish);
  els.iosBanner.addEventListener('pointercancel', finish);
}

/* ==================== NOTIFICATION CENTER & LIQUID GLASS CONTROL CENTER ==================== */
function updateNotifHandleCount() {
  const n = state.notifications.length;
  els.nphCount.textContent = String(n);
  els.nphCount.classList.toggle('zero', n === 0);
}

function openNotifCenter() {
  if (!state.unlocked && !els.introOverlay.classList.contains('hidden')) return;
  closeControlCenter(true);
  sound.playTap(1.05);
  state.notifCenterOpen = true;
  els.notifCenter.style.transform = '';
  renderNotifCenter();
  els.notifCenter.classList.remove('hidden');
}

function closeNotifCenter(silent = false) {
  if (!state.notifCenterOpen) return;
  if (!silent) sound.playTap(0.85);
  state.notifCenterOpen = false;
  hideAnimated(els.notifCenter, 230, () => { els.notifCenter.style.transform = ''; });
}

function openControlCenter() {
  if (!els.introOverlay.classList.contains('hidden')) return;
  closeNotifCenter(true);
  sound.playTap(1.1);
  state.controlCenterOpen = true;
  syncControlCenterUi();
  els.controlCenter.classList.remove('is-closing');
  els.controlCenter.style.transform = '';
  els.controlCenter.classList.remove('hidden');
}

function closeControlCenter(silent = false) {
  if (!state.controlCenterOpen) return;
  if (!silent) sound.playTap(0.85);
  state.controlCenterOpen = false;
  hideAnimated(els.controlCenter, 230, () => { els.controlCenter.style.transform = ''; });
}

function getAllMusicTracks() {
  return MUSIC_TRACKS;
}

function syncControlCenterUi() {
  els.ccAirplane.classList.toggle('on-orange', state.ccAirplane);
  els.ccCellular.classList.toggle('on-green', !state.ccAirplane && state.ccCellular);
  els.ccWifi.classList.toggle('on-blue', !state.ccAirplane && state.ccWifi);
  els.ccBluetooth.classList.toggle('on-blue', state.ccBluetooth);
  els.ccRotlock.classList.toggle('active', state.ccRotLock);
  els.ccTheme.classList.toggle('active', state.theme === 'light');
  els.ccDnd.classList.toggle('active', state.ccDnd);
  els.ccTorch.classList.toggle('active', state.torchOn);
  els.ccMute.classList.toggle('active', !sound.enabled);

  els.sbNetLabel.textContent = state.ccAirplane ? 'Avion' : state.ccCellular ? '5G' : state.ccWifi ? 'Wi-Fi' : '';

  const tracks = getAllMusicTracks();
  const track = tracks.length ? tracks[(state.musicIndex || 0) % tracks.length] : null;
  if (track) {
    els.ccMusicTitle.textContent = track.title;
    els.ccMusicArtist.textContent = track.artist;
  } else {
    els.ccMusicTitle.textContent = 'Aucune piste';
    els.ccMusicArtist.textContent = 'Musique';
  }
  els.ccMPlay.innerHTML = svgIcon(state.musicPlaying ? 'pause' : 'play', 20);
  els.ccBrightFill.style.height = `${Math.round(state.brightness * 100)}%`;
  els.ccVolFill.style.height = `${Math.round(sound.volume * 100)}%`;
}

function renderNotifCenter() {
  updateNotifHandleCount();
  if (state.notifications.length === 0) {
    els.ncList.innerHTML = `<div class="nc-empty">Aucune notification</div>`;
    return;
  }

  els.ncList.innerHTML = state.notifications
    .map(
      (n) => `
      <div class="nc-item" data-nc-id="${n.id}">
        <div class="nc-item-ico" style="background:${n.iconBg || 'rgba(255,255,255,0.14)'};color:#fff;">${svgIcon(n.iconKey || 'bell', 18)}</div>
        <div class="nc-item-body">
          <div class="nc-item-top"><span>${n.app}</span><span>${n.time}</span></div>
          <div class="nc-item-title">${n.title}</div>
          <div class="nc-item-text">${n.text}</div>
        </div>
      </div>
    `
    )
    .join('');

  // Horizontal swipe dismisses individual card; vertical swipe UP closes Notification Center!
  els.ncList.querySelectorAll('.nc-item').forEach((card) => {
    let sx = null;
    let sy = null;
    let dx = 0;
    let dy = 0;
    let maxDist = 0;
    let horiz = false;

    card.addEventListener('pointerdown', (e) => {
      sx = e.clientX;
      sy = e.clientY;
      dx = 0;
      dy = 0;
      maxDist = 0;
      horiz = false;
      card.style.transition = 'none';
    });
    card.addEventListener('pointermove', (e) => {
      if (sx === null) return;
      dx = e.clientX - sx;
      dy = e.clientY - sy;
      maxDist = Math.max(maxDist, Math.hypot(dx, dy));
      if (!horiz && Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        horiz = true;
      }
      if (horiz) {
        card.style.transform = `translateX(${dx}px)`;
        card.style.opacity = String(Math.max(0.15, 1 - Math.abs(dx) / 180));
      }
    });
    const endCard = (e) => {
      if (sx === null) return;
      card.style.transition = '';
      const id = card.dataset.ncId;
      const isCancel = e && e.type === 'pointercancel';
      if (!isCancel && horiz && Math.abs(dx) > 75) {
        sound.playTap(0.9);
        state.notifications = state.notifications.filter((x) => x.id !== id);
        renderNotifCenter();
      } else if (!isCancel && !horiz && maxDist < 10) {
        const notif = state.notifications.find((x) => x.id === id);
        state.notifications = state.notifications.filter((x) => x.id !== id);
        closeNotifCenter();
        if (notif && state.unlocked && notif.targetApp) {
          if (notif.convId) state.activeConversationId = notif.convId;
          if (notif.kefaDm) {
            state.kefaTab = 'dms';
            state.kefaDmId = notif.kefaDm;
          }
          openApp(notif.targetApp);
        } else if (!state.unlocked) {
          openPasscodeSheet();
        }
      } else {
        card.style.transform = '';
        card.style.opacity = '';
      }
      sx = null;
      sy = null;
      horiz = false;
    };
    card.addEventListener('pointerup', endCard);
    card.addEventListener('pointercancel', endCard);
  });
}

function initShadesGestures() {
  // 1) Top center handle -> Notification Center
  let handleY = null;
  els.notifPullHandle.addEventListener('pointerdown', (e) => { handleY = e.clientY; });
  els.notifPullHandle.addEventListener('pointermove', (e) => {
    if (handleY !== null && e.clientY - handleY > 22) {
      handleY = null;
      openNotifCenter();
    }
  });
  els.notifPullHandle.addEventListener('pointerup', () => {
    if (handleY !== null) {
      handleY = null;
      if (state.notifCenterOpen) closeNotifCenter();
      else openNotifCenter();
    }
  });

  // 2) Top-right status bar trigger -> Control Center
  let ccHandleY = null;
  els.ccTriggerBtn.addEventListener('pointerdown', (e) => { ccHandleY = e.clientY; });
  els.ccTriggerBtn.addEventListener('pointermove', (e) => {
    if (ccHandleY !== null && e.clientY - ccHandleY > 22) {
      ccHandleY = null;
      openControlCenter();
    }
  });
  els.ccTriggerBtn.addEventListener('pointerup', () => {
    if (ccHandleY !== null) {
      ccHandleY = null;
      if (state.controlCenterOpen) closeControlCenter();
      else openControlCenter();
    }
  });

  // 3) Safe upper-screen swipe-down (LEFT/CENTER -> Notifications, TOP-RIGHT -> Control Center!)
  let safeStartY = null;
  let safeStartX = null;
  let safeZoneSide = 'notif';
  els.iphoneScreen.addEventListener('pointerdown', (e) => {
    if (state.notifCenterOpen || state.controlCenterOpen || state.passcodeOpen || state.emergencyOpen || state.editMode) return;
    if (e.target.closest('button, input, canvas')) return;
    const rect = els.iphoneScreen.getBoundingClientRect();
    const relY = e.clientY - rect.top;
    const relX = e.clientX - rect.left;
    if (relY >= 20 && relY <= 155) {
      safeStartY = e.clientY;
      safeStartX = e.clientX;
      safeZoneSide = relX >= rect.width * 0.6 ? 'cc' : 'notif';
    }
  });
  els.iphoneScreen.addEventListener('pointermove', (e) => {
    if (safeStartY === null) return;
    const dy = e.clientY - safeStartY;
    const dx = Math.abs(e.clientX - safeStartX);
    if (dy > 44 && dy > dx * 1.35) {
      const side = safeZoneSide;
      safeStartY = null;
      if (side === 'cc') openControlCenter();
      else openNotifCenter();
    }
  });
  els.iphoneScreen.addEventListener('pointerup', () => { safeStartY = null; });

  // Helper: rock-solid swipe-UP-to-close on both Touch (non-passive preventDefault!) and Mouse
  function attachSwipeUpClose(panelEl, ignoreSelector, onClose) {
    let startY = null;
    let startX = null;
    let startTs = 0;
    let dy = 0;
    let swipingUp = false;
    let usingTouch = false;

    const onStart = (x, y, target, isTouch) => {
      if (ignoreSelector && target && target.closest(ignoreSelector)) return;
      startX = x;
      startY = y;
      startTs = Date.now();
      dy = 0;
      swipingUp = false;
      usingTouch = isTouch;
      panelEl.style.transition = 'none';
    };

    const onMove = (x, y, ev) => {
      if (startY === null) return;
      const curDy = y - startY;
      const curDx = Math.abs(x - startX);
      if (curDy < -12 && Math.abs(curDy) > curDx * 1.1) {
        swipingUp = true;
        dy = curDy;
        if (ev && ev.cancelable) ev.preventDefault();
        panelEl.style.transform = `translateY(${curDy}px)`;
      } else if (swipingUp && curDy < 0) {
        dy = curDy;
        if (ev && ev.cancelable) ev.preventDefault();
        panelEl.style.transform = `translateY(${curDy}px)`;
      }
    };

    const onEnd = () => {
      if (startY === null) return;
      const elapsed = Math.max(1, Date.now() - startTs);
      const velocity = dy / elapsed;
      panelEl.style.transition = '';
      if (swipingUp && (dy < -42 || velocity < -0.35)) {
        onClose();
      } else {
        panelEl.style.transform = '';
      }
      startY = null;
      startX = null;
      dy = 0;
      swipingUp = false;
    };

    panelEl.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      onStart(e.touches[0].clientX, e.touches[0].clientY, e.target, true);
    }, { passive: true });
    panelEl.addEventListener('touchmove', (e) => {
      if (!usingTouch || e.touches.length !== 1) return;
      onMove(e.touches[0].clientX, e.touches[0].clientY, e);
    }, { passive: false });
    panelEl.addEventListener('touchend', () => { if (usingTouch) onEnd(); });
    panelEl.addEventListener('touchcancel', () => { if (usingTouch) onEnd(); });

    panelEl.addEventListener('mousedown', (e) => {
      if (usingTouch) return;
      onStart(e.clientX, e.clientY, e.target, false);
    });
    window.addEventListener('mousemove', (e) => {
      if (usingTouch || startY === null) return;
      onMove(e.clientX, e.clientY, null);
    });
    window.addEventListener('mouseup', () => {
      if (usingTouch || startY === null) return;
      onEnd();
    });
  }

  // 4) Swipe UP anywhere on Notification Center to close cleanly!
  attachSwipeUpClose(els.notifCenter, '#nc-clear-btn', () => closeNotifCenter());

  // 5) Swipe UP anywhere on Control Center (outside vertical sliders) to close!
  attachSwipeUpClose(els.controlCenter, '.cc-vslider, button', () => closeControlCenter());

  els.ncCloseBtn.addEventListener('click', () => closeNotifCenter());
  els.ncClearBtn.addEventListener('click', () => {
    sound.playTap();
    state.notifications = [];
    renderNotifCenter();
  });
  els.ccCloseTop.addEventListener('click', () => closeControlCenter());
  els.ccCloseBtn.addEventListener('click', () => closeControlCenter());

  // Wire Control Center interactive tiles & vertical sliders!
  els.ccAirplane.addEventListener('click', () => {
    sound.playTap();
    state.ccAirplane = !state.ccAirplane;
    syncControlCenterUi();
  });
  els.ccCellular.addEventListener('click', () => {
    sound.playTap();
    state.ccAirplane = false;
    state.ccCellular = !state.ccCellular;
    syncControlCenterUi();
  });
  els.ccWifi.addEventListener('click', () => {
    sound.playTap();
    state.ccAirplane = false;
    state.ccWifi = !state.ccWifi;
    syncControlCenterUi();
  });
  els.ccBluetooth.addEventListener('click', () => {
    sound.playTap();
    state.ccBluetooth = !state.ccBluetooth;
    syncControlCenterUi();
  });
  els.ccRotlock.addEventListener('click', () => {
    sound.playTap();
    state.ccRotLock = !state.ccRotLock;
    syncControlCenterUi();
  });
  els.ccTheme.addEventListener('click', () => {
    toggleTheme();
    syncControlCenterUi();
  });
  els.ccDnd.addEventListener('click', () => {
    sound.playTap();
    state.ccDnd = !state.ccDnd;
    syncControlCenterUi();
  });
  els.ccTorch.addEventListener('click', () => toggleRealTorch());
  els.ccMute.addEventListener('click', () => {
    toggleSound();
    syncControlCenterUi();
  });
  els.ccCalc.addEventListener('click', () => {
    closeControlCenter(true);
    if (state.unlocked) openApp('calculator');
    else openPasscodeSheet();
  });
  els.ccCam.addEventListener('click', () => {
    closeControlCenter(true);
    if (state.unlocked) openApp('camera');
    else showToast(`${svgIcon('camera', 14)} <span>Appareil photo verrouillé</span>`, false, 1400);
  });

  // Control Center Music controls
  const playCurrentTrack = () => {
    const tracks = getAllMusicTracks();
    const t = tracks[(state.musicIndex || 0) % tracks.length];
    sound.stopMusic();
    sound.stopCustomAudio();
    if (t && t.audioSrc) sound.playCustomAudio(t.audioSrc);
    else sound.startMusic();
  };
  els.ccMPlay.addEventListener('click', () => {
    state.musicPlaying = !state.musicPlaying;
    if (state.musicPlaying) playCurrentTrack();
    else { sound.stopMusic(); sound.stopCustomAudio(); }
    syncControlCenterUi();
  });
  els.ccMPrev.addEventListener('click', () => {
    sound.playTap();
    const tracks = getAllMusicTracks();
    state.musicIndex = ((state.musicIndex || 0) - 1 + tracks.length) % tracks.length;
    if (state.musicPlaying) playCurrentTrack();
    syncControlCenterUi();
  });
  els.ccMNext.addEventListener('click', () => {
    sound.playTap();
    const tracks = getAllMusicTracks();
    state.musicIndex = ((state.musicIndex || 0) + 1) % tracks.length;
    if (state.musicPlaying) playCurrentTrack();
    syncControlCenterUi();
  });

  // Interactive Vertical Liquid Glass Sliders (Brightness & Volume)
  function wireVSlider(el, onVal) {
    let active = false;
    const apply = (clientY) => {
      const rect = el.getBoundingClientRect();
      const ratio = 1 - (clientY - rect.top) / rect.height;
      onVal(Math.max(0, Math.min(1, ratio)));
    };
    el.addEventListener('pointerdown', (e) => {
      active = true;
      el.setPointerCapture?.(e.pointerId);
      apply(e.clientY);
    });
    el.addEventListener('pointermove', (e) => {
      if (active) apply(e.clientY);
    });
    el.addEventListener('pointerup', () => { active = false; });
    el.addEventListener('pointercancel', () => { active = false; });
  }

  wireVSlider(els.ccBrightSlider, (v) => {
    state.brightness = Math.max(0.18, v);
    els.ccBrightFill.style.height = `${Math.round(state.brightness * 100)}%`;
    els.brightnessVeil.style.opacity = String((1 - state.brightness) * 0.78);
  });

  wireVSlider(els.ccVolSlider, (v) => {
    sound.setVolume(v);
    els.ccVolFill.style.height = `${Math.round(v * 100)}%`;
    els.ccMute.classList.toggle('active', !sound.enabled);
    updateCompanionSoundIcon();
  });
}

/* ==================== VISAGE ID, LOCK SCREEN & PROGRESSIVE LOCKOUT ==================== */
function triggerFaceIdAttempt() {
  if (state.unlocked) return;
  els.lockFaceIdStatus.classList.remove('failed');
  els.lockPadlock.innerHTML = svgIcon('lock', 13);
  els.lockFaceIdMsg.textContent = 'Visage ID…';
  showToast(`${svgIcon('user', 14)} <span>Scan Visage ID…</span>`, false, 1000);

  setTimeout(() => {
    if (state.unlocked) return;
    sound.playError();
    els.lockFaceIdStatus.classList.add('failed');
    els.lockFaceIdMsg.textContent = 'Visage ID incorrect';
    showToast(`<span style="color:#ff453a">${svgIcon('close', 14)}</span><span style="color:#ff948e">Visage ID non reconnu</span>`, true, 2100);
  }, 950);
}

function updateLockoutUi() {
  const remainingMs = state.lockoutUntil - Date.now();
  const keyBtns = els.pcKeypad.querySelectorAll('.pc-key');
  if (remainingMs > 0) {
    const secs = Math.ceil(remainingMs / 1000);
    els.pcKeypad.classList.add('locked');
    keyBtns.forEach((b) => (b.disabled = true));
    els.pcLockoutBanner.classList.remove('hidden');
    els.pcLockoutBanner.textContent = `pPhone bloqué — Réessayez dans ${secs} s`;
    els.pcTitle.textContent = 'Trop de tentatives';
    els.pcTitle.style.color = '#ff7b74';
    return true;
  }
  els.pcKeypad.classList.remove('locked');
  keyBtns.forEach((b) => (b.disabled = false));
  els.pcLockoutBanner.classList.add('hidden');
  if (lockoutInterval) {
    clearInterval(lockoutInterval);
    lockoutInterval = null;
    els.pcTitle.textContent = 'Saisir le code';
    els.pcTitle.style.color = '#fff';
  }
  return false;
}

function startLockout(seconds) {
  state.lockoutUntil = Date.now() + seconds * 1000;
  updateLockoutUi();
  if (lockoutInterval) clearInterval(lockoutInterval);
  lockoutInterval = setInterval(updateLockoutUi, 250);
}

function openPasscodeSheet() {
  if (state.unlocked) return;
  sound.playTap();
  state.passcodeOpen = true;
  phonePasscodeInput = '';
  updatePhonePasscodeDots();
  if (!updateLockoutUi()) {
    els.pcTitle.textContent = 'Saisir le code';
    els.pcTitle.style.color = '#fff';
  }
  els.passcodeSheet.classList.remove('hidden');
  updateCancelButtonLabel();
}

function closePasscodeSheet() {
  sound.playTap(0.85);
  state.passcodeOpen = false;
  phonePasscodeInput = '';
  hideAnimated(els.passcodeSheet, 230);
}

function updatePhonePasscodeDots() {
  const dots = els.pcDots.querySelectorAll('.pc-dot');
  dots.forEach((d, idx) => d.classList.toggle('filled', idx < phonePasscodeInput.length));
}

function updateCancelButtonLabel() {
  els.pcCancelBtn.textContent = phonePasscodeInput.length > 0 ? 'Effacer' : 'Annuler';
}

function handlePhonePasscodeDigit(digit) {
  if (Date.now() < state.lockoutUntil) return;
  if (phonePasscodeInput.length >= 4) return;
  sound.playTap(1.08);
  phonePasscodeInput += digit;
  updatePhonePasscodeDots();
  updateCancelButtonLabel();

  if (phonePasscodeInput.length === 4) {
    if (phonePasscodeInput === PASSCODE_PHONE) {
      state.failedPasscodeCount = 0;
      state.lockoutUntil = 0;
      unlockPhone();
    } else {
      sound.playError();
      state.failedPasscodeCount += 1;
      els.pcDots.classList.remove('shake');
      void els.pcDots.offsetWidth;
      els.pcDots.classList.add('shake');

      if (state.failedPasscodeCount === 5) startLockout(15);
      else if (state.failedPasscodeCount >= 6) startLockout(30);
      else {
        els.pcTitle.textContent = `Code incorrect (${state.failedPasscodeCount}/5)`;
        els.pcTitle.style.color = '#ff7b74';
      }

      setTimeout(() => {
        phonePasscodeInput = '';
        updatePhonePasscodeDots();
        updateCancelButtonLabel();
      }, 360);
    }
  }
}

function unlockPhone() {
  sound.playUnlock();
  state.unlocked = true;
  state.passcodeOpen = false;
  state.emergencyOpen = false;
  els.passcodeSheet.classList.add('hidden');
  els.emergencySheet.classList.add('hidden');
  els.lockScreen.classList.add('hidden');
  els.homeScreen.classList.remove('hidden');
  els.homePillHitbox.classList.remove('hidden');
  showToast(`<span style="color:#30d158">${svgIcon('unlock', 14)}</span><span>Déverrouillé</span>`, false, 1500);
  renderHomeGrid();
  updateCompanionPanel();
  triggerAutoSave(true);
  setTimeout(() => triggerGlitchBurst(false), 420);
}

function lockPhone() {
  sound.playLock();
  sound.stopMemoAudio();
  sound.stopCustomAudio();
  runAppCleanup();
  closeVirtualKeyboard(true);
  closeRecentsView(true);
  closeControlCenter(true);
  closeNotifCenter(true);
  state.unlocked = false;
  state.activeApp = null;
  state.passcodeOpen = false;
  state.emergencyOpen = false;
  state.editMode = false;
  state.openFolderId = null;
  setMajorChoiceFx(false);
  els.homePillHitbox.classList.add('hidden');
  els.folderModal.classList.add('hidden');
  els.homeEditBar.classList.add('hidden');
  els.appViewport.classList.add('hidden');
  els.homeScreen.classList.add('hidden');
  els.passcodeSheet.classList.add('hidden');
  els.emergencySheet.classList.add('hidden');
  els.lockScreen.classList.remove('hidden');
  applyTheme();
  setTimeout(triggerFaceIdAttempt, 350);
}

/* ==================== SWIPE UP GESTURE ON LOCK SCREEN ==================== */
function initSwipeToUnlock() {
  let startY = null;
  let dragging = false;

  els.lockScreen.addEventListener('pointerdown', (e) => {
    if (state.passcodeOpen || state.emergencyOpen || state.unlocked || state.notifCenterOpen || state.controlCenterOpen) return;
    if (e.target.closest('button')) return;
    startY = e.clientY;
    dragging = true;
  });

  els.lockScreen.addEventListener('pointermove', (e) => {
    if (!dragging || startY === null) return;
    const dy = startY - e.clientY;
    if (dy > 48) {
      dragging = false;
      startY = null;
      openPasscodeSheet();
    }
  });

  els.lockScreen.addEventListener('pointerup', () => { dragging = false; startY = null; });
  els.lockSwipeZone.addEventListener('click', openPasscodeSheet);
  els.lockScreen.querySelectorAll('[data-open-passcode]').forEach((el) => {
    el.addEventListener('click', openPasscodeSheet);
  });
}

/* ==================== EMERGENCY CONTACTS & CALL SYSTEM ==================== */
function renderEmergencyContacts() {
  els.emContactsList.innerHTML = EMERGENCY_CONTACTS.map(
    (c) => `
      <button type="button" class="em-contact-card liquid-glass" data-em-id="${c.id}">
        <div class="em-avatar" style="background:${c.avatarColor}">${c.avatarText}</div>
        <div class="em-info">
          <div class="em-name">${c.name}</div>
          <div class="em-rel">${c.relation} • Contact d’urgence</div>
          <div class="em-phone">${c.phone}</div>
        </div>
        <div class="em-call-pill">${svgIcon('phone', 18)}</div>
      </button>
    `
  ).join('');

  els.emContactsList.querySelectorAll('[data-em-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const contact = EMERGENCY_CONTACTS.find((c) => c.id === btn.dataset.emId);
      if (contact) startCall(contact);
    });
  });
}

function openEmergencySheet() {
  sound.playTap();
  state.emergencyOpen = true;
  renderEmergencyContacts();
  els.emergencySheet.classList.remove('hidden');
}

function closeEmergencySheet() {
  sound.playTap(0.85);
  state.emergencyOpen = false;
  hideAnimated(els.emergencySheet, 230);
}

let callDurationInterval = null;
let callNodeTimeout = null;
let callChoiceInterval = null;
let activeCallToken = 0;

function normCallKey(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function findCustomCallAudio(contact) {
  const appels = (USER_MEDIA && USER_MEDIA.appels) || {};
  const digits = String(contact.phone || '').replace(/\D/g, '');
  const candidates = [normCallKey(contact.id), normCallKey(contact.name), digits].filter(Boolean);
  for (const key of candidates) {
    if (appels[key]) return appels[key];
  }
  return null;
}

function findCallScenario(contact) {
  const list = (USER_MEDIA && USER_MEDIA.scenarios && USER_MEDIA.scenarios.appels) || [];
  const digits = String(contact.phone || '').replace(/\D/g, '');
  const idKey = normCallKey(contact.id);
  const nameKey = normCallKey(contact.name);
  return (
    list.find((sc) => {
      const scId = normCallKey(sc.contactId || sc.id || sc._fileKey);
      const scName = normCallKey(sc.nom);
      const scNum = String(sc.numero || '').replace(/\D/g, '');
      return (
        (idKey && scId === idKey) ||
        (nameKey && scName && scName === nameKey) ||
        (digits && scNum && scNum === digits)
      );
    }) || null
  );
}

function resolveCallAudioSrc(audioRef) {
  if (!audioRef) return null;
  if (/^(\.\/|\/|https?:)/i.test(audioRef)) return audioRef;
  const appels = (USER_MEDIA && USER_MEDIA.appels) || {};
  const withoutExt = String(audioRef).replace(/\.[^.]+$/, '');
  const norm = normCallKey(withoutExt);
  if (appels[norm]) return appels[norm];
  return `./media/appels/${encodeURIComponent(audioRef)}`;
}

function clearCallTimers() {
  clearTimeout(callTimeout);
  clearTimeout(callNodeTimeout);
  clearInterval(callDurationInterval);
  clearInterval(callChoiceInterval);
  callDurationInterval = null;
  callChoiceInterval = null;
  callNodeTimeout = null;
}

function startLiveCallTimer() {
  clearInterval(callDurationInterval);
  let secs = 0;
  els.callStatus.textContent = '00:00';
  callDurationInterval = setInterval(() => {
    secs += 1;
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    els.callStatus.textContent = `${m}:${s}`;
  }, 1000);
}

function runInteractiveCall(contact, scenario, token) {
  const speakerLabel = (scenario.nom || contact.name || 'Interlocuteur').toUpperCase();
  els.callScreen.classList.add('live-dialogue');
  els.callLiveWrap.classList.remove('hidden');
  els.callChoicesPanel.classList.add('hidden');
  startLiveCallTimer();

  const finishCall = (endLabel = "L'interlocuteur a raccroché") => {
    if (token !== activeCallToken) return;
    clearCallTimers();
    sound.stopCustomAudio();
    sound.playTap(0.7);
    els.callWave.classList.remove('speaking');
    els.callChoicesPanel.classList.add('hidden');
    els.callStatus.textContent = endLabel;
    els.callRetryBtn.classList.remove('hidden');
  };

  const showChoices = (node) => {
    if (token !== activeCallToken) return;
    const rawChoices = Array.isArray(node.choix) ? node.choix : [];
    const choices = rawChoices.filter((ch) => {
      if (ch.siSouvenir && !state.storyFlags.has(ch.siSouvenir)) return false;
      if (ch.siPasSouvenir && state.storyFlags.has(ch.siPasSouvenir)) return false;
      return true;
    });
    if (!choices.length) {
      if (node.suivant && node.suivant !== 'raccrocher') {
        callNodeTimeout = setTimeout(() => playNode(node.suivant), 550);
      } else {
        finishCall(node.messageFin || "L'interlocuteur a raccroché");
      }
      return;
    }

    const hasMajor = Boolean(node.choixMajeur || choices.some((ch) => ch.majeur));
    setMajorChoiceFx(hasMajor);

    els.callWave.classList.remove('speaking');
    els.callSpeechSpeaker.textContent = hasMajor ? 'CHOIX IMPORTANT — RÉPONDS VITE' : `${speakerLabel} ATTEND TA RÉPONSE…`;

    const totalSec = Number(node.tempsReponse) > 0 ? Number(node.tempsReponse) : 5;
    const totalMs = totalSec * 1000;
    const startedAt = Date.now();
    let lastWholeSec = Math.ceil(totalSec);

    els.callChoicesList.innerHTML = choices
      .map((ch, i) => {
        const isMaj = Boolean(node.choixMajeur || ch.majeur);
        return `<button type="button" class="call-choice-btn ${isMaj ? 'choice-major' : ''}" data-call-choice="${i}">${ch.texte || ch.text || '...'}</button>`;
      })
      .join('');

    els.callTimerSec.textContent = `${totalSec.toFixed(1)} s`;
    els.callTimerSec.classList.remove('warn', 'urgent');
    els.callTimerBar.style.width = '100%';
    els.callTimerBar.classList.remove('warn', 'urgent');
    els.callChoicesPanel.classList.remove('is-closing');
    els.callChoicesPanel.classList.remove('hidden');

    let picked = false;
    const resolveChoice = (choice, timedOut = false) => {
      if (picked || token !== activeCallToken) return;
      picked = true;
      setMajorChoiceFx(false);
      clearInterval(callChoiceInterval);
      callChoiceInterval = null;
      hideAnimated(els.callChoicesPanel, 180);

      if (timedOut) {
        sound.playError();
        els.callSpeechCard.classList.add('player-turn');
        els.callSpeechSpeaker.textContent = 'SILENCE — TEMPS ÉCOULÉ';
        els.callSpeechText.textContent = '… (tu n’as pas répondu à temps)';
        const nextId = node.siTempsEcoule || null;
        callNodeTimeout = setTimeout(() => {
          if (token !== activeCallToken) return;
          els.callSpeechCard.classList.remove('player-turn');
          if (nextId && nextId !== 'raccrocher') playNode(nextId);
          else finishCall("L'interlocuteur a raccroché");
        }, 900);
        return;
      }

      sound.playTap(1.1);
      if (choice.indice) discoverClue(choice.indice);
      if (choice.souvenir) state.storyFlags.add(choice.souvenir);
      if (choice.tagChoix || choice.souvenir) {
        state.choicesMade.push(choice.tagChoix || choice.souvenir);
        updateCompanionPanel();
      }
      if (choice.notificationConsequence || choice.majeur || node.choixMajeur) {
        showConsequenceBanner(choice.notificationConsequence || 'Cette action aura des conséquences…');
      }
      if (Array.isArray(choice.consequences) && choice.consequences.length) {
        executeCrossConversationTriggers(choice.consequences);
      }
      advanceRecovery(12);

      els.callSpeechCard.classList.add('player-turn');
      els.callSpeechSpeaker.textContent = 'TOI';
      els.callSpeechText.textContent = `« ${choice.texte || choice.text} »`;

      const nextId = choice.suivant;
      callNodeTimeout = setTimeout(() => {
        if (token !== activeCallToken) return;
        els.callSpeechCard.classList.remove('player-turn');
        if (nextId && nextId !== 'raccrocher') playNode(nextId);
        else finishCall('Appel terminé');
      }, 950);
    };

    els.callChoicesList.querySelectorAll('[data-call-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.callChoice, 10);
        resolveChoice(choices[idx], false);
      });
    });

    callChoiceInterval = setInterval(() => {
      if (token !== activeCallToken || picked) {
        clearInterval(callChoiceInterval);
        return;
      }
      const leftMs = Math.max(0, totalMs - (Date.now() - startedAt));
      const leftSec = leftMs / 1000;
      const pct = (leftMs / totalMs) * 100;
      els.callTimerSec.textContent = `${leftSec.toFixed(1)} s`;
      els.callTimerBar.style.width = `${pct.toFixed(1)}%`;

      const isUrgent = leftSec <= 1.6;
      const isWarn = !isUrgent && leftSec <= totalSec * 0.5;
      els.callTimerSec.classList.toggle('warn', isWarn);
      els.callTimerSec.classList.toggle('urgent', isUrgent);
      els.callTimerBar.classList.toggle('warn', isWarn);
      els.callTimerBar.classList.toggle('urgent', isUrgent);

      const whole = Math.ceil(leftSec);
      if (whole < lastWholeSec && whole > 0 && whole <= 3) {
        lastWholeSec = whole;
        sound.playTap(whole === 1 ? 1.45 : 1.15);
      }
      if (leftMs <= 0) {
        resolveChoice(null, true);
      }
    }, 50);
  };

  const playNode = (nodeId) => {
    if (token !== activeCallToken) return;
    const node = scenario.etapes && scenario.etapes[nodeId];
    if (!node) {
      finishCall('Appel terminé');
      return;
    }

    els.callChoicesPanel.classList.add('hidden');
    els.callSpeechCard.classList.remove('player-turn');
    els.callSpeechSpeaker.textContent = `${speakerLabel} PARLE…`;
    els.callSpeechText.textContent = node.texte || '';
    els.callWave.classList.add('speaking');
    if (node.indice) discoverClue(node.indice);

    const onSpeechDone = () => {
      if (token !== activeCallToken) return;
      if (node.fin) {
        finishCall(node.messageFin || "L'interlocuteur a raccroché");
      } else {
        showChoices(node);
      }
    };

    const audioSrc = resolveCallAudioSrc(node.audio);
    if (audioSrc) {
      let finished = false;
      const doneOnce = () => {
        if (finished) return;
        finished = true;
        clearTimeout(callNodeTimeout);
        onSpeechDone();
      };
      sound.playCustomAudio(audioSrc, doneOnce);
      // Fallback safety timer in case audio is missing or blocked
      const fallbackMs = Math.max(3000, (Number(node.dureeSecondes) || 6) * 1000 + 2000);
      callNodeTimeout = setTimeout(() => {
        if (!sound.customAudio || sound.customAudio.paused || sound.customAudio.readyState === 0) {
          doneOnce();
        }
      }, fallbackMs);
    } else {
      const autoSec = Math.max(2.1, Math.min(5.5, String(node.texte || '').length * 0.042));
      const waitMs = (Number(node.dureeSecondes) > 0 ? Number(node.dureeSecondes) : autoSec) * 1000;
      callNodeTimeout = setTimeout(onSpeechDone, waitMs);
    }
  };

  playNode(scenario.etapeDepart || 'debut');
}

function startCall(contact) {
  activeCallToken += 1;
  const token = activeCallToken;
  clearCallTimers();
  sound.stopRingback();
  sound.stopMusic();
  sound.stopCustomAudio();
  state.musicPlaying = false;
  activeCallContact = contact;

  els.callScreen.classList.remove('live-dialogue');
  els.callLiveWrap.classList.add('hidden');
  els.callChoicesPanel.classList.add('hidden');
  els.callWave.classList.remove('speaking');
  els.callAvatar.style.background = contact.avatarColor || '#3a3a3c';
  els.callAvatar.innerHTML = contact.id === 'police' ? svgIcon('alert', 34) : (contact.avatarText || svgIcon('user', 34));
  els.callName.textContent = contact.name;
  els.callStatus.textContent = 'appel en cours…';
  els.callVoicemailBox.classList.add('hidden');
  els.callRetryBtn.classList.add('hidden');
  els.callScreen.classList.remove('hidden');

  showToast(`<span style="color:#30d158">${svgIcon('phone', 14)}</span><span>${contact.name}</span>`, false, 2000);

  const now = new Date();
  const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const callScenario = findCallScenario(contact);
  const customAudioSrc = !callScenario ? findCustomCallAudio(contact) : null;

  state.callRecents.unshift({
    id: `call-${Date.now()}`,
    contactId: contact.id,
    name: contact.name,
    sub: callScenario || customAudioSrc ? 'Appel sortant' : 'Appel sortant • Aucune réponse',
    time: t,
    type: 'outgoing',
    count: 1,
  });

  if (callScenario) {
    const ringMs = Number(callScenario.sonneriesMs) > 0 ? Number(callScenario.sonneriesMs) : 2800;
    sound.startRingback((ringNum) => {
      if (token !== activeCallToken) return;
      els.callStatus.textContent = ringNum === 1 ? 'appel en cours…' : 'sonnerie…';
    });
    callTimeout = setTimeout(() => {
      if (token !== activeCallToken) return;
      sound.stopRingback();
      runInteractiveCall(contact, callScenario, token);
    }, ringMs);
    return;
  }

  if (customAudioSrc) {
    sound.startRingback((ringNum) => {
      els.callStatus.textContent = ringNum === 1 ? 'appel en cours…' : 'sonnerie…';
    });
    callTimeout = setTimeout(() => {
      if (token !== activeCallToken) return;
      sound.stopRingback();
      startLiveCallTimer();
      sound.playCustomAudio(customAudioSrc, () => {
        clearCallTimers();
        els.callStatus.textContent = 'Appel terminé';
        els.callRetryBtn.classList.remove('hidden');
      });
    }, 3200);
    return;
  }

  if (contact.answerBehavior === 'busy-eerie') {
    sound.startRingback((ringNum) => {
      els.callStatus.textContent = `sonnerie… (${ringNum})`;
    });
    callTimeout = setTimeout(() => {
      if (token !== activeCallToken) return;
      sound.stopRingback();
      sound.playError();
      els.callStatus.textContent = 'Appel rejeté';
      els.callVoicemailText.textContent = contact.voicemailTranscript;
      els.callVoicemailBox.classList.remove('hidden');
      els.callRetryBtn.classList.remove('hidden');
    }, 4200);
    return;
  }

  sound.startRingback((ringNum) => {
    els.callStatus.textContent = ringNum === 1 ? 'appel en cours…' : 'sonnerie…';
  });

  callTimeout = setTimeout(() => {
    if (token !== activeCallToken) return;
    sound.stopRingback();
    sound.playVoicemailBeep();
    els.callStatus.textContent = 'Aucune réponse — Messagerie';
    if (contact.voicemailTranscript) {
      els.callVoicemailText.textContent = contact.voicemailTranscript;
      els.callVoicemailBox.classList.remove('hidden');
    }
    els.callRetryBtn.classList.remove('hidden');
  }, 9400);
}

function endCall() {
  activeCallToken += 1;
  clearCallTimers();
  setMajorChoiceFx(false);
  sound.stopRingback();
  sound.stopCustomAudio();
  sound.playTap(0.75);
  els.callWave.classList.remove('speaking');
  els.callChoicesPanel.classList.add('hidden');
  hideAnimated(els.callScreen, 230, () => {
    els.callScreen.classList.remove('live-dialogue');
    els.callLiveWrap.classList.add('hidden');
  });
  activeCallContact = null;
}

/* ==================== HOME SCREEN, DRAG-TO-MOVE & FOLDERS ==================== */
function getUnreadMessagesCount() {
  return state.conversations.reduce((acc, c) => acc + (c.unread || 0), 0);
}

function isAppLocked(appId) {
  if (appId === 'photos') return !state.photosUnlocked;
  if (appId === 'notes') return !state.notesUnlocked;
  return false;
}

function buildAppTile(app, extraAttrs = '') {
  let badgeHtml = '';
  if (app.id === 'messages') {
    const count = getUnreadMessagesCount();
    if (count > 0) badgeHtml = `<span class="app-badge">${count}</span>`;
  } else if (app.id === 'phone') {
    badgeHtml = `<span class="app-badge">5</span>`;
  } else if (app.id === 'kefa' && !state.readKefaDms.has('dm-k')) {
    badgeHtml = `<span class="app-badge">1</span>`;
  }

  const lockDot =
    app.lockedBadge && isAppLocked(app.id)
      ? `<span class="app-lock-dot" title="Protégée par un code">${svgIcon('lock', 10)}</span>`
      : '';

  return `
    <button type="button" class="app-icon-tile ${state.editMode ? 'jiggle' : ''}" data-open-app="${app.id}" ${extraAttrs}>
      <div class="app-squircle" style="background:${app.bg}">
        ${renderAppArt(app)}
        ${badgeHtml}
        ${lockDot}
      </div>
      <span class="app-label">${app.name}</span>
    </button>
  `;
}

function buildFolderTile(folder, idx) {
  const previewApps = folder.apps.slice(0, 4).map(getAppDef).filter(Boolean);
  return `
    <button type="button" class="app-icon-tile ${state.editMode ? 'jiggle' : ''}" data-folder-id="${folder.id}" data-layout-idx="${idx}">
      <div class="app-squircle folder-squircle">
        ${previewApps
          .map((a) => `<div class="folder-mini-ico" style="background:${a.bg}">${renderAppArt(a)}</div>`)
          .join('')}
      </div>
      <span class="app-label">${folder.name}</span>
    </button>
  `;
}

function guessFolderName(idA, idB) {
  const games = new Set(['flappypatate', 'patatebocal', 'stickgrappin', 'groinsaut']);
  const social = new Set(['kefa', 'messages', 'phone', 'amazoof']);
  if (games.has(idA) && games.has(idB)) return 'Jeux';
  if (social.has(idA) && social.has(idB)) return 'Réseaux';
  return 'Dossier';
}

function exitEditMode() {
  state.editMode = false;
  els.homeEditBar.classList.add('hidden');
  renderHomeGrid();
}

function openFolderModal(folderId) {
  const folder = state.homeLayout.find((x) => x.type === 'folder' && x.id === folderId);
  if (!folder) return;
  sound.playTap(1.05);
  state.openFolderId = folderId;
  els.folderNameInput.value = folder.name;
  renderFolderContents(folder);
  els.folderModal.classList.remove('hidden');
}

function renderFolderContents(folder) {
  els.folderModalGrid.innerHTML = folder.apps
    .map((appId) => {
      const app = getAppDef(appId);
      if (!app) return '';
      return `
        <div style="display:flex;flex-direction:column;align-items:center;gap:3px;">
          ${buildAppTile(app)}
          ${state.editMode ? `<button type="button" class="folder-eject-btn" data-eject-app="${app.id}">Sortir</button>` : ''}
        </div>
      `;
    })
    .join('');

  els.folderModalGrid.querySelectorAll('[data-open-app]').forEach((b) => {
    b.addEventListener('click', () => {
      if (state.editMode) return;
      els.folderModal.classList.add('hidden');
      state.openFolderId = null;
      openApp(b.dataset.openApp);
    });
  });

  els.folderModalGrid.querySelectorAll('[data-eject-app]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      const ejectId = b.dataset.ejectApp;
      folder.apps = folder.apps.filter((id) => id !== ejectId);
      state.homeLayout.push({ type: 'app', id: ejectId });
      if (folder.apps.length <= 1) {
        const fIdx = state.homeLayout.findIndex((x) => x.id === folder.id);
        if (fIdx >= 0) {
          if (folder.apps.length === 1) state.homeLayout[fIdx] = { type: 'app', id: folder.apps[0] };
          else state.homeLayout.splice(fIdx, 1);
        }
        els.folderModal.classList.add('hidden');
        state.openFolderId = null;
      } else {
        renderFolderContents(folder);
      }
      saveHomeLayout(state.homeLayout);
      renderHomeGrid();
    });
  });
}

function bindSafeTap(el, onTap) {
  let sx = 0;
  let sy = 0;
  let moved = false;
  el.addEventListener('pointerdown', (e) => {
    sx = e.clientX;
    sy = e.clientY;
    moved = false;
  });
  el.addEventListener('pointermove', (e) => {
    if (Math.hypot(e.clientX - sx, e.clientY - sy) > 10) moved = true;
  });
  el.addEventListener('pointerup', (e) => {
    if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) < 10) onTap(e);
  });
}

function renderHomeGrid() {
  els.appGrid.innerHTML = state.homeLayout
    .map((item, idx) => {
      if (item.type === 'folder') return buildFolderTile(item, idx);
      const app = getAppDef(item.id);
      if (!app) return '';
      return buildAppTile(app, `data-layout-idx="${idx}"`);
    })
    .join('');

  els.homeDock.innerHTML = DOCK_APPS.map((a) => buildAppTile(a)).join('');

  els.homeDock.querySelectorAll('[data-open-app]').forEach((btn) => {
    bindSafeTap(btn, () => openApp(btn.dataset.openApp));
  });
  document.querySelectorAll('.ios-widget[data-open-app]').forEach((w) => {
    if (!w.dataset.tapBound) {
      w.dataset.tapBound = '1';
      bindSafeTap(w, () => openApp(w.dataset.openApp));
    }
  });

  if (els.homeContent && !els.homeContent.dataset.bgBound) {
    els.homeContent.dataset.bgBound = '1';
    els.homeContent.addEventListener('click', (e) => {
      if (state.editMode && !e.target.closest('.app-icon-tile, .ios-widget, #home-edit-bar')) {
        exitEditMode();
      }
    });
  }

  let lastTouchTs = 0;

  els.appGrid.querySelectorAll('[data-layout-idx]').forEach((tile) => {
    const idx = parseInt(tile.dataset.layoutIdx, 10);
    let holdTimer = null;
    let dragging = false;
    let moved = false;
    let active = false;
    let startX = 0;
    let startY = 0;
    let curX = 0;
    let curY = 0;
    let ghost = null;
    let hoverIdx = null;
    let hoverMode = null;

    tile.addEventListener('contextmenu', (e) => e.preventDefault());

    const clearHoverClasses = () => {
      els.appGrid.querySelectorAll('.merge-target, .reorder-target').forEach((el) => {
        el.classList.remove('merge-target', 'reorder-target');
      });
    };

    const startDrag = (clientX, clientY) => {
      if (!active) return;
      dragging = true;
      moved = true;
      if (!state.editMode) {
        state.editMode = true;
        els.homeEditBar.classList.remove('hidden');
        els.appGrid.querySelectorAll('.app-icon-tile').forEach((t) => t.classList.add('jiggle'));
      }
      if (els.homeContent) els.homeContent.classList.add('is-dragging-icon');
      tile.classList.add('dragging');
      ghost = tile.cloneNode(true);
      ghost.classList.add('drag-ghost');
      ghost.classList.remove('dragging', 'jiggle');
      ghost.style.left = `${clientX}px`;
      ghost.style.top = `${clientY - 12}px`;
      document.body.appendChild(ghost);
      sound.playTap(1.15);
      if (navigator.vibrate) try { navigator.vibrate(25); } catch (_) {}
    };

    const cleanupDrag = () => {
      clearTimeout(holdTimer);
      holdTimer = null;
      active = false;
      dragging = false;
      tile.classList.remove('dragging');
      if (els.homeContent) els.homeContent.classList.remove('is-dragging-icon');
      clearHoverClasses();
      if (ghost) { ghost.remove(); ghost = null; }
    };

    const updateHitTest = (x, y) => {
      clearHoverClasses();
      hoverIdx = null;
      hoverMode = null;

      const draggedItem = state.homeLayout[idx];
      const tiles = Array.from(els.appGrid.querySelectorAll('[data-layout-idx]'));
      let bestTile = null;
      let bestIdx = null;
      let bestDist = Infinity;
      let insideRect = false;

      for (const other of tiles) {
        const oIdx = parseInt(other.dataset.layoutIdx, 10);
        if (oIdx === idx) continue;
        const rect = other.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(x - cx, y - cy);
        const inside = x >= rect.left - 8 && x <= rect.right + 8 && y >= rect.top - 8 && y <= rect.bottom + 8;
        if (inside && dist < bestDist) {
          bestDist = dist;
          bestTile = other;
          bestIdx = oIdx;
          insideRect = true;
        } else if (!insideRect && dist < 74 && dist < bestDist) {
          bestDist = dist;
          bestTile = other;
          bestIdx = oIdx;
        }
      }

      if (bestTile !== null && bestIdx !== null) {
        const rect = bestTile.getBoundingClientRect();
        hoverIdx = bestIdx;
        if (draggedItem && draggedItem.type === 'app' && bestDist < rect.width * 0.46) {
          hoverMode = 'merge';
          bestTile.classList.add('merge-target');
        } else {
          hoverMode = 'reorder';
          bestTile.classList.add('reorder-target');
        }
      }
    };

    const handleStart = (x, y) => {
      active = true;
      startX = x;
      startY = y;
      curX = x;
      curY = y;
      moved = false;
      dragging = false;
      hoverIdx = null;
      hoverMode = null;
      const delay = state.editMode ? 90 : 340;
      holdTimer = setTimeout(() => startDrag(curX, curY), delay);
    };

    const handleMove = (x, y, ev) => {
      if (!active) return;
      curX = x;
      curY = y;
      if (!dragging) {
        if (Math.hypot(x - startX, y - startY) > 10) {
          moved = true;
          clearTimeout(holdTimer);
          holdTimer = null;
        }
        return;
      }
      if (ev && ev.cancelable) ev.preventDefault();
      if (ghost) {
        ghost.style.left = `${x}px`;
        ghost.style.top = `${y - 12}px`;
      }
      updateHitTest(x, y);
    };

    const handleEnd = (isCancel) => {
      if (!active) return;
      const wasDragging = dragging;
      const wasMoved = moved;
      const targetIdx = hoverIdx;
      const targetMode = hoverMode;
      cleanupDrag();

      if (isCancel) return;

      if (wasDragging) {
        if (targetIdx !== null && targetIdx !== idx) {
          const src = state.homeLayout[idx];
          const dst = state.homeLayout[targetIdx];
          if (targetMode === 'merge' && src && src.type === 'app' && dst) {
            sound.playScore();
            if (dst.type === 'folder') {
              if (!dst.apps.includes(src.id)) dst.apps.push(src.id);
              state.homeLayout.splice(idx, 1);
            } else if (dst.type === 'app') {
              state.homeLayout[targetIdx] = {
                type: 'folder',
                id: `folder-${Date.now()}`,
                name: guessFolderName(dst.id, src.id),
                apps: [dst.id, src.id],
              };
              state.homeLayout.splice(idx, 1);
            }
          } else {
            sound.playTap();
            const [item] = state.homeLayout.splice(idx, 1);
            state.homeLayout.splice(targetIdx, 0, item);
          }
          saveHomeLayout(state.homeLayout);
          renderHomeGrid();
        }
        return;
      }

      if (!wasMoved) {
        if (tile.dataset.folderId) openFolderModal(tile.dataset.folderId);
        else if (tile.dataset.openApp && !state.editMode) openApp(tile.dataset.openApp);
      }
    };

    // Touch events (non-passive touchmove allows smooth dragging without Android scroll cancel!)
    const onTouchMove = (e) => {
      if (e.touches.length !== 1) return;
      handleMove(e.touches[0].clientX, e.touches[0].clientY, e);
    };
    const onTouchEnd = () => {
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchCancel);
      handleEnd(false);
    };
    const onTouchCancel = () => {
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchCancel);
      handleEnd(true);
    };
    tile.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      lastTouchTs = Date.now();
      handleStart(e.touches[0].clientX, e.touches[0].clientY);
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('touchend', onTouchEnd);
      window.addEventListener('touchcancel', onTouchCancel);
    }, { passive: true });

    // Mouse fallback for desktop testing
    const onMouseMove = (e) => handleMove(e.clientX, e.clientY, e);
    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      handleEnd(false);
    };
    tile.addEventListener('mousedown', (e) => {
      if (e.button !== 0 || Date.now() - lastTouchTs < 600) return;
      handleStart(e.clientX, e.clientY);
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    });
  });
}

function openApp(appId) {
  sound.playTap(1.05);
  runAppCleanup();
  closeVirtualKeyboard(true);
  closeRecentsView(true);
  if (state.editMode) exitEditMode();
  state.activeApp = appId;
  // Track in open apps list (most recent first!)
  state.openApps = [appId, ...state.openApps.filter((id) => id !== appId)];
  els.appViewport.classList.remove('is-closing');
  els.appViewport.classList.remove('hidden');
  applyTheme();
  renderApp(appId, els.appContainer, appContext);
}

function closeActiveApp() {
  if (!state.activeApp) return;
  sound.playTap(0.9);
  sound.stopMemoAudio();
  setMajorChoiceFx(false);
  closeVirtualKeyboard(true);
  runAppCleanup();
  state.activeApp = null;
  hideAnimated(els.appViewport, 230, () => {
    applyTheme();
    renderHomeGrid();
  });
}

/* ==================== MULTITÂCHE (RECENT OPEN APPS) & 3-BUTTON NAV ==================== */
function openRecentsView() {
  if (!state.unlocked) return;
  sound.playTap(1.05);
  closeVirtualKeyboard(true);
  closeControlCenter(true);
  closeNotifCenter(true);
  state.recentsOpen = true;
  els.recentsView.classList.remove('is-closing');
  renderRecentsCards();
  els.recentsView.classList.remove('hidden');
}

function closeRecentsView(silent = false) {
  if (!state.recentsOpen) return;
  if (!silent) sound.playTap(0.88);
  state.recentsOpen = false;
  hideAnimated(els.recentsView, 220);
}

let rvScrolling = false;
let rvScrollTimer = null;

function renderRecentsCards() {
  els.rvCount.textContent = String(state.openApps.length);
  els.rvCloseAllBtn.classList.toggle('hidden', state.openApps.length === 0);

  if (state.openApps.length === 0) {
    els.rvCards.innerHTML = `<div class="rv-empty">Aucune application ouverte récemment.</div>`;
    return;
  }

  els.rvCards.innerHTML = state.openApps
    .map((appId, idx) => {
      const app = getAppDef(appId);
      if (!app) return '';
      return `
        <div class="rv-card liquid-glass" data-rv-app="${app.id}" style="animation-delay:${idx * 0.04}s;">
          <div class="rv-card-head">
            <div class="rv-card-app">
              <div class="rv-card-mini-ico" style="background:${app.bg}">${renderAppArt(app)}</div>
              <span>${app.name}</span>
            </div>
            <button type="button" class="rv-card-x" data-rv-close="${app.id}" aria-label="Fermer">${svgIcon('close', 14)}</button>
          </div>
          <div class="rv-card-body">
            <div class="rv-card-big-ico" style="background:${app.bg}">${renderAppArt(app)}</div>
            <div class="rv-card-hint">Glisser vers le haut pour fermer</div>
          </div>
        </div>
      `;
    })
    .join('');

  els.rvCards.querySelectorAll('[data-rv-close]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      dismissRecentAppCard(btn.dataset.rvClose, btn.closest('.rv-card'));
    });
  });

  if (!els.rvCards.dataset.scrollGuard) {
    els.rvCards.dataset.scrollGuard = '1';
    els.rvCards.addEventListener('scroll', () => {
      rvScrolling = true;
      clearTimeout(rvScrollTimer);
      rvScrollTimer = setTimeout(() => { rvScrolling = false; }, 180);
    }, { passive: true });
  }

  els.rvCards.querySelectorAll('.rv-card').forEach((card) => {
    let sy = null;
    let sx = null;
    let startScrollLeft = 0;
    let dy = 0;
    let maxDist = 0;
    let axis = null; // 'h' | 'v' | null
    let usingTouch = false;

    const onStart = (x, y, target, isTouch) => {
      if (target && target.closest('button')) return;
      sx = x;
      sy = y;
      startScrollLeft = els.rvCards.scrollLeft;
      dy = 0;
      maxDist = 0;
      axis = null;
      usingTouch = isTouch;
      card.style.transition = 'none';
    };

    const onMove = (x, y, ev) => {
      if (sy === null) return;
      const curDx = x - sx;
      const curDy = y - sy;
      maxDist = Math.max(maxDist, Math.hypot(curDx, curDy));

      if (!axis && maxDist > 10) {
        if (Math.abs(curDx) >= Math.abs(curDy)) axis = 'h';
        else if (curDy < 0) axis = 'v';
        else axis = 'h';
      }

      if (axis === 'v') {
        if (ev && ev.cancelable) ev.preventDefault();
        dy = Math.min(0, curDy);
        card.style.transform = `translateY(${dy}px) scale(${Math.max(0.86, 1 + dy / 600)})`;
        card.style.opacity = String(Math.max(0.15, 1 + dy / 220));
      }
    };

    const onEnd = (isCancel) => {
      if (sy === null) return;
      card.style.transition = '';
      const id = card.dataset.rvApp;
      const scrolled = Math.abs(els.rvCards.scrollLeft - startScrollLeft) > 4 || rvScrolling;

      if (!isCancel && axis === 'v' && dy < -65) {
        dismissRecentAppCard(id, card);
      } else if (!isCancel && axis === null && maxDist < 10 && !scrolled) {
        openApp(id);
      } else {
        card.style.transform = '';
        card.style.opacity = '';
      }
      sy = null;
      sx = null;
      dy = 0;
      axis = null;
    };

    card.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      onStart(e.touches[0].clientX, e.touches[0].clientY, e.target, true);
    }, { passive: true });
    card.addEventListener('touchmove', (e) => {
      if (!usingTouch || e.touches.length !== 1) return;
      onMove(e.touches[0].clientX, e.touches[0].clientY, e);
    }, { passive: false });
    card.addEventListener('touchend', () => { if (usingTouch) onEnd(false); });
    card.addEventListener('touchcancel', () => { if (usingTouch) onEnd(true); });

    const onMouseMove = (e) => onMove(e.clientX, e.clientY, null);
    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      onEnd(false);
    };
    card.addEventListener('mousedown', (e) => {
      if (usingTouch || e.button !== 0) return;
      onStart(e.clientX, e.clientY, e.target, false);
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    });
  });
}

function dismissRecentAppCard(appId, cardEl) {
  sound.playTap(0.95);
  if (cardEl) cardEl.classList.add('dismissing');
  setTimeout(() => {
    state.openApps = state.openApps.filter((id) => id !== appId);
    if (state.activeApp === appId) {
      sound.stopMemoAudio();
      runAppCleanup();
      state.activeApp = null;
      els.appViewport.classList.add('hidden');
    }
    renderRecentsCards();
  }, 210);
}

function closeAllRecentApps() {
  if (state.openApps.length === 0) return;
  sound.playSend();
  const cards = Array.from(els.rvCards.querySelectorAll('.rv-card'));
  cards.forEach((c, i) => {
    setTimeout(() => c.classList.add('dismissing'), i * 55);
  });
  setTimeout(() => {
    state.openApps = [];
    if (state.activeApp) {
      sound.stopMemoAudio();
      runAppCleanup();
      state.activeApp = null;
      els.appViewport.classList.add('hidden');
    }
    closeRecentsView(true);
    applyTheme();
    renderHomeGrid();
  }, cards.length * 55 + 240);
}

function handleNavBack() {
  sound.playTap(0.92);
  if (!els.virtualKeyboard.classList.contains('hidden')) { closeVirtualKeyboard(); return; }
  if (state.controlCenterOpen) { closeControlCenter(); return; }
  if (state.notifCenterOpen) { closeNotifCenter(); return; }
  if (state.recentsOpen) { closeRecentsView(); return; }
  if (state.openFolderId) {
    state.openFolderId = null;
    hideAnimated(els.folderModal, 220);
    return;
  }
  if (!state.activeApp) {
    if (state.editMode) exitEditMode();
    return;
  }

  // Intelligent 1-level step back inside the active app!
  const app = state.activeApp;
  let steppedBack = false;
  if (app === 'messages' && state.activeConversationId) {
    state.activeConversationId = null;
    steppedBack = true;
  } else if (app === 'photos' && state.activePhotoId) {
    state.activePhotoId = null;
    state.photoInfoOpen = false;
    steppedBack = true;
  } else if (app === 'notes' && state.activeNoteId) {
    state.activeNoteId = null;
    steppedBack = true;
  } else if (app === 'files' && state.activeFileId) {
    state.activeFileId = null;
    steppedBack = true;
  } else if (app === 'safari' && state.safariOpenPageId) {
    state.safariOpenPageId = null;
    steppedBack = true;
  } else if (app === 'bank' && state.bankSelectedTx) {
    state.bankSelectedTx = null;
    steppedBack = true;
  } else if (app === 'settings' && state.settingsView === 'game') {
    state.settingsView = 'main';
    steppedBack = true;
  } else if (app === 'kefa') {
    if (state.kefaProfileHandle) { state.kefaProfileHandle = null; steppedBack = true; }
    else if (state.kefaOpenPostId) { state.kefaOpenPostId = null; steppedBack = true; }
    else if (state.kefaDmId) { state.kefaDmId = null; steppedBack = true; }
  }

  if (steppedBack) {
    renderApp(app, els.appContainer, appContext);
  } else {
    closeActiveApp();
  }
}

/* ==================== IN-GAME LIQUID GLASS VIRTUAL KEYBOARD ==================== */
let vkbTargetInput = null;
let vkbMode = 'text'; // 'numeric' | 'text'
let vkbShift = true;
let vkbSymbols = false;
let vkbOnSubmit = null;

function openVirtualKeyboard(inputEl, mode = 'text', onSubmit = null) {
  vkbTargetInput = inputEl;
  vkbMode = mode;
  vkbOnSubmit = onSubmit;
  vkbShift = mode === 'text' && (!inputEl.value || inputEl.value.length === 0);
  vkbSymbols = false;
  els.virtualKeyboard.classList.remove('is-closing');
  els.virtualKeyboard.classList.remove('hidden');
  renderVirtualKeyboard();
}

function closeVirtualKeyboard(silent = false) {
  if (els.virtualKeyboard.classList.contains('hidden')) return;
  if (!silent) sound.playTap(0.88);
  vkbTargetInput = null;
  vkbOnSubmit = null;
  hideAnimated(els.virtualKeyboard, 200);
}

function renderVirtualKeyboard() {
  if (!vkbTargetInput) return;
  const isPw = vkbTargetInput.type === 'password';
  const val = vkbTargetInput.value || '';
  els.vkbPreview.textContent = val ? (isPw ? '•'.repeat(val.length) : val) : (vkbTargetInput.placeholder || 'Saisie…');

  if (vkbMode === 'numeric') {
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', 'DEL'];
    els.vkbKeys.innerHTML = `
      <div class="vkb-num-grid">
        ${keys
          .map((k) => {
            const label = k === 'DEL' ? svgIcon('backspace', 20) : k === 'CLR' ? 'C' : k;
            return `<button type="button" class="vkb-key ${k === 'DEL' || k === 'CLR' ? 'fn' : ''}" data-vkey="${k}">${label}</button>`;
          })
          .join('')}
      </div>
    `;
  } else {
    const rows = vkbSymbols
      ? [
          ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
          ['-', '/', ':', ';', '(', ')', '€', '&', '@', '"'],
          ['ABC', '.', ',', '?', '!', "'", 'DEL'],
        ]
      : [
          ['a', 'z', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
          ['q', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm'],
          ['SHIFT', 'w', 'x', 'c', 'v', 'b', 'n', 'DEL'],
        ];

    els.vkbKeys.innerHTML =
      rows
        .map(
          (row) => `
        <div class="vkb-row">
          ${row
            .map((k) => {
              if (k === 'SHIFT') return `<button type="button" class="vkb-key fn" data-vkey="SHIFT">${vkbShift ? 'MAJ' : 'min'}</button>`;
              if (k === 'DEL') return `<button type="button" class="vkb-key fn" data-vkey="DEL">${svgIcon('backspace', 18)}</button>`;
              if (k === 'ABC') return `<button type="button" class="vkb-key fn" data-vkey="SYM">ABC</button>`;
              const ch = !vkbSymbols && vkbShift ? k.toUpperCase() : k;
              return `<button type="button" class="vkb-key" data-vkey="${ch}">${ch}</button>`;
            })
            .join('')}
        </div>
      `
        )
        .join('') +
      `
        <div class="vkb-row" style="margin-bottom:0;">
          <button type="button" class="vkb-key fn" data-vkey="SYM">${vkbSymbols ? 'ABC' : '123'}</button>
          <button type="button" class="vkb-key space" data-vkey="SPACE">Espace</button>
          <button type="button" class="vkb-key fn" data-vkey="ENTER" style="background:#0a84ff;">Valider</button>
        </div>
      `;
  }

  els.vkbKeys.querySelectorAll('[data-vkey]').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (!vkbTargetInput) return;
      btn.classList.add('pressed');
      setTimeout(() => btn.classList.remove('pressed'), 90);
      sound.playTap(1.08);

      const k = btn.dataset.vkey;
      if (k === 'DEL') {
        vkbTargetInput.value = (vkbTargetInput.value || '').slice(0, -1);
      } else if (k === 'CLR') {
        vkbTargetInput.value = '';
      } else if (k === 'SHIFT') {
        vkbShift = !vkbShift;
        renderVirtualKeyboard();
        return;
      } else if (k === 'SYM') {
        vkbSymbols = !vkbSymbols;
        renderVirtualKeyboard();
        return;
      } else if (k === 'ENTER') {
        const cb = vkbOnSubmit;
        closeVirtualKeyboard(true);
        if (cb) cb();
        return;
      } else {
        const maxLen = parseInt(vkbTargetInput.getAttribute('maxlength') || '30', 10);
        if ((vkbTargetInput.value || '').length < maxLen) {
          vkbTargetInput.value += k === 'SPACE' ? ' ' : k;
          if (vkbMode === 'text' && vkbShift) vkbShift = false;
        }
      }
      vkbTargetInput.dispatchEvent(new Event('input', { bubbles: true }));
      renderVirtualKeyboard();
    });
  });
}

/* ==================== NARRATIVE ENGINE & BRANCHING CHOICES ==================== */
function discoverClue(clueId) {
  if (!clueId || state.clues.has(clueId)) return;
  state.clues.add(clueId);
  advanceRecovery(14);
  updateCompanionPanel();
  checkClimaxTrigger();
  triggerAutoSave(true);
}

function triggerHarasserClimax() {
  if (state.climaxTriggered) return;
  state.climaxTriggered = true;
  setTimeout(() => {
    if (!state.unlocked) return;
    triggerGlitchBurst(true);
    const kConv = state.conversations.find((c) => c.id === 'inconnu' || c.id === 'k');
    if (!kConv) return;
    const now = new Date();
    const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    kConv.messages.push(
      { id: `k-live-1`, from: 'them', text: "Tu n'es pas Rose.", time: t },
      { id: `k-live-2`, from: 'them', text: "Je vois le téléphone rallumé. Pose-le où tu l'as trouvé et mêle-toi de tes affaires.", time: t }
    );
    kConv.unread += 2;
    kConv.timeLabel = 'maint.';
    kConv.choiceStage = 'k_climax';
    renderHomeGrid();
    if (state.activeApp === 'messages') {
      renderApp('messages', els.appContainer, appContext);
    }
    showBanner({
      iconKey: 'alert',
      iconBg: '#ef4444',
      app: 'Messages • Inconnu',
      title: '07 80 04 19 72',
      text: "Tu n'es pas Rose. Pose ce téléphone où tu l'as trouvé.",
      targetApp: 'messages',
      convId: kConv.id,
      onClick: () => {
        state.activeConversationId = kConv.id;
        openApp('messages');
      },
    });
  }, 2200);
}

function checkClimaxTrigger() {
  if (state.climaxTriggered) return;
  const majorClues = [
    'clue-voice-memo',
    'clue-photo-parking',
    'clue-photo-corridor',
    'clue-urgent-note',
    'clue-kefa-dm-k',
    'clue-amazoof-gps',
  ];
  const foundMajor = majorClues.filter((id) => state.clues.has(id)).length;
  if (foundMajor >= 3) {
    triggerHarasserClimax();
  }
}

function executeCrossConversationTriggers(triggers) {
  if (!Array.isArray(triggers) || !triggers.length) return;
  const speedMult = gameSettings.msgSpeed === 'instant' ? 0.15 : gameSettings.msgSpeed === 'fast' ? 0.5 : 1;

  triggers.forEach((tr) => {
    if (!tr || !tr.type) return;
    if (tr.type === 'souvenir') {
      if (tr.souvenir) {
        state.storyFlags.add(tr.souvenir);
        if (state.activeApp === 'messages' && state.activeConversationId) {
          const activeConv = state.conversations.find((c) => c.id === state.activeConversationId);
          if (activeConv) renderChatBottomBarDom(els.appContainer, activeConv, appContext, false);
        }
      }
      return;
    }
    if (tr.type === 'notif_consequence') {
      showConsequenceBanner(tr.texte || 'Cette action aura des conséquences…');
      return;
    }

    const rawDelayMs =
      typeof tr.delaiSec === 'number' && !Number.isNaN(tr.delaiSec)
        ? tr.delaiSec * 1000
        : Number(tr.delaiMs) > 0
          ? Number(tr.delaiMs)
          : 5000;
    const delay = Math.max(250, Math.round(rawDelayMs * speedMult));

    // Trigger a live incoming 5s phone call from ANY contact!
    if (tr.type === 'appel_entrant') {
      setTimeout(() => {
        if (!state.unlocked) return;
        const cid = tr.appelContactId || tr.cibleConvId;
        const contact = CONTACTS.find((c) => c.id === cid) || CONTACTS.find((c) => c.answerBehavior === 'interactive');
        if (!contact) return;
        sound.playNotification();
        showBanner({
          iconKey: 'phone',
          iconBg: '#22c55e',
          app: 'Téléphone • Appel entrant',
          title: contact.name,
          text: tr.messageNotif || 'Appuyez pour décrocher…',
          targetApp: 'phone',
          onClick: () => startCall(contact),
        });
        if (tr.lancerDirect) {
          setTimeout(() => { if (state.unlocked) startCall(contact); }, 1100);
        }
      }, delay);
      return;
    }

    // Spawn a brand-new Kefa post + Kefa notification!
    if (tr.type === 'publier_kefa') {
      setTimeout(() => {
        if (!state.unlocked) return;
        const handle = String(tr.pseudo || 'anonyme').replace(/^@+/, '').trim() || 'anonyme';
        const prof = ensureKefaProfile(handle);
        const newPost = {
          id: `kdyn_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
          author: handle,
          time: tr.date || 'à l’instant',
          text: tr.contenu || tr.texte || 'Nouvelle publication',
          likes: 0,
          rekefs: 0,
          replies: 0,
          clueId: null,
          consequencesLike: [],
          consequencesRekef: [],
        };
        if (!Array.isArray(state.dynamicKefaPosts)) state.dynamicKefaPosts = [];
        state.dynamicKefaPosts.unshift(newPost);
        sound.playNotification();
        if (state.activeApp === 'kefa') renderApp('kefa', els.appContainer, appContext);
        showBanner({
          iconKey: 'kefa',
          iconBg: '#0ea5e9',
          app: 'Kefa',
          title: `@${prof.handle}`,
          text: newPost.text,
          targetApp: 'kefa',
          onClick: () => {
            state.kefaTab = 'feed';
            state.kefaOpenPostId = newPost.id;
            openApp('kefa');
          },
        });
        triggerAutoSave(true);
      }, delay);
      return;
    }

    if (!tr.cibleConvId) return;
    setTimeout(() => {
      if (!state.unlocked) return;
      const targetConv = state.conversations.find((c) => c.id === tr.cibleConvId);
      if (!targetConv) return;
      const prefix = `sc_${targetConv.id}_`;
      // Automatically reveal hidden conversations once triggered!
      targetConv.hidden = false;

      if (tr.type === 'notif_sms') {
        const now = new Date();
        const t = tr.heure || `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        const newMsg = {
          id: `tr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          from: tr.qui === 'appel_manque' ? 'missed_call' : 'them',
          text: tr.texte || 'Nouveau message',
          time: t,
        };
        targetConv.messages.push(newMsg);
        targetConv.timeLabel = tr.heure || 'maint.';
        if (tr.debloquerEtape) {
          targetConv.ended = false;
          targetConv.waitingHint = '';
          targetConv.choiceStage = tr.debloquerEtape.startsWith(prefix) ? tr.debloquerEtape : prefix + tr.debloquerEtape;
          targetConv.hasNewChoice = true;
        }
        sound.playNotification();
        if (state.activeApp === 'messages' && state.activeConversationId === targetConv.id) {
          appendChatMessageDom(els.appContainer, targetConv, newMsg, true);
          renderChatBottomBarDom(els.appContainer, targetConv, appContext, true);
        } else {
          targetConv.unread = (targetConv.unread || 0) + 1;
          renderHomeGrid();
          if (state.activeApp === 'messages' && !state.activeConversationId) {
            renderApp('messages', els.appContainer, appContext);
          }
          showBanner({
            iconKey: tr.qui === 'appel_manque' ? 'phone' : 'message',
            iconBg: tr.qui === 'appel_manque' ? '#ef4444' : '#22c55e',
            app: 'Messages',
            title: targetConv.name,
            text: newMsg.text,
            targetApp: 'messages',
            convId: targetConv.id,
            onClick: () => {
              state.activeConversationId = targetConv.id;
              targetConv.unread = 0;
              targetConv.hasNewChoice = false;
              openApp('messages');
            },
          });
        }
        triggerAutoSave(true);
      } else if (tr.type === 'debloquer_discussion') {
        targetConv.ended = false;
        targetConv.waitingHint = '';
        const targetStage = tr.etape || 'debut';
        targetConv.choiceStage = targetStage.startsWith(prefix) ? targetStage : prefix + targetStage;
        targetConv.hasNewChoice = true;
        renderHomeGrid();
        if (state.activeApp === 'messages') {
          if (state.activeConversationId === targetConv.id) {
            renderChatBottomBarDom(els.appContainer, targetConv, appContext, true);
          } else if (!state.activeConversationId) {
            renderApp('messages', els.appContainer, appContext);
          }
        }
        if (tr.messageNotif) {
          showBanner({
            iconKey: 'message',
            iconBg: '#38bdf8',
            app: 'Messages • Nouvelle discussion',
            title: targetConv.name,
            text: tr.messageNotif,
            targetApp: 'messages',
            convId: targetConv.id,
            onClick: () => {
              state.activeConversationId = targetConv.id;
              targetConv.hasNewChoice = false;
              openApp('messages');
            },
          });
        }
        triggerAutoSave(true);
      }
    }, delay);
  });
}

function triggerActionConsequences(actionKey, consequences) {
  if (!Array.isArray(consequences) || !consequences.length) return;
  if (actionKey) {
    if (state.triggeredActions.has(actionKey)) return;
    state.triggeredActions.add(actionKey);
  }
  executeCrossConversationTriggers(consequences);
  triggerAutoSave(true);
}

function recordRelationshipReaction(convId, reaction) {
  if (!convId || !reaction) return;
  if (!state.relationships[convId]) {
    state.relationships[convId] = { pos: 0, neg: 0, score: 0 };
  }
  const rel = state.relationships[convId];
  if (reaction === 'coeur') rel.pos += 1;
  else if (reaction === 'enerve') rel.neg += 1;
  rel.score = rel.pos - rel.neg;
}

function getRelationshipMood(convId) {
  const rel = (state.relationships && state.relationships[convId]) || { pos: 0, neg: 0, score: 0 };
  if (rel.score >= 1) return 'positif';
  if (rel.score <= -1) return 'negatif';
  return 'neutre';
}

function selectDialogueChoice(convId, choiceId) {
  const conv = state.conversations.find((c) => c.id === convId);
  if (!conv || !conv.choiceStage) return;
  const list = DIALOGUE_CHOICES[conv.choiceStage] || [];
  const choice = list.find((c) => c.id === choiceId);
  if (!choice) return;

  sound.playSend();
  setMajorChoiceFx(false);
  const now = new Date();
  const t = choice.time || `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const actualText = (choice.sentText && choice.sentText.trim()) ? choice.sentText.trim() : choice.text;
  const sentMsg = { id: `me-${Date.now()}`, from: 'me', text: actualText, time: t, receipt: 'Distribué', reaction: '' };
  conv.messages.push(sentMsg);
  conv.timeLabel = choice.time || 'maint.';
  conv.choiceStage = null;
  conv.hasNewChoice = false;

  if (choice.memoryFlag) state.storyFlags.add(choice.memoryFlag);
  if (choice.choiceTag) state.choicesMade.push(choice.choiceTag);
  if (choice.clueId) discoverClue(choice.clueId);
  if (choice.reaction) recordRelationshipReaction(convId, choice.reaction);
  if (choice.consequenceNotif || choice.major) {
    showConsequenceBanner(choice.consequenceNotif || 'Cette action aura des conséquences…');
  }
  advanceRecovery(8);
  // Fire cross-contact / cross-app triggers (e.g., Lyza texts 5s after you send this reply!)
  if (choice.triggers && choice.triggers.length) {
    executeCrossConversationTriggers(choice.triggers);
  }

  const speedMult = gameSettings.msgSpeed === 'instant' ? 0.08 : gameSettings.msgSpeed === 'fast' ? 0.45 : 1;
  const mood = getRelationshipMood(convId);

  // Pick relationship-specific replies if authored for this mood, otherwise fall back to default replies!
  const chosenReplies =
    mood === 'positif' && choice.repliesPos && choice.repliesPos.length
      ? choice.repliesPos
      : mood === 'negatif' && choice.repliesNeg && choice.repliesNeg.length
        ? choice.repliesNeg
        : choice.replies || [];

  // Same for shared converged stage messages!
  let sharedAfter = [];
  if (choice.nextStage) {
    if (mood === 'positif' && DIALOGUE_STAGE_MESSAGES_POS[choice.nextStage]?.length) {
      sharedAfter = DIALOGUE_STAGE_MESSAGES_POS[choice.nextStage];
    } else if (mood === 'negatif' && DIALOGUE_STAGE_MESSAGES_NEG[choice.nextStage]?.length) {
      sharedAfter = DIALOGUE_STAGE_MESSAGES_NEG[choice.nextStage];
    } else if (DIALOGUE_STAGE_MESSAGES[choice.nextStage]?.length) {
      sharedAfter = DIALOGUE_STAGE_MESSAGES[choice.nextStage];
    }
  }
  const replies = [...chosenReplies, ...sharedAfter];

  const isViewingThisConv = () => state.activeApp === 'messages' && state.activeConversationId === convId;

  state.waitingConvId = replies.length || choice.reaction ? convId : null;
  state.typingConvId = null;
  updateCompanionPanel();

  if (isViewingThisConv()) {
    if (!appendChatMessageDom(els.appContainer, conv, sentMsg, true)) {
      renderApp('messages', els.appContainer, appContext);
    } else {
      renderChatBottomBarDom(els.appContainer, conv, appContext, false);
    }
  }

  const finalizeAfterReplies = () => {
    state.waitingConvId = null;
    state.typingConvId = null;
    if (choice.endConversation) {
      conv.ended = true;
      conv.choiceStage = null;
    } else if (choice.waitingConversation) {
      conv.waitingHint = choice.waitingText || 'En attente de la suite…';
      conv.choiceStage = null;
    } else if (choice.nextStage === 'demo_end') {
      setTimeout(() => showDemoEnding(choice.choiceTag), 1400);
    } else {
      conv.choiceStage = choice.nextStage || null;
    }

    if (isViewingThisConv()) {
      setChatTypingDom(els.appContainer, conv, false);
      renderChatBottomBarDom(els.appContainer, conv, appContext, true);
    } else if (state.activeApp === 'messages' && !state.activeConversationId) {
      renderApp('messages', els.appContainer, appContext);
    }
    triggerAutoSave(true);
  };

  if (replies.length === 0) {
    setTimeout(() => {
      sentMsg.receipt = 'Lu';
      if (isViewingThisConv()) updateChatReceiptDom(els.appContainer, 'Lu');
      if (choice.reaction) {
        setTimeout(() => {
          sentMsg.reaction = choice.reaction;
          sound.playReaction(choice.reaction);
          if (isViewingThisConv()) attachReactionDom(els.appContainer, sentMsg.id, choice.reaction);
          finalizeAfterReplies();
        }, Math.max(120, Math.round(520 * speedMult)));
      } else {
        finalizeAfterReplies();
      }
    }, Math.max(120, Math.round(900 * speedMult)));
    return;
  }

  const readDelay = Math.max(120, Math.round((choice.readDelay ?? 2200) * speedMult));
  const reactDelay = choice.reaction ? Math.max(120, Math.round(580 * speedMult)) : 0;
  let cursor = readDelay + reactDelay;

  setTimeout(() => {
    sentMsg.receipt = 'Lu';
    if (isViewingThisConv()) updateChatReceiptDom(els.appContainer, 'Lu');
    if (choice.reaction) {
      setTimeout(() => {
        sentMsg.reaction = choice.reaction;
        sound.playReaction(choice.reaction);
        if (isViewingThisConv()) attachReactionDom(els.appContainer, sentMsg.id, choice.reaction);
        state.waitingConvId = null;
        const firstIsBubble = replies[0].from !== 'missed_call' && replies[0].from !== 'date';
        if (firstIsBubble) state.typingConvId = convId;
        if (isViewingThisConv()) {
          if (firstIsBubble) setChatTypingDom(els.appContainer, conv, true);
          renderChatBottomBarDom(els.appContainer, conv, appContext, false);
        }
      }, reactDelay);
    } else {
      state.waitingConvId = null;
      const firstIsBubble = replies[0].from !== 'missed_call' && replies[0].from !== 'date';
      if (firstIsBubble) state.typingConvId = convId;
      if (isViewingThisConv()) {
        if (firstIsBubble) setChatTypingDom(els.appContainer, conv, true);
        renderChatBottomBarDom(els.appContainer, conv, appContext, false);
      }
    }
  }, readDelay);

  replies.forEach((rep, idx) => {
    const isSpecial = rep.from === 'missed_call' || rep.from === 'date';
    if (idx > 0) {
      cursor += Math.max(90, Math.round((rep.pauseMs ?? 800) * speedMult));
      if (!isSpecial) {
        const startTypingAt = cursor;
        setTimeout(() => {
          state.typingConvId = convId;
          if (isViewingThisConv()) {
            setChatTypingDom(els.appContainer, conv, true);
            renderChatBottomBarDom(els.appContainer, conv, appContext, false);
          }
        }, startTypingAt);
      }
    }

    cursor += Math.max(120, Math.round((isSpecial ? 650 : (rep.typingMs ?? 1900)) * speedMult));
    const arriveAt = cursor;

    setTimeout(() => {
      const rNow = new Date();
      const rt = rep.time || `${String(rNow.getHours()).padStart(2, '0')}:${String(rNow.getMinutes()).padStart(2, '0')}`;
      const newMsg = {
        id: `rep-${Date.now()}-${idx}`,
        from: rep.from || 'them',
        text: rep.text,
        time: rt,
      };
      conv.messages.push(newMsg);
      conv.timeLabel = rep.time || 'maint.';
      state.typingConvId = null;

      if (rep.from === 'missed_call') sound.playError();
      else if (rep.from !== 'date') sound.playNotification();

      if (isViewingThisConv()) {
        appendChatMessageDom(els.appContainer, conv, newMsg, true);
      } else {
        conv.unread += 1;
        renderHomeGrid();
        if (state.activeApp === 'messages' && !state.activeConversationId) {
          renderApp('messages', els.appContainer, appContext);
        }
        showBanner({
          iconKey: rep.from === 'missed_call' ? 'phone' : 'message',
          iconBg: rep.from === 'missed_call' ? '#ef4444' : '#22c55e',
          app: 'Messages',
          title: conv.name,
          text: rep.text,
          targetApp: 'messages',
          convId,
          onClick: () => {
            state.activeConversationId = convId;
            conv.unread = 0;
            openApp('messages');
          },
        });
      }

      if (idx === replies.length - 1) {
        finalizeAfterReplies();
      } else if (isViewingThisConv()) {
        renderChatBottomBarDom(els.appContainer, conv, appContext, false);
      }
    }, arriveAt);
  });
}

function showDemoEnding(endingChoice) {
  if (state.endingShown) return;
  state.endingShown = true;
  els.endingSummary.textContent =
    "Rose n'a pas simplement perdu son téléphone sur le campus. La suite de l'histoire dépendra de vos choix.";
  els.endingStats.innerHTML = `
    <div><strong>Dernier choix :</strong> ${endingChoice || 'Fin du chapitre'}</div>
    <div style="margin-top:4px;"><strong>Décisions prises :</strong> ${state.choicesMade.length}</div>
  `;
  els.endingOverlay.classList.remove('hidden');
}

/* ==================== COMPANION PANEL SYNC ==================== */
function updateCompanionSoundIcon() {
  if (els.cpSoundBtn) els.cpSoundBtn.innerHTML = svgIcon(sound.enabled ? 'speaker' : 'mute', 18);
}

function updateCompanionPanel() {
  const keys = Object.keys(CLUE_CATALOG);
  const found = keys.filter((k) => state.clues.has(k));
  els.cpClueCount.textContent = `${found.length} / ${keys.length}`;

  if (found.length === 0) {
    els.cpCluesList.innerHTML = `<li class="cp-empty">${
      state.unlocked
        ? 'Fouillez les applications (Messages, Notes, Photos, NéoBanque, Kefa, Amazoof, Surfari…) pour trouver des indices.'
        : 'Observez le fond d’écran pour deviner le code à 4 chiffres et déverrouiller le téléphone.'
    }</li>`;
  } else {
    els.cpCluesList.innerHTML = found.map((k) => `<li>${CLUE_CATALOG[k]}</li>`).join('');
  }

  if (state.choicesMade.length === 0) {
    els.cpChoicesList.innerHTML = `<li class="cp-empty">Aucun choix effectué pour le moment.</li>`;
  } else {
    els.cpChoicesList.innerHTML = state.choicesMade.map((c) => `<li>${c}</li>`).join('');
  }
}

function toggleSound() {
  sound.setEnabled(!sound.enabled);
  updateCompanionSoundIcon();
}

function resetGame(saveAfter = true) {
  sound.stopRingback();
  sound.stopMusic();
  sound.stopMemoAudio();
  sound.stopCustomAudio();
  sound.stopMajorChoiceLoop();
  runAppCleanup();
  if (state.torchOn) toggleRealTorch();
  try { localStorage.removeItem(LAYOUT_KEY); } catch (_) {}
  if (lockoutInterval) { clearInterval(lockoutInterval); lockoutInterval = null; }
  state = createInitialState();
  phonePasscodeInput = '';
  els.brightnessVeil.style.opacity = '0';
  els.endingOverlay.classList.add('hidden');
  els.callScreen.classList.add('hidden');
  els.notifCenter.classList.add('hidden');
  els.controlCenter.classList.add('hidden');
  els.recentsView.classList.add('hidden');
  els.virtualKeyboard.classList.add('hidden');
  els.homePillHitbox.classList.add('hidden');
  els.folderModal.classList.add('hidden');
  els.homeEditBar.classList.add('hidden');
  els.appViewport.classList.add('hidden');
  els.homeScreen.classList.add('hidden');
  els.passcodeSheet.classList.add('hidden');
  els.emergencySheet.classList.add('hidden');
  els.lockScreen.classList.remove('hidden');
  applyTheme();
  applyGameSettings();
  renderLockScreenNotifs();
  updateNotifHandleCount();
  syncControlCenterUi();
  updateCompanionPanel();
  if (saveAfter) triggerAutoSave(false);
}

const appContext = {
  get state() {
    return state;
  },
  discoverClue,
  selectDialogueChoice,
  startCall,
  renderHomeGrid,
  updateBadges: renderHomeGrid,
  lockPhone,
  resetGame,
  toggleSound,
  toggleTheme,
  syncControlCenterUi,
  openVirtualKeyboard,
  closeVirtualKeyboard,
  setMajorChoiceFx,
  showToast,
  triggerActionConsequences,
  getGameSettings,
  updateGameSettings,
  openConsoleMenu: (saveFirst = true) => openConsoleMenu(saveFirst),
  triggerAutoSave,
  setAppCleanup(fn) {
    runAppCleanup();
    activeAppCleanup = fn;
  },
};

/* ==================== EVENT WIRING ==================== */

els.pcKeypad.querySelectorAll('[data-digit]').forEach((btn) => {
  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    btn.classList.add('pressed');
    setTimeout(() => btn.classList.remove('pressed'), 110);
    handlePhonePasscodeDigit(btn.dataset.digit);
  });
});

els.pcCancelBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  if (phonePasscodeInput.length > 0) {
    sound.playTap(0.8);
    phonePasscodeInput = phonePasscodeInput.slice(0, -1);
    updatePhonePasscodeDots();
    updateCancelButtonLabel();
  } else {
    closePasscodeSheet();
  }
});

els.lockEmergencyBtn.addEventListener('click', openEmergencySheet);
els.pcEmergencyBtn.addEventListener('click', openEmergencySheet);
els.emCloseBtn.addEventListener('click', closeEmergencySheet);

els.callHangupBtn.addEventListener('click', endCall);
els.callRetryBtn.addEventListener('click', () => { if (activeCallContact) startCall(activeCallContact); });
els.callMuteBtn.addEventListener('click', () => { sound.playTap(); els.callMuteBtn.classList.toggle('active'); });
els.callSpeakerBtn.addEventListener('click', () => { sound.playTap(); els.callSpeakerBtn.classList.toggle('active'); });

els.lockTorchBtn.addEventListener('click', () => toggleRealTorch());

els.lockCamBtn.addEventListener('click', () => {
  sound.playShutter();
  showToast(`${svgIcon('camera', 14)} <span>Appareil photo verrouillé</span>`, false, 1400);
});

els.homeEditDone.addEventListener('click', () => { sound.playTap(); exitEditMode(); });
els.recoveryWidget?.addEventListener('click', () => {
  triggerGlitchBurst(false);
  showToast(
    `<span style="color:#7dd3fc">${svgIcon('alert', 14)}</span><span>pOS Recovery : ${Math.round(state.recoveryPercent)}% — Vos choix et appels restaurent les fragments supprimés.</span>`,
    false,
    2900
  );
});

els.folderModal.addEventListener('click', (e) => {
  if (e.target === els.folderModal) {
    sound.playTap(0.9);
    closeVirtualKeyboard(true);
    state.openFolderId = null;
    hideAnimated(els.folderModal, 220);
  }
});

els.folderNameInput.addEventListener('click', () => {
  openVirtualKeyboard(els.folderNameInput, 'text', () => closeVirtualKeyboard(true));
});

els.folderNameInput.addEventListener('input', () => {
  const folder = state.homeLayout.find((x) => x.type === 'folder' && x.id === state.openFolderId);
  if (folder) {
    folder.name = els.folderNameInput.value.trim() || 'Dossier';
    saveHomeLayout(state.homeLayout);
    renderHomeGrid();
  }
});

// Sleek Bottom Home Bar: Tap or Swipe UP = Accueil, HOLD (~340ms) = Applications ouvertes (Multitâche)
function goHomeAction() {
  closeVirtualKeyboard(true);
  closeControlCenter(true);
  closeNotifCenter(true);
  if (state.recentsOpen) closeRecentsView();
  if (state.openFolderId) {
    state.openFolderId = null;
    hideAnimated(els.folderModal, 220);
  }
  if (state.activeApp) closeActiveApp();
  else if (state.editMode) exitEditMode();
}

(function initHomePillGestures() {
  const pill = els.homePillHitbox;
  if (!pill) return;
  let holdTimer = null;
  let holdTriggered = false;
  let startY = null;
  let active = false;

  pill.addEventListener('contextmenu', (e) => e.preventDefault());

  const cancelHold = () => {
    clearTimeout(holdTimer);
    holdTimer = null;
    pill.classList.remove('holding');
  };

  const onDown = (y) => {
    active = true;
    holdTriggered = false;
    startY = y;
    pill.classList.add('holding');
    holdTimer = setTimeout(() => {
      if (!active) return;
      holdTriggered = true;
      pill.classList.remove('holding');
      if (navigator.vibrate) try { navigator.vibrate(24); } catch (_) {}
      if (state.recentsOpen) closeRecentsView();
      else openRecentsView();
    }, 340);
  };

  const onMove = (y) => {
    if (!active || holdTriggered || startY === null) return;
    // Fast upward swipe (> 38px) triggers Home immediately!
    if (startY - y > 38) {
      cancelHold();
      active = false;
      goHomeAction();
    }
  };

  const onUp = (isCancel) => {
    if (!active) return;
    const wasHeld = holdTriggered;
    active = false;
    startY = null;
    cancelHold();
    if (!isCancel && !wasHeld) {
      goHomeAction();
    }
  };

  let lastTouchTs = 0;
  pill.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    lastTouchTs = Date.now();
    onDown(e.touches[0].clientY);
  }, { passive: true });
  pill.addEventListener('touchmove', (e) => {
    if (e.touches.length !== 1) return;
    if (e.cancelable) e.preventDefault();
    onMove(e.touches[0].clientY);
  }, { passive: false });
  pill.addEventListener('touchend', () => onUp(false));
  pill.addEventListener('touchcancel', () => onUp(true));

  pill.addEventListener('mousedown', (e) => {
    if (e.button !== 0 || Date.now() - lastTouchTs < 600) return;
    onDown(e.clientY);
    const onMM = (ev) => onMove(ev.clientY);
    const onMU = () => {
      window.removeEventListener('mousemove', onMM);
      window.removeEventListener('mouseup', onMU);
      onUp(false);
    };
    window.addEventListener('mousemove', onMM);
    window.addEventListener('mouseup', onMU);
  });
})();

els.rvCloseAllBtn.addEventListener('click', closeAllRecentApps);
els.vkbDoneBtn.addEventListener('click', () => {
  const cb = vkbOnSubmit;
  closeVirtualKeyboard();
  if (cb) cb();
});

els.hwPowerBtn.addEventListener('click', () => {
  if (state.unlocked) lockPhone();
  else triggerFaceIdAttempt();
});

els.cpSoundBtn.addEventListener('click', toggleSound);
els.cpMenuBtn?.addEventListener('click', () => {
  sound.playMenuBack();
  openConsoleMenu(true);
});
els.cpFoldBtn?.addEventListener('click', () => {
  const nextTarget = currentFoldP >= 0.5 ? 0 : 1;
  animateFoldTransition(nextTarget, true);
});
els.cpFoldSlider?.addEventListener('input', (e) => {
  const p = parseInt(e.target.value, 10) / 100;
  applyFoldProgress(p, true);
});
els.cpThemeBtn?.addEventListener('click', toggleTheme);
els.cpLockBtn.addEventListener('click', () => {
  if (state.unlocked) lockPhone();
  else triggerFaceIdAttempt();
});
els.cpResetBtn.addEventListener('click', () => resetGame(true));
els.endingContinueBtn.addEventListener('click', () => {
  sound.playTap();
  hideAnimated(els.endingOverlay, 240);
});
els.endingMenuBtn?.addEventListener('click', () => {
  sound.playMenuBack();
  openConsoleMenu(true);
});
els.endingResetBtn.addEventListener('click', () => resetGame(true));

/* ==================== MULTI-SLOT SAVE & AUTO-SAVE ENGINE ==================== */
const SAVES_KEY = 'rose_is_alive_saves_v1';
const SAVE_SLOT_COUNT = 3;
let autoSaveTimer = null;
let autoSaveHudTimer = null;

function readSaveStore() {
  const def = { activeSlot: 0, slots: [null, null, null] };
  try {
    const raw = localStorage.getItem(SAVES_KEY);
    if (!raw) return def;
    const parsed = JSON.parse(raw);
    const slots = Array.isArray(parsed.slots) ? parsed.slots.slice(0, SAVE_SLOT_COUNT) : [];
    while (slots.length < SAVE_SLOT_COUNT) slots.push(null);
    return {
      activeSlot: typeof parsed.activeSlot === 'number' && parsed.activeSlot >= 0 && parsed.activeSlot < SAVE_SLOT_COUNT ? parsed.activeSlot : 0,
      slots,
    };
  } catch (_) {
    return def;
  }
}

function writeSaveStore(store) {
  try {
    localStorage.setItem(SAVES_KEY, JSON.stringify(store));
  } catch (_) {}
}

let saveStore = readSaveStore();

function hasAnySave() {
  return saveStore.slots.some((s) => Boolean(s));
}

function getResumeSlotIndex() {
  if (saveStore.slots[saveStore.activeSlot]) return saveStore.activeSlot;
  let bestIdx = -1;
  let bestTs = -1;
  saveStore.slots.forEach((s, i) => {
    if (s && (s.updatedAt || 0) > bestTs) {
      bestTs = s.updatedAt || 0;
      bestIdx = i;
    }
  });
  return bestIdx;
}

function serializeStateForSave() {
  const cluesCount = state.clues ? state.clues.size : 0;
  const choicesCount = Array.isArray(state.choicesMade) ? state.choicesMade.length : 0;
  return {
    version: 1,
    updatedAt: Date.now(),
    chapter: 'Chapitre 1 — Un téléphone perdu',
    cluesCount,
    choicesCount,
    recoveryPercent: Math.round(state.recoveryPercent || 18),
    unlocked: Boolean(state.unlocked),
    data: {
      unlocked: Boolean(state.unlocked),
      theme: state.theme || 'dark',
      photosUnlocked: Boolean(state.photosUnlocked),
      notesUnlocked: Boolean(state.notesUnlocked),
      bankLoggedIn: Boolean(state.bankLoggedIn),
      conversations: clone(state.conversations),
      callRecents: clone(state.callRecents),
      notifications: clone(state.notifications),
      relationships: clone(state.relationships || {}),
      choicesMade: clone(state.choicesMade || []),
      recoveryPercent: state.recoveryPercent || 18,
      dynamicKefaPosts: clone(state.dynamicKefaPosts || []),
      kefaUserComments: clone(state.kefaUserComments || {}),
      alarms: clone(state.alarms || []),
      flappyBest: state.flappyBest,
      patateBocalBest: state.patateBocalBest,
      stickLevel: state.stickLevel,
      groinBest: state.groinBest,
      climaxTriggered: Boolean(state.climaxTriggered),
      endingShown: Boolean(state.endingShown),
      sets: {
        clues: Array.from(state.clues || []),
        storyFlags: Array.from(state.storyFlags || []),
        triggeredActions: Array.from(state.triggeredActions || []),
        openedVoicemails: Array.from(state.openedVoicemails || []),
        playedMajorStages: Array.from(state.playedMajorStages || []),
        recoveredMilestones: Array.from(state.recoveredMilestones || []),
        kefaCommentedPosts: Array.from(state.kefaCommentedPosts || []),
        publishedKefaChoiceIds: Array.from(state.publishedKefaChoiceIds || []),
        kefaLikes: Array.from(state.kefaLikes || []),
        kefaRekefs: Array.from(state.kefaRekefs || []),
        readKefaDms: Array.from(state.readKefaDms || []),
      },
    },
  };
}

function showAutoSaveHud() {
  if (!els.autosaveHud) return;
  if (els.consoleMenu && !els.consoleMenu.classList.contains('hidden')) return;
  if (els.gameBootLayer && !els.gameBootLayer.classList.contains('hidden')) return;
  els.autosaveHud.classList.remove('hidden');
  clearTimeout(autoSaveHudTimer);
  autoSaveHudTimer = setTimeout(() => {
    els.autosaveHud?.classList.add('hidden');
  }, 1650);
}

function commitSaveToActiveSlot(showIndicator = true) {
  saveStore.slots[saveStore.activeSlot] = serializeStateForSave();
  writeSaveStore(saveStore);
  if (showIndicator) showAutoSaveHud();
}

function triggerAutoSave(showIndicator = true) {
  clearTimeout(autoSaveTimer);
  autoSaveTimer = setTimeout(() => {
    commitSaveToActiveSlot(showIndicator);
  }, 200);
}

function applySavedSlotToGame(slotIdx) {
  const slot = saveStore.slots[slotIdx];
  if (!slot || !slot.data) return false;
  saveStore.activeSlot = slotIdx;
  writeSaveStore(saveStore);

  sound.stopRingback();
  sound.stopMusic();
  sound.stopMemoAudio();
  sound.stopCustomAudio();
  sound.stopMajorChoiceLoop();
  runAppCleanup();
  if (state.torchOn) toggleRealTorch();
  if (lockoutInterval) { clearInterval(lockoutInterval); lockoutInterval = null; }

  const fresh = createInitialState();
  const d = slot.data;
  fresh.unlocked = Boolean(d.unlocked);
  fresh.theme = d.theme || 'dark';
  fresh.photosUnlocked = Boolean(d.photosUnlocked);
  fresh.notesUnlocked = Boolean(d.notesUnlocked);
  fresh.bankLoggedIn = Boolean(d.bankLoggedIn);
  fresh.relationships = clone(d.relationships || {});
  fresh.choicesMade = clone(d.choicesMade || []);
  fresh.recoveryPercent = typeof d.recoveryPercent === 'number' ? d.recoveryPercent : 18;
  fresh.dynamicKefaPosts = Array.isArray(d.dynamicKefaPosts) ? clone(d.dynamicKefaPosts) : [];
  fresh.kefaUserComments = clone(d.kefaUserComments || {});
  if (Array.isArray(d.alarms) && d.alarms.length) fresh.alarms = clone(d.alarms);
  if (typeof d.flappyBest === 'number') fresh.flappyBest = d.flappyBest;
  if (typeof d.patateBocalBest === 'number') fresh.patateBocalBest = d.patateBocalBest;
  if (typeof d.stickLevel === 'number') fresh.stickLevel = d.stickLevel;
  if (typeof d.groinBest === 'number') fresh.groinBest = d.groinBest;
  fresh.climaxTriggered = Boolean(d.climaxTriggered);
  fresh.endingShown = Boolean(d.endingShown);

  // Merge saved conversations while keeping any newly authored contacts from scenario files
  if (Array.isArray(d.conversations)) {
    const byId = new Map(d.conversations.map((c) => [c.id, clone(c)]));
    const merged = [];
    fresh.conversations.forEach((initConv) => {
      if (byId.has(initConv.id)) {
        merged.push(byId.get(initConv.id));
        byId.delete(initConv.id);
      } else {
        merged.push(initConv);
      }
    });
    byId.forEach((c) => merged.push(c));
    fresh.conversations = merged;
  }
  if (Array.isArray(d.callRecents)) fresh.callRecents = clone(d.callRecents);
  if (Array.isArray(d.notifications)) fresh.notifications = clone(d.notifications);

  const sets = d.sets || {};
  const setKeys = [
    'clues', 'storyFlags', 'triggeredActions', 'openedVoicemails',
    'playedMajorStages', 'recoveredMilestones', 'kefaCommentedPosts', 'publishedKefaChoiceIds',
    'kefaLikes', 'kefaRekefs', 'readKefaDms',
  ];
  setKeys.forEach((k) => {
    if (Array.isArray(sets[k])) fresh[k] = new Set(sets[k]);
  });

  state = fresh;
  phonePasscodeInput = '';
  els.brightnessVeil.style.opacity = '0';
  els.endingOverlay.classList.add('hidden');
  els.callScreen.classList.add('hidden');
  els.notifCenter.classList.add('hidden');
  els.controlCenter.classList.add('hidden');
  els.recentsView.classList.add('hidden');
  els.virtualKeyboard.classList.add('hidden');
  els.folderModal.classList.add('hidden');
  els.homeEditBar.classList.add('hidden');
  els.appViewport.classList.add('hidden');
  els.passcodeSheet.classList.add('hidden');
  els.emergencySheet.classList.add('hidden');

  if (state.unlocked) {
    els.lockScreen.classList.add('hidden');
    els.homeScreen.classList.remove('hidden');
    els.homePillHitbox.classList.remove('hidden');
  } else {
    els.homeScreen.classList.add('hidden');
    els.homePillHitbox.classList.add('hidden');
    els.lockScreen.classList.remove('hidden');
  }

  applyTheme();
  applyGameSettings();
  renderLockScreenNotifs();
  updateNotifHandleCount();
  syncControlCenterUi();
  renderHomeGrid();
  updateCompanionPanel();
  return true;
}

function formatSaveDate(ts) {
  if (!ts) return '';
  try {
    const d = new Date(ts);
    return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }) +
      ' • ' +
      d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  } catch (_) {
    return '';
  }
}

/* ==================== CINEMATIC BOOT SEQUENCE (ARAKNIDE STUDIOS) ==================== */
let bootStageIdx = 0;
let bootStageTimer = null;
let bootActive = false;
let bootStudioAudioPlayed = false;

const BOOT_STAGE_DURATIONS = [4700, 5200, 6600];
const BOOT_NEXT_LABELS = ['Passer', 'Suivant', 'Menu principal'];

function showBootStage(idx) {
  bootStageIdx = idx;
  clearTimeout(bootStageTimer);

  const stages = [els.bootStudio, els.bootDisclaimer, els.bootSymbols];
  stages.forEach((sec, i) => {
    if (!sec) return;
    sec.classList.toggle('active', i === idx);
  });

  if (els.bootDots) {
    els.bootDots.querySelectorAll('.b-dot').forEach((d, i) => {
      d.classList.toggle('active', i === idx);
      d.classList.toggle('done', i < idx);
    });
  }
  if (els.bootNextLabel) {
    els.bootNextLabel.textContent = BOOT_NEXT_LABELS[idx] || 'Suivant';
  }

  if (idx === 0) {
    bootStudioAudioPlayed = false;
    try {
      const ctx = sound.ensureContext();
      if (ctx && ctx.state === 'running') {
        bootStudioAudioPlayed = true;
        sound.playAraknideIntro();
      }
    } catch (_) {}
  } else {
    try { sound.playBootTransition(); } catch (_) {}
  }

  bootStageTimer = setTimeout(() => {
    if (!bootActive) return;
    if (bootStageIdx < 2) showBootStage(bootStageIdx + 1);
    else finishBootToMenu();
  }, BOOT_STAGE_DURATIONS[idx] || 5000);
}

function startBootSequence() {
  if (!els.gameBootLayer) {
    openConsoleMenu(false);
    return;
  }
  stopConsoleMenuBg();
  sound.stopMenuAmbience();
  els.consoleMenu?.classList.add('hidden');
  els.gameBootLayer.classList.remove('hidden', 'is-closing');
  bootActive = true;

  // Reset CSS animations cleanly on replay
  [els.bootStudio, els.bootDisclaimer, els.bootSymbols].forEach((s) => s?.classList.remove('active'));
  void els.gameBootLayer.offsetWidth;
  showBootStage(0);
}

function advanceBootStage() {
  if (!bootActive) return;
  sound.ensureContext();
  if (bootStageIdx < 2) {
    showBootStage(bootStageIdx + 1);
  } else {
    sound.playMenuConfirm();
    finishBootToMenu();
  }
}

function finishBootToMenu() {
  if (!bootActive) return;
  bootActive = false;
  clearTimeout(bootStageTimer);
  // Reveal Console Menu BEHIND boot layer BEFORE fading boot layer out -> ZERO flash of phone screen!
  openConsoleMenu(false);
  els.gameBootLayer?.classList.add('is-closing');
  setTimeout(() => {
    els.gameBootLayer?.classList.add('hidden');
    els.gameBootLayer?.classList.remove('is-closing');
  }, 660);
}

// Unlock Web Audio cleanly if browser blocked autoplay during Araknide Studios ident
els.gameBootLayer?.addEventListener('pointerdown', (e) => {
  if (e.target.closest('#boot-next-btn')) return;
  try {
    sound.ensureContext();
    if (bootStageIdx === 0 && !bootStudioAudioPlayed) {
      bootStudioAudioPlayed = true;
      sound.playAraknideIntro();
    }
  } catch (_) {}
});

els.bootNextBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  advanceBootStage();
});

/* ==================== AAA CONSOLE MAIN MENU ==================== */
let cmBgRaf = null;
let cmMenuOpen = false;
let cmSubpanelTab = null; // null | 'load' | 'chapters' | 'options' | 'credits'
let cmFocusedIdx = 0;

function startConsoleMenuBg() {
  const canvas = els.cmBgCanvas;
  if (!canvas || cmBgRaf) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  canvas._onResize = resize;
  window.addEventListener('resize', resize);

  // Atmospheric drifting twilight motes + subtle diagonal rain streaks + translucent web nodes
  const motes = Array.from({ length: 54 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.28,
    vy: -0.14 - Math.random() * 0.3,
    r: 0.9 + Math.random() * 2.1,
    alpha: 0.16 + Math.random() * 0.45,
    hue: Math.random() < 0.45 ? '125,211,252' : Math.random() < 0.75 ? '192,132,252' : '244,114,182',
  }));
  const rain = Array.from({ length: 34 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    len: 28 + Math.random() * 44,
    speed: 4.5 + Math.random() * 5.2,
    alpha: 0.04 + Math.random() * 0.08,
  }));

  const loop = () => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    ctx.clearRect(0, 0, W, H);

    // Subtle luminous silk connections between nearby motes
    for (let i = 0; i < motes.length; i++) {
      const a = motes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.y < -12) { a.y = H + 12; a.x = Math.random() * W; }
      if (a.x < -12) a.x = W + 12;
      if (a.x > W + 12) a.x = -12;

      for (let j = i + 1; j < motes.length; j++) {
        const b = motes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = dx * dx + dy * dy;
        if (dist < 14500) {
          const lineA = (1 - dist / 14500) * 0.095;
          ctx.strokeStyle = `rgba(186, 230, 253, ${lineA.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = `rgba(${a.hue}, ${a.alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle nocturnal campus rain streaks
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.08)';
    ctx.lineWidth = 1;
    rain.forEach((r) => {
      r.x -= r.speed * 0.16;
      r.y += r.speed;
      if (r.y > H + 50) { r.y = -40; r.x = Math.random() * (W + 140); }
      ctx.globalAlpha = r.alpha;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x - r.len * 0.16, r.y + r.len);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    cmBgRaf = requestAnimationFrame(loop);
  };
  cmBgRaf = requestAnimationFrame(loop);
}

function stopConsoleMenuBg() {
  if (cmBgRaf) {
    cancelAnimationFrame(cmBgRaf);
    cmBgRaf = null;
  }
  if (els.cmBgCanvas && els.cmBgCanvas._onResize) {
    window.removeEventListener('resize', els.cmBgCanvas._onResize);
    els.cmBgCanvas._onResize = null;
  }
}

function updateConsoleMenuAudioIcon() {
  if (!els.cmAudioBtn) return;
  const on = Boolean(sound.enabled && sound.menuMusicEnabled);
  els.cmAudioBtn.innerHTML = svgIcon(on ? 'speaker' : 'mute', 16);
}

function getConsoleNavItems() {
  const resumeIdx = getResumeSlotIndex();
  const hasSave = resumeIdx >= 0;
  const items = [];
  if (hasSave) {
    const slot = saveStore.slots[resumeIdx];
    items.push({
      id: 'resume',
      label: 'Reprendre',
      primary: true,
      meta: `Empl. ${resumeIdx + 1} • ${slot.recoveryPercent ?? 18}%`,
    });
    items.push({ id: 'new', label: 'Nouvelle partie' });
  } else {
    items.push({ id: 'start', label: 'Commencer', primary: true });
  }
  items.push({ id: 'load', label: 'Charger' });
  items.push({ id: 'chapters', label: 'Chapitres' });
  items.push({ id: 'options', label: 'Options' });
  items.push({ id: 'credits', label: 'Crédits' });
  return items;
}

function renderConsoleMenuNav() {
  if (!els.cmNavList) return;
  const items = getConsoleNavItems();
  if (cmFocusedIdx >= items.length) cmFocusedIdx = 0;

  els.cmNavList.innerHTML = items
    .map(
      (it, i) => `
      <button type="button" class="cm-nav-btn ${it.primary ? 'primary' : ''} ${i === cmFocusedIdx ? 'focused' : ''}" data-cm-action="${it.id}" data-cm-idx="${i}">
        <span>${it.label}</span>
        ${it.meta ? `<span class="cm-nav-meta">${it.meta}</span>` : ''}
      </button>
    `
    )
    .join('');

  const resumeIdx = getResumeSlotIndex();
  if (els.cmFootSlot) {
    if (resumeIdx >= 0) {
      const s = saveStore.slots[resumeIdx];
      els.cmFootSlot.textContent = `Emplacement ${resumeIdx + 1} • ${s.choicesCount || 0} choix • ${formatSaveDate(s.updatedAt)}`;
    } else {
      els.cmFootSlot.textContent = 'Aucune sauvegarde enregistrée';
    }
  }

  els.cmNavList.querySelectorAll('[data-cm-action]').forEach((btn) => {
    const idx = parseInt(btn.dataset.cmIdx, 10);
    btn.addEventListener('mouseenter', () => {
      if (cmFocusedIdx !== idx) {
        cmFocusedIdx = idx;
        syncConsoleNavFocus();
        sound.playMenuHover();
      }
    });
    btn.addEventListener('click', () => {
      cmFocusedIdx = idx;
      syncConsoleNavFocus();
      handleConsoleNavAction(btn.dataset.cmAction);
    });
  });
}

function syncConsoleNavFocus() {
  if (!els.cmNavList) return;
  els.cmNavList.querySelectorAll('[data-cm-idx]').forEach((b) => {
    b.classList.toggle('focused', parseInt(b.dataset.cmIdx, 10) === cmFocusedIdx);
  });
}

function closeConsoleSubpanel(playSound = false) {
  cmSubpanelTab = null;
  if (playSound) sound.playMenuBack();
  els.cmSubpanel?.classList.add('hidden');
  els.cmShowcase?.classList.remove('dimmed');
}

function launchGameIntoPhone(triggerFaceId = true) {
  cmMenuOpen = false;
  closeConsoleSubpanel(false);
  stopConsoleMenuBg();
  sound.stopMenuAmbience();
  els.consoleMenu?.classList.add('is-closing');
  setTimeout(() => {
    els.consoleMenu?.classList.add('hidden');
    els.consoleMenu?.classList.remove('is-closing');
    if (triggerFaceId && !state.unlocked) {
      setTimeout(triggerFaceIdAttempt, 320);
    }
  }, 460);
}

function startFreshSlotGame(targetSlotIdx = null) {
  let idx = targetSlotIdx;
  if (idx === null || idx === undefined) {
    const emptyIdx = saveStore.slots.findIndex((s) => !s);
    idx = emptyIdx >= 0 ? emptyIdx : saveStore.activeSlot;
  }
  saveStore.activeSlot = idx;
  resetGame(false);
  commitSaveToActiveSlot(false);
  launchGameIntoPhone(true);
}

function handleConsoleNavAction(action) {
  sound.ensureContext();
  if (action === 'start') {
    sound.playMenuConfirm();
    startFreshSlotGame(0);
    return;
  }
  if (action === 'resume') {
    sound.playMenuConfirm();
    const idx = getResumeSlotIndex();
    if (idx >= 0 && applySavedSlotToGame(idx)) {
      launchGameIntoPhone(!state.unlocked);
    } else {
      startFreshSlotGame(0);
    }
    return;
  }
  if (action === 'new') {
    sound.playMenuConfirm();
    const emptyIdx = saveStore.slots.findIndex((s) => !s);
    if (emptyIdx >= 0) {
      startFreshSlotGame(emptyIdx);
    } else {
      openConsoleSubpanel('load');
    }
    return;
  }
  if (action === 'load' || action === 'chapters' || action === 'options' || action === 'credits') {
    sound.playMenuConfirm();
    openConsoleSubpanel(action);
  }
}

function openConsoleSubpanel(tab) {
  cmSubpanelTab = tab;
  if (!els.cmSubpanel) return;
  els.cmSubpanel.classList.remove('hidden');
  els.cmShowcase?.classList.add('dimmed');

  if (tab === 'load') {
    els.cmSubpanel.innerHTML = `
      <div class="cm-sub-head">
        <h2 class="cm-sub-title">Charger une partie</h2>
        <button type="button" class="cm-sub-close" id="cm-sub-close">Retour</button>
      </div>
      <div class="cm-slot-list">
        ${saveStore.slots
          .map((slot, i) => `
            <div class="cm-slot-card ${i === saveStore.activeSlot && slot ? 'active-slot' : ''}">
              <div class="cm-slot-top">
                <span class="cm-slot-name">Emplacement ${i + 1}${i === saveStore.activeSlot && slot ? ' • Actif' : ''}</span>
                <span class="cm-slot-date">${slot ? formatSaveDate(slot.updatedAt) : 'Vide'}</span>
              </div>
              ${
                slot
                  ? `
                    <div class="cm-slot-meta">
                      <span>${slot.chapter || 'Chapitre 1'}</span>
                      <span>•</span>
                      <span>Récupération ${slot.recoveryPercent ?? 18}%</span>
                      <span>•</span>
                      <span>${slot.choicesCount || 0} choix</span>
                      <span>•</span>
                      <span>${slot.cluesCount || 0} indices</span>
                    </div>
                    <div class="cm-slot-actions">
                      <button type="button" class="cm-btn accent" data-slot-load="${i}">Charger</button>
                      <button type="button" class="cm-btn" data-slot-new="${i}">Recommencer ici</button>
                      <button type="button" class="cm-btn danger" data-slot-del="${i}">Supprimer</button>
                    </div>
                  `
                  : `
                    <div class="cm-slot-empty">Emplacement libre — aucune sauvegarde enregistrée.</div>
                    <div class="cm-slot-actions">
                      <button type="button" class="cm-btn accent" data-slot-new="${i}">Nouvelle partie ici</button>
                    </div>
                  `
              }
            </div>
          `)
          .join('')}
      </div>
    `;

    els.cmSubpanel.querySelectorAll('[data-slot-load]').forEach((b) => {
      b.addEventListener('click', () => {
        sound.playMenuConfirm();
        const i = parseInt(b.dataset.slotLoad, 10);
        if (applySavedSlotToGame(i)) launchGameIntoPhone(!state.unlocked);
      });
    });
    els.cmSubpanel.querySelectorAll('[data-slot-new]').forEach((b) => {
      b.addEventListener('click', () => {
        const i = parseInt(b.dataset.slotNew, 10);
        if (saveStore.slots[i] && !confirm(`Écraser la sauvegarde de l’Emplacement ${i + 1} ?`)) return;
        sound.playMenuConfirm();
        startFreshSlotGame(i);
      });
    });
    els.cmSubpanel.querySelectorAll('[data-slot-del]').forEach((b) => {
      b.addEventListener('click', () => {
        const i = parseInt(b.dataset.slotDel, 10);
        if (!confirm(`Supprimer définitivement la sauvegarde de l’Emplacement ${i + 1} ?`)) return;
        sound.playMenuBack();
        saveStore.slots[i] = null;
        writeSaveStore(saveStore);
        renderConsoleMenuNav();
        openConsoleSubpanel('load');
      });
    });
  } else if (tab === 'chapters') {
    els.cmSubpanel.innerHTML = `
      <div class="cm-sub-head">
        <h2 class="cm-sub-title">Chapitres</h2>
        <button type="button" class="cm-sub-close" id="cm-sub-close">Retour</button>
      </div>
      <div class="cm-chapter-card">
        <div class="cm-ch-eyebrow">CHAPITRE 1 • DISPONIBLE</div>
        <div class="cm-ch-title">Un téléphone perdu</div>
        <p class="cm-ch-desc">
          Un dimanche sur un campus désert, vous trouvez le téléphone endommagé de Rose. Entre suppression interrompue, appels manqués et messages urgents, chaque réponse compte.
        </p>
        <button type="button" class="cm-btn accent" id="cm-play-ch1">${hasAnySave() ? 'Reprendre le Chapitre 1' : 'Lancer le Chapitre 1'}</button>
      </div>
      <div class="cm-chapter-card locked">
        <div class="cm-ch-eyebrow">CHAPITRE 2 • EN PRODUCTION</div>
        <div class="cm-ch-title">Signal fantôme</div>
        <p class="cm-ch-desc">À venir — Araknide Studios.</p>
      </div>
      <div class="cm-chapter-card locked">
        <div class="cm-ch-eyebrow">CHAPITRE 3 • EN PRODUCTION</div>
        <div class="cm-ch-title">L’autre rive</div>
        <p class="cm-ch-desc">À venir — Araknide Studios.</p>
      </div>
    `;
    els.cmSubpanel.querySelector('#cm-play-ch1')?.addEventListener('click', () => {
      handleConsoleNavAction(hasAnySave() ? 'resume' : 'start');
    });
  } else if (tab === 'options') {
    const gs = getGameSettings();
    const isLight = state.theme === 'light';
    els.cmSubpanel.innerHTML = `
      <div class="cm-sub-head">
        <h2 class="cm-sub-title">Options</h2>
        <button type="button" class="cm-sub-close" id="cm-sub-close">Retour</button>
      </div>
      <div class="cm-opt-list">
        <div class="cm-opt-row col">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="cm-opt-label">Volume général</span>
            <span class="cm-foot-slot" id="cm-opt-vol-val">${Math.round((gs.volume ?? 0.85) * 100)}%</span>
          </div>
          <input type="range" id="cm-opt-vol" min="0" max="100" value="${Math.round((gs.volume ?? 0.85) * 100)}" style="width:100%;accent-color:#38bdf8;cursor:pointer;" />
        </div>
        <div class="cm-opt-row">
          <div>
            <div class="cm-opt-label">Musique d’ambiance du menu</div>
            <div class="cm-opt-sub">Ambiance sonore sur l’écran titre</div>
          </div>
          <button type="button" class="ios-switch ${gs.menuMusic ? 'on' : ''}" id="cm-opt-music"></button>
        </div>
        <div class="cm-opt-row">
          <div>
            <div class="cm-opt-label">Sons & bruitages</div>
            <div class="cm-opt-sub">Interface, notifications et appels</div>
          </div>
          <button type="button" class="ios-switch ${gs.sfx ? 'on' : ''}" id="cm-opt-sfx"></button>
        </div>
        <div class="cm-opt-row">
          <div>
            <div class="cm-opt-label">Mélodie de tension</div>
            <div class="cm-opt-sub">Ambiance dramatique lors des choix majeurs</div>
          </div>
          <button type="button" class="ios-switch ${gs.tensionMelody ? 'on' : ''}" id="cm-opt-tension"></button>
        </div>
        <div class="cm-opt-row col">
          <div class="cm-opt-label">Effets visuels de bug (glitchs)</div>
          <div class="cm-seg">
            <button type="button" class="${gs.glitchLevel === 'high' ? 'active' : ''}" data-cm-glitch="high">Intense</button>
            <button type="button" class="${gs.glitchLevel === 'medium' ? 'active' : ''}" data-cm-glitch="medium">Modéré</button>
            <button type="button" class="${gs.glitchLevel === 'off' ? 'active' : ''}" data-cm-glitch="off">Désactivé</button>
          </div>
        </div>
        <div class="cm-opt-row col">
          <div class="cm-opt-label">Vitesse des réponses SMS</div>
          <div class="cm-seg">
            <button type="button" class="${gs.msgSpeed === 'normal' ? 'active' : ''}" data-cm-speed="normal">Normale</button>
            <button type="button" class="${gs.msgSpeed === 'fast' ? 'active' : ''}" data-cm-speed="fast">Rapide</button>
            <button type="button" class="${gs.msgSpeed === 'instant' ? 'active' : ''}" data-cm-speed="instant">Instantanée</button>
          </div>
        </div>
        <div class="cm-opt-row">
          <div>
            <div class="cm-opt-label">Apparence du téléphone</div>
            <div class="cm-opt-sub">${isLight ? 'Mode Clair' : 'Mode Sombre'}</div>
          </div>
          <button type="button" class="ios-switch ${isLight ? 'on' : ''}" id="cm-opt-theme"></button>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;padding-top:4px;">
          <button type="button" class="cm-btn accent" id="cm-replay-intro">Revoir l’introduction</button>
        </div>
      </div>
    `;

    els.cmSubpanel.querySelector('#cm-opt-vol')?.addEventListener('input', (e) => {
      const v = parseInt(e.target.value, 10) / 100;
      const lbl = els.cmSubpanel.querySelector('#cm-opt-vol-val');
      if (lbl) lbl.textContent = `${Math.round(v * 100)}%`;
      updateGameSettings({ volume: v, sfx: v > 0.02 });
      sound.setVolume(v);
      updateConsoleMenuAudioIcon();
    });
    els.cmSubpanel.querySelector('#cm-opt-music')?.addEventListener('click', () => {
      sound.playMenuHover();
      const next = !getGameSettings().menuMusic;
      updateGameSettings({ menuMusic: next });
      if (next && cmMenuOpen) sound.startMenuAmbience();
      else sound.stopMenuAmbience();
      updateConsoleMenuAudioIcon();
      openConsoleSubpanel('options');
    });
    els.cmSubpanel.querySelector('#cm-opt-sfx')?.addEventListener('click', () => {
      const next = !getGameSettings().sfx;
      updateGameSettings({ sfx: next });
      if (next) sound.playMenuHover();
      updateConsoleMenuAudioIcon();
      openConsoleSubpanel('options');
    });
    els.cmSubpanel.querySelector('#cm-opt-tension')?.addEventListener('click', () => {
      sound.playMenuHover();
      updateGameSettings({ tensionMelody: !getGameSettings().tensionMelody });
      openConsoleSubpanel('options');
    });
    els.cmSubpanel.querySelectorAll('[data-cm-glitch]').forEach((b) => {
      b.addEventListener('click', () => {
        sound.playMenuHover();
        updateGameSettings({ glitchLevel: b.dataset.cmGlitch });
        openConsoleSubpanel('options');
      });
    });
    els.cmSubpanel.querySelectorAll('[data-cm-speed]').forEach((b) => {
      b.addEventListener('click', () => {
        sound.playMenuHover();
        updateGameSettings({ msgSpeed: b.dataset.cmSpeed });
        openConsoleSubpanel('options');
      });
    });
    els.cmSubpanel.querySelector('#cm-opt-theme')?.addEventListener('click', () => {
      sound.playMenuHover();
      toggleTheme();
      openConsoleSubpanel('options');
    });
    els.cmSubpanel.querySelector('#cm-replay-intro')?.addEventListener('click', () => {
      sound.playMenuConfirm();
      cmMenuOpen = false;
      closeConsoleSubpanel(false);
      startBootSequence();
    });
  } else if (tab === 'credits') {
    els.cmSubpanel.innerHTML = `
      <div class="cm-sub-head">
        <h2 class="cm-sub-title">Crédits</h2>
        <button type="button" class="cm-sub-close" id="cm-sub-close">Retour</button>
      </div>
      <div class="cm-credits-box">
        <div class="cm-cred-studio">ARAKNIDE STUDIOS</div>
        <div class="cm-cred-row"><small>Création & Scénario</small><strong>Araknide Studios</strong></div>
        <div class="cm-cred-row"><small>Expérience Narrative</small><strong>Every Thorn — Chapitre 1</strong></div>
        <div class="cm-cred-row"><small>Moteur & Design Sonore</small><strong>pOS Interactive Engine</strong></div>
        <div style="font-size:11.5px;color:rgba(148,163,184,0.75);line-height:1.5;margin-top:4px;">
          Merci de jouer à Every Thorn. Chaque message, chaque silence et chaque choix tisse votre propre vérité.
        </div>
      </div>
    `;
  }

  els.cmSubpanel.querySelector('#cm-sub-close')?.addEventListener('click', () => closeConsoleSubpanel(true));
}

function openConsoleMenu(saveFirst = false) {
  if (saveFirst) {
    commitSaveToActiveSlot(false);
  }
  sound.stopRingback();
  sound.stopMusic();
  sound.stopMemoAudio();
  sound.stopCustomAudio();
  sound.stopMajorChoiceLoop();

  saveStore = readSaveStore();
  cmMenuOpen = true;
  cmFocusedIdx = 0;
  closeConsoleSubpanel(false);
  els.consoleMenu?.classList.remove('hidden', 'is-closing');
  renderConsoleMenuNav();
  updateConsoleMenuAudioIcon();
  startConsoleMenuBg();
  try {
    sound.startMenuAmbience();
  } catch (_) {}
}

els.consoleMenu?.addEventListener('pointerdown', () => {
  if (!cmMenuOpen) return;
  try {
    sound.ensureContext();
    if (sound.enabled && sound.menuMusicEnabled && !sound._menuAmb) {
      sound.startMenuAmbience();
    }
  } catch (_) {}
});

els.cmAudioBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  const next = !getGameSettings().menuMusic;
  updateGameSettings({ menuMusic: next });
  if (next) {
    sound.ensureContext();
    sound.startMenuAmbience();
    sound.playMenuHover();
  } else {
    sound.stopMenuAmbience();
  }
  updateConsoleMenuAudioIcon();
});

window.addEventListener('keydown', (e) => {
  if (bootActive) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
      e.preventDefault();
      advanceBootStage();
    }
    return;
  }
  if (cmMenuOpen) {
    if (e.key === 'Escape') {
      if (cmSubpanelTab) {
        e.preventDefault();
        closeConsoleSubpanel(true);
      }
      return;
    }
    if (cmSubpanelTab) return;
    const items = getConsoleNavItems();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmFocusedIdx = (cmFocusedIdx + 1) % items.length;
      syncConsoleNavFocus();
      sound.playMenuHover();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmFocusedIdx = (cmFocusedIdx - 1 + items.length) % items.length;
      syncConsoleNavFocus();
      sound.playMenuHover();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const target = items[cmFocusedIdx];
      if (target) handleConsoleNavAction(target.id);
    }
    return;
  }
  if (state.passcodeOpen && !state.unlocked && !state.emergencyOpen) {
    if (/^[0-9]$/.test(e.key)) handlePhonePasscodeDigit(e.key);
    if (e.key === 'Backspace' && phonePasscodeInput.length > 0) {
      phonePasscodeInput = phonePasscodeInput.slice(0, -1);
      updatePhonePasscodeDots();
      updateCancelButtonLabel();
    }
    if (e.key === 'Escape') closePasscodeSheet();
  }
});

/* ==================== PWA SERVICE WORKER ==================== */
(function initPWA() {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
})();

/* ==================== LIVE RELOAD (DEV SERVER) ==================== */
(function initLiveReload() {
  if (!/^https?:$/.test(location.protocol)) return;
  const isLocal = /^(localhost|127\.0\.0\.1|10\.|192\.168\.|172\.)/.test(location.hostname);
  const intervalMs = isLocal ? 3000 : 15000;
  let lastVersion = null;
  setInterval(async () => {
    if (document.hidden) return;
    try {
      const res = await fetch('/__version', { cache: 'no-store' });
      if (!res.ok) return;
      const v = (await res.text()).trim();
      if (lastVersion && v && v !== lastVersion) location.reload();
      lastVersion = v;
    } catch (_) {}
  }, intervalMs);
})();

/* ==================== BOOT ==================== */
applyGameSettings();
applyCustomWallpapers();
renderLockScreenNotifs();
updateClock();
setInterval(updateClock, 15000);
initBattery();
initSwipeToUnlock();
initBannerGestures();
initShadesGestures();
applyTheme();
syncControlCenterUi();
syncFoldableState(false);
updateNotifHandleCount();
renderHomeGrid();
updateCompanionPanel();
startBootSequence();


})();
