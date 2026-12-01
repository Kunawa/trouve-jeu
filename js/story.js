// Complete narrative data, contacts, apps content, and branching choice trees for the demo

export const PASSCODE_PHONE = '1805'; // Date on the birthday gift drawing: 18 / 05
export const PASSCODE_PHOTOS = '1234'; // Temporary demo passcode for Photos app

export const OWNER_PROFILE = {
  firstName: 'Lucas',
  lastName: 'Morel',
  birthday: '18 mai',
  email: 'l.morel99@pcloud.fr',
  phone: '06 78 14 52 90',
  venue: 'Le Hangar',
  concert: 'NEON PULSE — Live Tour',
};

export const EMERGENCY_CONTACTS = [
  {
    id: 'maman',
    name: 'Maman ❤️',
    relation: 'Mère',
    phone: '06 42 88 19 04',
    avatarText: 'M',
    avatarColor: 'linear-gradient(135deg, #ff6b8b, #e84393)',
    voicemailTranscript:
      "« Bonjour, vous êtes bien sur le répondeur de Claire Morel. Je ne peux pas répondre pour le moment, surtout s'il est tard ! Laissez-moi un message et je vous rappelle demain matin. »",
  },
];

export const CONTACTS = [
  {
    id: 'maman',
    name: 'Maman ❤️',
    relation: 'Mère • Contact d’urgence',
    phone: '06 42 88 19 04',
    email: 'claire.morel@orange.fr',
    note: 'Ne pas oublier de passer dimanche pour le déjeuner avec Inès.',
    avatarText: 'M',
    avatarColor: 'linear-gradient(135deg, #ff6b8b, #e84393)',
    favorite: true,
    emergency: true,
    answerBehavior: 'no-answer',
    voicemailTranscript:
      "« Bonjour, vous êtes bien sur le répondeur de Claire Morel. Je ne peux pas répondre pour le moment, laissez un message... »",
  },
  {
    id: 'leo',
    name: 'Léo',
    relation: 'Meilleur pote',
    phone: '06 91 33 47 18',
    email: 'leo.v@gmail.com',
    note: 'Billets concert Le Hangar envoyés le 12.',
    avatarText: 'L',
    avatarColor: 'linear-gradient(135deg, #4facfe, #007aff)',
    favorite: true,
    emergency: false,
    answerBehavior: 'voicemail',
    voicemailTranscript:
      "« C'est Léo ! Si t'es au concert, j'entends rien, envoie un message plutôt ! »",
  },
  {
    id: 'clara',
    name: 'Clara',
    relation: 'Collectif Photo',
    phone: '06 55 20 84 61',
    email: 'clara.delacroix@studio-nord.fr',
    note: 'Accréditation presse Le Hangar.',
    avatarText: 'C',
    avatarColor: 'linear-gradient(135deg, #a18cd1, #6c5ce7)',
    favorite: true,
    emergency: false,
    answerBehavior: 'voicemail',
    voicemailTranscript:
      "« Salut, c'est Clara. Je suis en shoot ou je dors, laisse un texto ! »",
  },
  {
    id: 'k',
    name: 'Numéro inconnu (K.)',
    relation: 'Non enregistré',
    phone: '07 80 04 19 72',
    email: '',
    note: '',
    avatarText: '?',
    avatarColor: 'linear-gradient(135deg, #434343, #1c1c1e)',
    favorite: false,
    emergency: false,
    answerBehavior: 'busy-eerie',
    voicemailTranscript:
      "« Le correspondant que vous essayez de joindre a raccroché. »",
  },
];

export const INITIAL_CALL_RECENTS = [
  { id: 'c1', contactId: 'maman', name: 'Maman ❤️', sub: 'Mobile', time: '00:12', type: 'missed', count: 2 },
  { id: 'c2', contactId: 'leo', name: 'Léo', sub: 'Mobile', time: '23:54', type: 'missed', count: 3 },
  { id: 'c3', contactId: 'k', name: '07 80 04 19 72', sub: 'Appel sortant • 11 s', time: '23:41', type: 'outgoing', count: 1 },
  { id: 'c4', contactId: 'leo', name: 'Léo', sub: 'Mobile • 2 min', time: '20:48', type: 'incoming', count: 1 },
  { id: 'c5', contactId: 'clara', name: 'Clara', sub: 'Mobile • 6 min', time: 'Hier', type: 'incoming', count: 1 },
];

export const VOICEMAILS = [
  {
    id: 'vm1',
    from: 'Léo',
    contactId: 'leo',
    time: '23:56',
    duration: '0:14',
    transcript:
      "« Lucas, réponds sérieux ! Le concert est fini, tout le monde sort du Hangar et t'es introuvable. J'ai vu le mec de la sécurité te parler près du bar… Rappelle-moi direct quand t'as ça. »",
    clueId: 'clue-leo-vm',
  },
  {
    id: 'vm2',
    from: 'Maman ❤️',
    contactId: 'maman',
    time: '00:13',
    duration: '0:11',
    transcript:
      "« Coucou mon grand, je voulais juste vérifier que tu étais bien rentré du concert avec Léo. Tu dois sûrement dormir ou ne plus avoir de batterie. Bisous, appelle-moi demain. »",
    clueId: null,
  },
];

// Branching conversations in Messages
export const INITIAL_CONVERSATIONS = [
  {
    id: 'leo',
    name: 'Léo',
    avatarText: 'L',
    avatarColor: 'linear-gradient(135deg, #4facfe, #007aff)',
    unread: 2,
    timeLabel: '23:58',
    messages: [
      { id: 'l1', from: 'them', text: "J'suis devant l'entrée du Hangar, ramène-toi ça va commencer !", time: '20:52' },
      { id: 'l2', from: 'me', text: "J'arrive dans 3 min, garde les places près de la régie", time: '20:54' },
      { id: 'l3', from: 'them', text: "Attends t'es passé où mec ?? Le rappel va commencer", time: '23:31' },
      { id: 'l4', from: 'them', text: "Je t'ai vu partir vers le couloir de service, tout va bien ?", time: '23:44' },
      { id: 'l5', from: 'them', text: "Lucas réponds bordel, je tourne autour de la salle depuis 15 min…", time: '23:58' },
    ],
    choiceStage: 'leo_intro',
  },
  {
    id: 'maman',
    name: 'Maman ❤️',
    avatarText: 'M',
    avatarColor: 'linear-gradient(135deg, #ff6b8b, #e84393)',
    unread: 1,
    timeLabel: '00:14',
    messages: [
      { id: 'm1', from: 'them', text: "Inès était trop fière de voir que tu as mis son dessin d'anniversaire en fond d'écran 🥰", time: 'Hier 18:10' },
      { id: 'm2', from: 'me', text: "Il est magnifique son dessin, je le garde toute l'année ! Fais-lui un gros bisou", time: 'Hier 18:16' },
      { id: 'm3', from: 'them', text: "Profite bien de ton concert avec Léo ! Envoie-moi un petit message quand tu rentres.", time: '20:30' },
      { id: 'm4', from: 'them', text: "Tout va bien mon chéri ? Tu n'as pas répondu à mon appel.", time: '00:14' },
    ],
    choiceStage: 'maman_intro',
  },
  {
    id: 'k',
    name: '07 80 04 19 72',
    avatarText: '?',
    avatarColor: 'linear-gradient(135deg, #48484a, #1c1c1e)',
    unread: 1,
    timeLabel: '23:37',
    isSms: true,
    messages: [
      { id: 'k1', from: 'them', text: "Je sais que c'est toi qui as pris les photos derrière le Hangar mardi soir.", time: '23:12' },
      { id: 'k2', from: 'me', text: "Qui êtes-vous ? J'ai rien gardé, j'ai tout supprimé je vous jure", time: '23:19' },
      { id: 'k3', from: 'them', text: "Menteur. On t'a vu dans la fosse ce soir.", time: '23:28' },
      { id: 'k4', from: 'them', text: "Sors par la porte de service Nord. Maintenant. Tout seul. Pas ton pote.", time: '23:37' },
    ],
    choiceStage: null, // Unlocks dramatic live threat choice after discovering clues!
  },
  {
    id: 'clara',
    name: 'Clara',
    avatarText: 'C',
    avatarColor: 'linear-gradient(135deg, #a18cd1, #6c5ce7)',
    unread: 0,
    timeLabel: 'Hier',
    messages: [
      { id: 'cl1', from: 'them', text: "Merci encore pour les clichés des balances mardi au Hangar !", time: 'Mer. 14:20' },
      { id: 'cl2', from: 'me', text: "De rien ! Par contre j'ai croisé des mecs hyper louches près du quai de déchargement, j'ai pris 2 photos par réflexe…", time: 'Mer. 14:26' },
      { id: 'cl3', from: 'them', text: "Attends quoi ? Garde-les au chaud mais fais gaffe, la sécu du Hangar rigole pas.", time: 'Mer. 14:31' },
      { id: 'cl4', from: 'me', text: "T'inquiète, j'ai verrouillé mon app Photos. On en reparle demain.", time: 'Mer. 14:33' },
    ],
    choiceStage: 'clara_intro',
  },
];

export const DIALOGUE_CHOICES = {
  leo_intro: [
    {
      id: 'leo_honest',
      text: "Salut Léo… Je ne suis pas Lucas. J'ai trouvé son téléphone par terre près du Hangar.",
      readDelay: 2800,
      replies: [
        { typingMs: 2100, text: "Quoi ?! Attends c'est une blague ?? Où exactement tu l'as trouvé ?" },
        { pauseMs: 900, typingMs: 2500, text: "Lucas ne lâche JAMAIS son téléphone… Regarde ses derniers messages ou ses photos, il avait l'air hyper stressé ce soir !" },
      ],
      nextStage: 'leo_followup',
      clueId: 'clue-leo-contacted',
      choiceTag: 'Honnête avec Léo',
    },
    {
      id: 'leo_direct',
      text: "J'ai ramassé ce téléphone devant la salle. C'est qui l'homme avec qui tu l'as vu partir ?",
      readDelay: 2600,
      replies: [
        { typingMs: 1900, text: "T'es qui toi ?! Rends-lui son tel tout de suite !" },
        { pauseMs: 1100, typingMs: 2700, text: "…Attends. Si t'as son téléphone c'est qu'il lui est arrivé un truc. Il est parti vers la porte de service Nord. Regarde dans ses Photos ou son Dictaphone, vite !" },
      ],
      nextStage: 'leo_followup',
      clueId: 'clue-leo-contacted',
      choiceTag: 'Direct avec Léo',
    },
  ],
  leo_followup: [
    {
      id: 'leo_ask_parking',
      text: "Il a reçu des menaces d'un numéro inconnu à 23h37. Tu peux vérifier vers le Parking Souterrain Est ?",
      readDelay: 3100,
      replies: [
        { typingMs: 2400, text: "Putain… Des menaces ?! J'y cours tout de suite, reste connecté sur son téléphone, je te tiens au courant !" },
      ],
      nextStage: null,
      clueId: 'clue-leo-parking',
      choiceTag: 'Envoyé Léo au parking',
    },
    {
      id: 'leo_warn_careful',
      text: "N'y va pas seul Léo, ça a l'air dangereux. Appelle la police ou rejoins la sécurité de la rue principale.",
      readDelay: 3000,
      replies: [
        { typingMs: 2500, text: "T'as raison, j'ai un mauvais pressentiment. J'attends devant l'entrée principale et je rassemble des preuves. Fouille son téléphone, dis-moi tout ce que tu trouves !" },
      ],
      nextStage: null,
      clueId: 'clue-leo-cautious',
      choiceTag: 'Prudent — protégé Léo',
    },
  ],
  maman_intro: [
    {
      id: 'maman_reassure',
      text: "Bonjour Madame, j'ai trouvé le téléphone de votre fils après le concert. J'essaie de joindre son ami Léo pour le lui rendre.",
      readDelay: 3800,
      replies: [
        { typingMs: 2700, text: "Oh mon Dieu… Merci de me prévenir. Vous êtes sûr qu'il va bien ? Il ne répond jamais aussi tard d'habitude, je m'inquiète tellement…" },
      ],
      nextStage: null,
      clueId: 'clue-maman-told',
      choiceTag: 'Prévenu la mère de Lucas',
    },
    {
      id: 'maman_wait',
      text: "Tout va bien Maman, plus beaucoup de batterie, je t'appelle demain matin ❤️",
      readDelay: 3600,
      replies: [
        { typingMs: 2000, text: "D'accord mon chéri, repose-toi bien. Bisous 😘" },
      ],
      nextStage: null,
      clueId: 'clue-maman-lied',
      choiceTag: 'Rassuré la mère (en se faisant passer pour Lucas)',
    },
  ],
  clara_intro: [
    {
      id: 'clara_ask',
      text: "Bonjour Clara, j'ai retrouvé le téléphone de Lucas près du Hangar. De quelles photos parliez-vous mardi ?",
      readDelay: 3200,
      replies: [
        { typingMs: 2800, text: "Attends quoi ?! Il l'a perdu ? Il m'a dit qu'il avait surpris des mecs en train de charger des caisses suspectes dans une berline noire derrière le Hangar… Il avait tout mis dans son appli Photos !" },
      ],
      nextStage: null,
      clueId: 'clue-clara-info',
      choiceTag: 'Interrogé Clara sur mardi soir',
    },
  ],
  k_climax: [
    {
      id: 'k_bluff',
      text: "Trop tard. J'ai déjà tout transféré et envoyé la localisation à la police.",
      readDelay: 2900,
      replies: [
        { typingMs: 1400, text: "Tu bluffes." },
        { pauseMs: 1000, typingMs: 2600, text: "Ne joue pas au héros. Si tu veux que Lucas rentre chez sa mère vivant, ne raccroche pas quand j'appelle." },
      ],
      nextStage: 'demo_end',
      clueId: 'clue-ending-bluff',
      choiceTag: 'Fin Démo : Bluff face à K.',
    },
    {
      id: 'k_comply',
      text: "Je ne sais rien, j'ai juste ramassé ce téléphone par terre. Laissez-le partir.",
      readDelay: 2700,
      replies: [
        { typingMs: 1500, text: "Alors efface tout. Maintenant." },
        { pauseMs: 1000, typingMs: 2500, text: "Et ne te retourne pas en sortant de la rue du Hangar. Je vois l'écran s'allumer." },
      ],
      nextStage: 'demo_end',
      clueId: 'clue-ending-caution',
      choiceTag: 'Fin Démo : Prudence face à K.',
    },
    {
      id: 'k_confront',
      text: "Où est Lucas ? J'ai entendu l'enregistrement audio, je sais que vous l'avez emmené.",
      readDelay: 3000,
      replies: [
        { typingMs: 1400, text: "Quel enregistrement ?" },
        { pauseMs: 1100, typingMs: 2200, text: "Mauvaise réponse. Reste exactement où tu es. On arrive." },
      ],
      nextStage: 'demo_end',
      clueId: 'clue-ending-confront',
      choiceTag: 'Fin Démo : Confrontation directe',
    },
  ],
};

export const PHOTOS_GALLERY = [
  {
    id: 'p5',
    src: './assets/photo-parking.jpg',
    title: 'Parking Souterrain Est',
    date: 'Hier, 23:42',
    location: 'Parking Est — Niveau -1',
    album: 'Récents',
    caption: "Photo prise à la hâte. Un pass backstage au sol, et les phares d'une berline sombre au fond…",
    clueId: 'clue-photo-parking',
    eerie: true,
  },
  {
    id: 'p4',
    src: './assets/photo-corridor.jpg',
    title: 'Couloir de service Nord',
    date: 'Hier, 23:39',
    location: 'Le Hangar — Accès Service',
    album: 'Récents',
    caption: "Cliché flou pris en marchant vite. Une silhouette bloque la porte coupe-feu au fond du couloir.",
    clueId: 'clue-photo-corridor',
    eerie: true,
  },
  {
    id: 'p3',
    src: './assets/photo-concert.jpg',
    title: 'NEON PULSE — Live',
    date: 'Hier, 22:18',
    location: 'Salle Le Hangar',
    album: 'Concert',
    caption: "Ambiance électrique dans la fosse. Tout avait encore l'air normal.",
    clueId: null,
  },
  {
    id: 'p2',
    src: './assets/photo-selfie.jpg',
    title: 'Avant le concert',
    date: 'Hier, 21:03',
    location: 'Parvis du Hangar',
    album: 'Concert',
    caption: "Lucas (à gauche) et Léo juste avant d'entrer dans la salle.",
    clueId: 'clue-owner-face',
  },
  {
    id: 'p1',
    src: './assets/wallpaper-birthday.jpg',
    title: "Dessin d'Inès 🎂",
    date: '18 mai, 19:40',
    location: 'Maison familiale',
    album: 'Favoris',
    caption: "Le cadeau d'anniversaire dessiné par sa petite sœur Inès pour le 18 mai.",
    clueId: null,
  },
];

export const NOTES_DATA = [
  {
    id: 'n1',
    title: 'URGENT — si on trouve ce tel',
    folder: 'Notes',
    date: 'Hier, 23:36',
    preview: 'je crois quils mont repere dans la fosse...',
    clueId: 'clue-urgent-note',
    pinned: true,
    body: `je crois quils mont repere dans la fosse.
le mec en veste noire qui ma parle mardi est juste a cote de la sortie nord.

si qqn trouve mon tel regardez les dernieres photos dans la galerie et appelez leo ou la police.

il veut la carte SD de mardi soir, je lai planquee sous`,
  },
  {
    id: 'n2',
    title: 'Rappels & sécurité',
    folder: 'Notes',
    date: '12 mai',
    preview: 'Changer le code par défaut de Photos (1234)...',
    clueId: 'clue-photos-hint',
    pinned: false,
    body: `À faire cette semaine :
- Renvoyer les photos des balances à Clara
- Changer le vieux code par défaut de l'appli Photos (1234 c'est vraiment trop facile à deviner)
- Acheter les billets NEON PULSE pour Léo
- Penser au cadeau d'Inès pour son gala de danse`,
  },
  {
    id: 'n3',
    title: 'Liste de courses',
    folder: 'Notes',
    date: '16 mai',
    preview: 'Café moulu, pâtes, sauce pesto, piles AA...',
    clueId: null,
    pinned: false,
    body: `• Café moulu
• Pâtes complètes + pesto
• Lait d'avoine
• Piles AA pour le flash cobra
• Carte SD 128 Go (neuve)
• Fleurs pour Maman dimanche`,
  },
  {
    id: 'n4',
    title: 'Idées setlist / photos concert',
    folder: 'Concert',
    date: 'Hier, 19:50',
    preview: 'Lumière cyan au début, focus foule sur le rappel...',
    clueId: null,
    pinned: false,
    body: `NEON PULSE @ Le Hangar
- Intro : contre-jour bleu/magenta depuis la gauche de la régie
- Ne pas utiliser le flash
- Demander à la sécu l'accès fosse photo pour les 3 premiers morceaux
- Retrouver Léo au bar central à 22h30`,
  },
];

export const VOICE_MEMOS = [
  {
    id: 'vmemo-2',
    title: 'Nouvel enreg. 14',
    date: 'Hier, 23:43',
    location: 'Parking Souterrain Est',
    durationSec: 19,
    durationLabel: '0:19',
    clueId: 'clue-voice-memo',
    isClue: true,
    transcriptSteps: [
      { at: 0, text: "[Bruit étouffé de tissu dans une poche — pas rapides sur du béton humide]" },
      { at: 3, text: "Voix de Lucas (essoufflé) : « Laisse-moi ! J'ai rien sur moi ! »" },
      { at: 6.5, text: "Voix grave (inconnue) : « Donne-moi le téléphone et la carte SD, Lucas. »" },
      { at: 9.5, text: "[Bruit de lutte — choc sourd violent : le téléphone tombe et glisse sur le sol]" },
      { at: 13, text: "Seconde voix : « Merde, son tel a glissé sous la grille ! »" },
      { at: 15.5, text: "Voix grave : « Laisse tomber, embarque-le dans la voiture, quelqu'un arrive ! »" },
      { at: 18, text: "[Portière qui claque violemment — moteur qui démarre]" },
    ],
  },
  {
    id: 'vmemo-1',
    title: 'Répétition guitare appart',
    date: '14 mai',
    location: 'Domicile',
    durationSec: 12,
    durationLabel: '0:12',
    clueId: null,
    isClue: false,
    transcriptSteps: [
      { at: 0, text: "[Accords calmes de guitare acoustique]" },
      { at: 5, text: "Lucas : « Ok, je garde ce riff pour la semaine prochaine… »" },
      { at: 9, text: "[Fin de l'enregistrement]" },
    ],
  },
];

export const SAFARI_TABS = [
  {
    id: 'tab-ticket',
    title: 'E-Billet — NEON PULSE @ Le Hangar',
    url: 'billetterie.lehangar-live.fr/ticket/8942',
    type: 'ticket',
    clueId: 'clue-owner-name',
  },
  {
    id: 'tab-news',
    title: 'Le Petit Courrier — Trafic nocturne près du Hangar ?',
    url: 'lepetitcourrier.fr/faits-divers/hangar-quai-nord',
    type: 'article',
    clueId: 'clue-news-article',
  },
  {
    id: 'tab-search',
    title: 'comment partager position urgence pphone - Recherche',
    url: 'chercheo.fr/search?q=partager+position+urgence',
    type: 'search',
    clueId: null,
  },
];

export const MAP_PLACES = [
  {
    id: 'place-hangar',
    name: 'Salle Le Hangar',
    subtitle: 'Concert NEON PULSE • 21:04',
    x: 46,
    y: 44,
    color: '#0a84ff',
    desc: "Lieu du concert. C'est à proximité de la rue adjacente que vous avez retrouvé ce téléphone.",
  },
  {
    id: 'place-corridor',
    name: 'Porte de service Nord',
    subtitle: 'Dernière photo prise • 23:39',
    x: 64,
    y: 32,
    color: '#ff9f0a',
    desc: "Accès réservé au personnel derrière la scène. Le numéro inconnu a ordonné à Lucas d'y venir seul.",
  },
  {
    id: 'place-parking',
    name: 'Parking Souterrain Est',
    subtitle: 'Dernier signal GPS • 23:43',
    x: 74,
    y: 62,
    color: '#ff453a',
    desc: "Point où le téléphone a enregistré le dernier mémo vocal avant d'être retrouvé à l'entrée de la rampe.",
    clueId: 'clue-map-parking',
  },
  {
    id: 'place-home',
    name: 'Domicile',
    subtitle: '14 Rue des Tilleuls',
    x: 24,
    y: 72,
    color: '#30d158',
    desc: "Adresse enregistrée comme domicile de Lucas Morel (à 18 minutes en métro).",
  },
];

export const MUSIC_TRACKS = [
  { id: 't1', title: 'Midnight Echoes', artist: 'NEON PULSE', album: 'Afterhours Live', duration: '3:42', color: 'linear-gradient(135deg, #6a11cb, #2575fc)' },
  { id: 't2', title: 'Subway Rain', artist: 'NEON PULSE', album: 'Afterhours Live', duration: '4:15', color: 'linear-gradient(135deg, #00c6ff, #0072ff)' },
  { id: 't3', title: 'Backstage Shadows', artist: 'NEON PULSE', album: 'Concrete Nights', duration: '3:58', color: 'linear-gradient(135deg, #f953c6, #b91d73)' },
  { id: 't4', title: '02:00 AM', artist: 'Lumen & K', album: 'Nocturne EP', duration: '3:19', color: 'linear-gradient(135deg, #232526, #414345)' },
];

export const CLUE_CATALOG = {
  'clue-owner-name': "Propriétaire identifié : Lucas Morel (via E-Billet Surfari)",
  'clue-owner-face': "Visage de Lucas et Léo identifié (Photos)",
  'clue-leo-contacted': "Contact établi avec Léo, le meilleur ami de Lucas",
  'clue-leo-vm': "Message vocal de Léo : Lucas a parlé à un homme suspect près du bar",
  'clue-urgent-note': "Note d'urgence de Lucas : quelqu'un le traquait pour une carte SD",
  'clue-photos-hint': "Code de l'application Photos repéré dans Notes (1234)",
  'clue-photo-corridor': "Photo floue du couloir de service Nord à 23h39",
  'clue-photo-parking': "Photo du Parking Souterrain Est à 23h42 (voiture + pass au sol)",
  'clue-voice-memo': "Mémo vocal 23h43 : Lucas ne s'est pas perdu, il a été enlevé !",
  'clue-news-article': "Article local : livraisons suspectes signalées derrière Le Hangar",
  'clue-clara-info': "Clara confirme que Lucas a photographié des hommes suspects mardi",
  'clue-map-parking': "Dernière position GPS confirmée au Parking Souterrain Est",
};
