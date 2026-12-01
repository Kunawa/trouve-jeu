// Complete narrative data, contacts, apps content, and branching choice trees for the demo
import { USER_MEDIA } from './media-manifest.js';

const _cfg = (typeof USER_MEDIA !== 'undefined' && USER_MEDIA.config) || {};
export const PASSCODE_PHONE = String(_cfg.codeTelephone || '1805');
export const PASSCODE_PHOTOS = String(_cfg.codePhotos || '1234');
export const PASSCODE_NOTES = String(_cfg.codeNotes || '1234');
export const BANK_CREDENTIALS = {
  userId: String(_cfg.banqueIdentifiant || '48291037'),
  password: String(_cfg.banqueMotDePasse || '739104'),
};

export const OWNER_PROFILE = Object.assign(
  {
    firstName: 'Lucas',
    lastName: 'Morel',
    birthday: '18 mai',
    email: 'l.morel99@pcloud.fr',
    phone: '06 78 14 52 90',
    venue: 'Le Hangar',
    concert: 'NEON PULSE — Live Tour',
  },
  _cfg.proprietaire || {}
);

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
      major: true,
      memoryFlag: 'leo_honnete',
      consequenceNotif: "Léo s'en souviendra — Cette action aura des conséquences…",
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
      major: true,
      memoryFlag: 'leo_mefiant',
      consequenceNotif: "Léo se méfie de vous — Cette action aura des conséquences…",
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

si qqn trouve mon tel regardez les dernieres photos dans la galerie, mon compte Kefa (@k_ombre77) et appelez leo ou la police.

il veut la carte SD de mardi soir, j'ai colle la mini balise GPS achetee sur Amazoof dans la doublure de ma veste !`,
  },
  {
    id: 'n-bank',
    title: 'NéoBanque — Identifiants',
    folder: 'Personnel',
    date: '14 mai',
    preview: 'Identifiant client : 48291037 • Code secret : 739104',
    clueId: 'clue-bank-creds',
    pinned: true,
    body: `Accès NéoBanque (à supprimer bientôt, ne jamais partager) :

• Numéro d'identifiant : 48291037
• Mot de passe / Code secret : 739104

Penser à vérifier le remboursement des places NEON PULSE de Léo et mes commandes Amazoof de la semaine.`,
  },
  {
    id: 'n2',
    title: 'Rappels & sécurité',
    folder: 'Notes',
    date: '12 mai',
    preview: 'Changer le code par défaut de Photos et Notes (1234)...',
    clueId: 'clue-photos-hint',
    pinned: false,
    body: `À faire cette semaine :
- Renvoyer les photos des balances à Clara
- Changer le vieux code par défaut de Photos et Notes (1234 c'est vraiment trop facile à deviner)
- Acheter la carte SD 128 Go + une mini balise GPS sur Amazoof au cas où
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

export const GOOGOL_TABS = [
  {
    id: 'tab-hangar',
    shortTitle: 'Quai Nord',
    query: 'livraisons nocturnes le hangar quai nord',
    results: [
      {
        id: 'r-courrier',
        site: 'lepetitcourrier.fr › faits-divers › hangar-quai-nord',
        title: 'Le Petit Courrier — Riverains inquiets : des livraisons nocturnes suspectes derrière Le Hangar',
        snippet: 'Depuis deux semaines, une berline sombre et des hommes en veste noire déchargent des caisses près du Parking Souterrain Est...',
        clueId: 'clue-news-article',
        pageTheme: 'news',
        pageBrand: 'LE PETIT COURRIER',
        pageHeading: 'Livraisons nocturnes suspectes derrière la salle Le Hangar',
        pageMeta: 'Publié il y a 3 jours • Rédaction Locale',
        pageBody: [
          "Plusieurs riverains de la rue du Quai Nord signalent depuis deux semaines des allées et venues inhabituelles entre 23h et 2h du matin, juste derrière la salle de concert Le Hangar.",
          "« Une berline sombre reste garée phares allumés dans la rampe du Parking Souterrain Est pendant que trois hommes en veste noire déplacent des caisses métalliques sans étiquette », témoigne un habitant.",
          "Interrogée par notre rédaction, la direction du Hangar assure n'avoir programmé aucune livraison de matériel technique à ces horaires. Un membre de la sécurité extérieure, surnommé « K. » par les habitués, aurait refusé de répondre aux questions.",
        ],
      },
      {
        id: 'r-forum',
        site: 'disculoc.fr › quartier-nord › topic-4821',
        title: 'DiscuLoc — Quelqu’un connaît le vigile “K.” à la porte de service Nord ?',
        snippet: 'Posté par @Nadia_69 : Il m’a crié dessus mardi soir parce que je prenais une photo de la façade du Hangar...',
        clueId: 'clue-forum-k',
        pageTheme: 'forum',
        pageBrand: 'DISCULOC • FORUM QUARTIER',
        pageHeading: 'Quelqu’un connaît le vigile « K. » près de la porte Nord ?',
        pageMeta: '14 réponses • Dernier message : Hier 19:12',
        pageBody: [
          "👤 Nadia_69 (il y a 4 jours) : Mardi soir vers 22h j'ai voulu prendre le néon du Hangar en photo et un grand type en manteau noir avec un badge staff m'a arraché le bras pour vérifier ma galerie. Flippant !",
          "👤 MarcV_Live (il y a 3 jours) : Ah oui, les techniciens l'appellent K. Il bosse même pas pour la régie son, il traîne toujours autour du Parking Est les soirs de calme.",
          "👤 Nico77 (Hier) : Faites gaffe si vous y allez pour NEON PULSE samedi, évitez le couloir de service Nord, c'est mal éclairé et y a plus de caméras.",
        ],
      },
      {
        id: 'r-mairie',
        site: 'mairie-nord.gouv-local.fr › travaux › parking-est',
        title: 'Info Voirie — Maintenance caméras Parking Souterrain Est (22–24 mai)',
        snippet: 'En raison d’une mise à niveau électrique, la vidéosurveillance du niveau -1 du Parking Est est coupée tout le week-end.',
        clueId: 'clue-cameras-off',
        pageTheme: 'official',
        pageBrand: 'INFO VOIRIE • SERVICE PUBLIC',
        pageHeading: 'Avis de coupure temporaire — Vidéosurveillance Parking Est',
        pageMeta: 'Communiqué officiel • Valable du 22 au 24 mai',
        pageBody: [
          "Dans le cadre des travaux d'éclairage du secteur Quai Nord / Le Hangar, les caméras de vidéosurveillance du Parking Souterrain Est (niveaux -1 et -2) seront hors service du vendredi 22 mai 18h au lundi 25 mai 08h.",
          "L'accès piéton par la porte de service Nord reste réservé aux équipes accréditées de la salle de spectacle.",
          "En cas d'incident, veuillez contacter les services d'urgence ou utiliser les bornes d'appel de l'avenue principale.",
        ],
      },
    ],
  },
  {
    id: 'tab-ticket',
    shortTitle: 'Billet Concert',
    query: 'billet neon pulse le hangar lucas morel',
    results: [
      {
        id: 'r-ebillet',
        site: 'billetterie.lehangar-live.fr › commande › HGR-8942-LM',
        title: 'E-Billet Officiel — NEON PULSE @ Le Hangar (Lucas Morel)',
        snippet: 'Commande #HGR-8942-LM confirmée — 2x Pass Fosse (68,00 €) — Samedi 23 mai 21h00, Porte B.',
        clueId: 'clue-owner-name',
        pageTheme: 'ticket',
        pageBrand: 'BILLETTERIE LE HANGAR',
        pageHeading: 'NEON PULSE — Live Tour (E-Billet #HGR-8942-LM)',
        pageMeta: 'Samedi 23 mai • 21h00 • Porte B — Fosse',
        pageBody: [
          "Titulaire : Lucas Morel (né le 18/05/2004)",
          "Email : l.morel99@pcloud.fr • Commande réglée par carte NéoBanque •••• 4912 (68,00 € le 12 mai)",
          "Accompagnant déclaré : Léo Valet — Accès fosse libre. Les appareils photo professionnels nécessitent une accréditation Studio Nord.",
        ],
      },
      {
        id: 'r-plan',
        site: 'lehangar-live.fr › infos-pratiques › acces',
        title: 'Le Hangar — Accès, Vestiaires & Sorties de secours',
        snippet: 'Entrée public Porte A & B. La Porte de service Nord donne directement sur la rampe du Parking Souterrain Est.',
        clueId: null,
        pageTheme: 'article',
        pageBrand: 'SALLE LE HANGAR',
        pageHeading: 'Plan d’accès & Consignes de sécurité',
        pageMeta: '18 Rue du Quai Nord • Capacité 2 400 personnes',
        pageBody: [
          "L'entrée du public s'effectue par le parvis principal (Portes A et B). Le bar central ferme à 00h15 après le rappel.",
          "La Porte de service Nord (à gauche de la scène) est strictement réservée aux artistes et livreurs ; elle mène par un couloir bétonné directement au Parking Souterrain Est.",
          "Objets trouvés : tout téléphone ou effet personnel ramassé peut être déposé au guichet dès le lundi 10h.",
        ],
      },
      {
        id: 'r-band',
        site: 'neonpulse-music.fr › tour › setlist',
        title: 'NEON PULSE — Tournée Afterhours Live 2026',
        snippet: 'Concert complet au Hangar ! Retrouvez les horaires des balances et la setlist officielle...',
        clueId: null,
        pageTheme: 'article',
        pageBrand: 'NEON PULSE OFFICIEL',
        pageHeading: 'Afterhours Live Tour — Date complète au Hangar !',
        pageMeta: 'Ouverture des portes 20h00 • Show 21h00 – 23h45',
        pageBody: [
          "Merci à toutes et tous, la date du 23 mai au Hangar affiche COMPLET !",
          "Setlist annoncée : 1. Midnight Echoes • 2. Subway Rain • 3. Backstage Shadows • 4. Neon Pulse • Rappel (23h35) : 02:00 AM.",
        ],
      },
    ],
  },
  {
    id: 'tab-urgence',
    shortTitle: 'Urgence',
    query: 'enregistrer audio discretement pphone urgence',
    results: [
      {
        id: 'r-poire',
        site: 'support.poire.fr › pos › dictaphone-verrouille',
        title: 'Support Poire — Lancer un mémo vocal discrètement écran éteint',
        snippet: 'Guide officiel pOS : comment démarrer le Dictaphone puis glisser son pPhone dans sa poche sans interrompre la capture.',
        clueId: null,
        pageTheme: 'official',
        pageBrand: 'SUPPORT POIRE • pOS',
        pageHeading: 'Enregistrer un mémo vocal avec l’écran verrouillé',
        pageMeta: 'Dernière consultation : Hier à 23h34',
        pageBody: [
          "1. Ouvrez l'application Dictaphone et lancez un nouvel enregistrement.",
          "2. Appuyez une fois sur le bouton latéral pour éteindre l'écran : l'enregistrement continue discrètement en arrière-plan même dans une poche.",
          "3. En cas de choc ou de chute du téléphone, le fichier audio est sauvegardé automatiquement dans Enregistrements.",
        ],
      },
      {
        id: 'r-secu',
        site: 'aide-secu.fr › conseils › suivi-la-nuit',
        title: 'Aide-Sécu — Que faire si quelqu’un vous suit après un concert ?',
        snippet: 'Ne quittez jamais les zones fréquentées, n’allez jamais seul dans un parking souterrain et prévenez un proche...',
        clueId: null,
        pageTheme: 'article',
        pageBrand: 'AIDE-SÉCU.FR',
        pageHeading: 'Réflexes essentiels si vous pensez être suivi la nuit',
        pageMeta: 'Guide citoyen • Consulté hier à 23h35',
        pageBody: [
          "• Restez dans un lieu éclairé avec du monde autour de vous. Ne répondez jamais à une injonction de sortir par une issue isolée.",
          "• Activez une balise GPS ou partagez votre position avec un proche de confiance.",
          "• Si vous devez cacher des preuves numériques, verrouillez vos dossiers Photos et Notes avec un code distinct.",
        ],
      },
      {
        id: 'r-gps',
        site: 'trouvetout-gps.fr › activation › mini-balise',
        title: 'TrouveTout — Activer votre Mini Balise GPS (achetée sur Amazoof)',
        snippet: 'Appairez votre balise format porte-clés en 10 secondes et glissez-la dans un sac ou une doublure de veste.',
        clueId: 'clue-gps-tag',
        pageTheme: 'article',
        pageBrand: 'TROUVETOUT GPS',
        pageHeading: 'Mode d’emploi — Mini Balise GPS Porte-Clés',
        pageMeta: 'Consulté le 22 mai à 17h40',
        pageBody: [
          "Votre balise TrouveTout émet un signal autonome pendant 14 jours sans recharge.",
          "Astuce discrétion : glissez le module dans une doublure de veste ou un sac photo. En cas de perte ou de vol, l'identifiant de suivi figure sur votre facture Amazoof.",
        ],
      },
    ],
  },
];

// Bank Transactions (100% matched with Amazoof orders & concert timeline!)
export const BANK_TRANSACTIONS = [
  { id: 'tx1', merchant: 'BAR LE HANGAR', category: 'Sorties', date: 'Hier, 21:18', amount: -18.50, ref: 'CB 4912 • 2 consommations' },
  { id: 'tx2', merchant: 'AMAZOOF.FR', category: 'Achats en ligne', date: '21 mai', amount: -49.90, ref: 'CMD #AZ-90421 (Carte SD 128 Go + Mini Balise GPS)', clueId: 'clue-bank-amazoof' },
  { id: 'tx3', merchant: 'AMAZOOF.FR', category: 'Achats en ligne', date: '19 mai', amount: -34.40, ref: 'CMD #AZ-88104 (Lampe LED + Gants tactiles)' },
  { id: 'tx4', merchant: 'BOULANGERIE DES TILLEULS', category: 'Alimentation', date: '18 mai', amount: -24.00, ref: 'CB 4912 • Gâteau anniversaire' },
  { id: 'tx5', merchant: 'AMAZOOF.FR', category: 'Achats en ligne', date: '15 mai', amount: -22.90, ref: 'CMD #AZ-85319 (Coque pPhone + Câble USB-C)' },
  { id: 'tx6', merchant: 'BILLETTERIE LE HANGAR', category: 'Loisirs', date: '12 mai', amount: -68.00, ref: 'CMD #HGR-8942-LM • 2x NEON PULSE' },
  { id: 'tx7', merchant: 'VIREMENT STUDIO NORD', category: 'Revenu', date: '05 mai', amount: +620.00, ref: 'Indemnité stage photo — Mai' },
];

// Amazoof (Fake Amazon) Orders & Storefront Catalog
export const AMAZOOF_ORDERS = [
  {
    id: 'AZ-90421',
    date: '21 mai',
    status: 'Livré le 22 mai',
    total: 49.90,
    clueId: 'clue-amazoof-gps',
    items: [
      { name: 'Mini Balise GPS "TrouveTout" Ultra-Fine (Autonomie 14j)', price: 25.00, emoji: '📡', note: 'ID Balise : TT-884-LUCAS' },
      { name: 'Carte SD Pro Extreme 128 Go — Spécial Photo/Vidéo 4K', price: 24.90, emoji: '💾', note: 'Lecture 170 Mo/s' },
    ],
  },
  {
    id: 'AZ-88104',
    date: '19 mai',
    status: 'Livré le 20 mai',
    total: 34.40,
    clueId: null,
    items: [
      { name: 'Lampe Torche Compacte LED Haute Puissance (Nuit)', price: 19.50, emoji: '🔦', note: 'Étanche IPX6' },
      { name: 'Gants Tactiles Noirs Fins — Compatibles Écran', price: 14.90, emoji: '🧤', note: 'Taille M' },
    ],
  },
  {
    id: 'AZ-85319',
    date: '15 mai',
    status: 'Livré le 17 mai',
    total: 22.90,
    clueId: null,
    items: [
      { name: 'Coque Antichoc Noire Mate pour pPhone 16 Pro', price: 14.90, emoji: '📱', note: 'Bords renforcés' },
      { name: 'Câble USB-C Tressé Nylon 2m Charge Rapide', price: 8.00, emoji: '🔌', note: 'Noir carbone' },
    ],
  },
];

export const AMAZOOF_CATALOG = [
  { id: 'cat1', name: 'Batterie Externe 20 000 mAh Ultra-Compacte', price: 29.99, rating: '4,8', reviews: 1420, emoji: '🔋', desc: 'Recharge ton pPhone jusqu’à 4 fois pendant un concert ou un voyage.' },
  { id: 'cat2', name: 'Peluche Patate Qui Crie (Édition Collector)', price: 14.50, rating: '4,9', reviews: 892, emoji: '🥔', desc: 'La vraie peluche inspirée du jeu viral Patate Bocal. Cadeau parfait !' },
  { id: 'cat3', name: 'Trépied Mini Flexible pour Photographe Nocturne', price: 21.90, rating: '4,6', reviews: 534, emoji: '📸', desc: 'Idéal pour les clichés longue exposition en concert sans flash.' },
  { id: 'cat4', name: 'Bouchons d’Oreilles Concert Haute Fidélité', price: 16.90, rating: '4,7', reviews: 2104, emoji: '🎧', desc: 'Réduit le volume de 22 dB sans déformer la musique live.' },
];

// Kefa (Fake Twitter) Profiles, Posts & DMs
export const KEFA_PROFILES = {
  lucas_mrl: {
    handle: 'lucas_mrl',
    name: 'Lucas Morel',
    avatarText: 'L',
    avatarColor: 'linear-gradient(135deg, #0a84ff, #5e5ce6)',
    bannerColor: 'linear-gradient(135deg, #1e1b4b, #312e81, #0ea5e9)',
    bio: 'Photographe concert freelance 📸 • Étudiant & stagiaire @StudioNord • Fan de @neonpulse_band • Né le 18 mai 🎂',
    location: 'Quartier des Tilleuls',
    joined: 'Inscrit en mars 2021',
    following: 184,
    followers: 412,
  },
  leo_vlt: {
    handle: 'leo_vlt',
    name: 'Léo',
    avatarText: 'L',
    avatarColor: 'linear-gradient(135deg, #4facfe, #007aff)',
    bannerColor: 'linear-gradient(135deg, #0c4a6e, #0284c7)',
    bio: 'Jamais à l’heure mais toujours en fosse 🎸 • Recordman autoproclamé à Patate Bocal 🥔',
    location: 'En terrasse',
    joined: 'Inscrit en juin 2020',
    following: 310,
    followers: 289,
  },
  clara_shoot: {
    handle: 'clara_shoot',
    name: 'Clara Delacroix',
    avatarText: 'C',
    avatarColor: 'linear-gradient(135deg, #a18cd1, #6c5ce7)',
    bannerColor: 'linear-gradient(135deg, #4c1d95, #7c3aed)',
    bio: 'Directrice photo @StudioNord • Accréditations scènes & festivals • Contact pro en DM',
    location: 'Studio Nord',
    joined: 'Inscrite en janvier 2019',
    following: 420,
    followers: 2840,
  },
  lehangar_live: {
    handle: 'lehangar_live',
    name: 'Le Hangar Live',
    avatarText: 'H',
    avatarColor: 'linear-gradient(135deg, #f97316, #dc2626)',
    bannerColor: 'linear-gradient(135deg, #7c2d12, #ea580c)',
    bio: 'Salle de concerts & cultures électroniques • 18 Rue du Quai Nord • Billetterie officielle',
    location: '18 Rue du Quai Nord',
    joined: 'Inscrit en septembre 2017',
    following: 95,
    followers: 18400,
  },
  neonpulse_band: {
    handle: 'neonpulse_band',
    name: 'NEON PULSE',
    avatarText: 'N',
    avatarColor: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
    bannerColor: 'linear-gradient(135deg, #831843, #6d28d9, #06b6d4)',
    bio: 'Afterhours Live Tour 2026 ⚡ Nouvel album dispo sur Musique',
    location: 'On Tour',
    joined: 'Inscrit en mai 2018',
    following: 42,
    followers: 94200,
  },
  petitcourrier: {
    handle: 'petitcourrier',
    name: 'Le Petit Courrier',
    avatarText: 'P',
    avatarColor: 'linear-gradient(135deg, #eab308, #ca8a04)',
    bannerColor: 'linear-gradient(135deg, #422006, #854d0e)',
    bio: 'Quotidien d’informations locales, faits divers et vie de quartier depuis 1984.',
    location: 'Rédaction Centre',
    joined: 'Inscrit en avril 2015',
    following: 210,
    followers: 12600,
  },
  memepatate_fr: {
    handle: 'memepatate_fr',
    name: 'Patate Daily 🥔',
    avatarText: '🥔',
    avatarColor: 'linear-gradient(135deg, #f59e0b, #b45309)',
    bannerColor: 'linear-gradient(135deg, #78350f, #f59e0b)',
    bio: '100% memes, 0% sérieux • Qui a déjà débloqué LA GIGA PATATE ENORMISSIIIIIME ?',
    location: 'Dans le bocal',
    joined: 'Inscrit en octobre 2023',
    following: 12,
    followers: 45800,
  },
  k_ombre77: {
    handle: 'k_ombre77',
    name: 'K.',
    avatarText: 'K',
    avatarColor: 'linear-gradient(135deg, #27272a, #09090b)',
    bannerColor: 'linear-gradient(135deg, #09090b, #27272a)',
    bio: '',
    location: '—',
    joined: 'Inscrit ce mois-ci',
    following: 1,
    followers: 0,
  },
};

export const KEFA_POSTS = [
  { id: 'kp1', author: 'leo_vlt', time: 'il y a 25 min', text: "Si quelqu'un est encore devant Le Hangar et a vu mon pote Lucas (veste en jean foncé, sac photo), envoyez un DM svp il répond plus depuis le rappel…", likes: 14, rekefs: 9, replies: 3, clueId: 'clue-kefa-leo' },
  { id: 'kp2', author: 'neonpulse_band', time: 'il y a 1 h', text: "LE HANGAR VOUS ÉTIEZ INCROYABLES CE SOIR !! 🔥⚡ Merci pour l'énergie sur le rappel, on n'oubliera jamais cette nuit !", likes: 1842, rekefs: 412, replies: 96 },
  { id: 'kp3', author: 'lucas_mrl', time: 'il y a 3 h', text: "Arrivé devant Le Hangar avec @leo_vlt ! La salle est blindée, ça va être légendaire 📸⚡ #NEONPULSE", likes: 27, rekefs: 2, replies: 4 },
  { id: 'kp4', author: 'memepatate_fr', time: 'il y a 4 h', text: "Je suis mort de rire j'ai fusionné jusqu'à « La Patate qui en réalité était une frite depuis le début » dans Patate Bocal et la voix m'a achevé 😭🥔", likes: 3410, rekefs: 890, replies: 124 },
  { id: 'kp5', author: 'lehangar_live', time: 'il y a 6 h', text: "⚠️ Rappel accès concert NEON PULSE : entrée uniquement Portes A & B. Merci de ne pas stationner devant la Porte de service Nord (accès staff uniquement).", likes: 164, rekefs: 28, replies: 11 },
  { id: 'kp6', author: 'lucas_mrl', time: '22 mai', text: "Colis Amazoof reçu pile à temps pour demain 👌 Plus qu'à formater la carte SD 128 Go et préparer l'appareil.", likes: 19, rekefs: 0, replies: 2 },
  { id: 'kp7', author: 'clara_shoot', time: '21 mai', text: "Super série sur les balances du Hangar mardi @lucas_mrl ! Par contre évite de traîner près du quai de déchargement la nuit, l'ambiance y est bizarre en ce moment.", likes: 48, rekefs: 3, replies: 5, clueId: 'clue-kefa-clara' },
  { id: 'kp8', author: 'petitcourrier', time: '20 mai', text: "🔍 FAITS DIVERS — Des riverains du Quai Nord s'inquiètent de déchargements nocturnes récurrents près du Parking Souterrain Est derrière Le Hangar.", likes: 312, rekefs: 118, replies: 47 },
  { id: 'kp9', author: 'lucas_mrl', time: '19 mai', text: "Fin de shoot au Hangar… J'ai cru voir un truc ultra louche sur le quai en repartant. Je vais peut-être garder ces deux clichés hors ligne.", likes: 11, rekefs: 0, replies: 2, clueId: 'clue-kefa-lucas' },
  { id: 'kp10', author: 'lucas_mrl', time: '18 mai', text: "22 ans aujourd'hui 🎉 Et ma petite sœur Inès m'a offert le meilleur fond d'écran du monde, je le change plus jamais ❤️", likes: 64, rekefs: 4, replies: 13 },
  { id: 'kp11', author: 'leo_vlt', time: '18 mai', text: "Joyeux anniv @lucas_mrl ! Je t'ai battu ton record à Groin-Saut (420 points) en guise de cadeau 🐷🥕", likes: 22, rekefs: 1, replies: 6 },
];

export const KEFA_DMS = [
  {
    id: 'dm-k',
    withHandle: 'k_ombre77',
    time: 'Hier 23:05',
    unread: true,
    clueId: 'clue-kefa-dm-k',
    messages: [
      { from: 'them', text: "J'ai vu ton post du 19 mai. « Garder ces deux clichés hors ligne ».", time: '23:02' },
      { from: 'them', text: "Tu ne vas rien poster du tout. Vérifie tes SMS.", time: '23:05' },
    ],
  },
  {
    id: 'dm-clara',
    withHandle: 'clara_shoot',
    time: '21 mai',
    unread: false,
    messages: [
      { from: 'them', text: "Tu m'as fait flipper tout à l'heure au studio. Tu es sûr que personne ne t'a vu prendre les photos mardi ?", time: '16:12' },
      { from: 'me', text: "J'étais caché derrière le camion régie, normalement non… mais j'ai tout mis sous code dans Photos par sécurité.", time: '16:18' },
    ],
  },
  {
    id: 'dm-leo',
    withHandle: 'leo_vlt',
    time: 'Hier 20:15',
    unread: false,
    messages: [
      { from: 'them', text: "Ramène la batterie externe si t'as ! On se retrouve devant la porte B", time: '20:10' },
      { from: 'me', text: "Ouaip j'arrive !", time: '20:15' },
    ],
  },
];

// Comments visible when opening any Kefa post
export const KEFA_COMMENTS = {
  kp1: [
    { author: 'clara_shoot', time: 'il y a 18 min', text: "Attends quoi ?! Il était pas avec toi dans la fosse ? Appelle-moi Léo !" },
    { author: 'lehangar_live', time: 'il y a 12 min', text: "Bonsoir, nos équipes ferment les portes A et B. Passez au guichet sécurité si besoin." },
  ],
  kp2: [
    { author: 'leo_vlt', time: 'il y a 50 min', text: "Concert de fou mais mon pote a disparu avant le rappel…" },
    { author: 'memepatate_fr', time: 'il y a 42 min', text: "Le son sur Midnight Echoes était lunaire !" },
  ],
  kp3: [
    { author: 'clara_shoot', time: 'il y a 2 h', text: "Amusez-vous bien les gars, pense aux photos du rappel !" },
  ],
  kp4: [
    { author: 'leo_vlt', time: 'il y a 3 h', text: "C'est impossible d'atteindre la dernière patate, elle est trop grosse dans le bocal !" },
    { author: 'lucas_mrl', time: 'il y a 3 h', text: "Skill issue @leo_vlt, j'ai déjà fait 124 points." },
  ],
  kp7: [
    { author: 'lucas_mrl', time: '21 mai', text: "Merci Clara ! T'inquiète j'ai fait attention en repartant." },
    { author: 'petitcourrier', time: '21 mai', text: "Bonjour, notre rédaction enquête sur le secteur du Quai Nord. N'hésitez pas à nous écrire." },
  ],
  kp8: [
    { author: 'lehangar_live', time: '20 mai', text: "Nous rappelons que la salle n'est pas liée aux véhicules stationnés sur la voie publique." },
    { author: 'clara_shoot', time: '20 mai', text: "Bizarre quand même que les caméras du Parking Est soient coupées pile ce week-end..." },
  ],
  kp9: [
    { author: 'clara_shoot', time: '19 mai', text: "Supprime ce post Lucas, on sait jamais qui lit ici..." },
  ],
  kp10: [
    { author: 'leo_vlt', time: '18 mai', text: "Le meilleur dessin du monde, joyeux anniv frérot !" },
  ],
};

// Interactive comment choices available ONLY on specific key tweets!
export const KEFA_COMMENT_CHOICES = {
  kp1: [
    {
      id: 'kc-leo-found',
      text: "Léo, ce n'est pas Lucas. J'ai trouvé son pPhone près du Parking Est, regarde tes Messages !",
      choiceTag: 'Commenté le post de Léo sur Kefa',
      clueId: 'clue-kefa-leo',
      replyAuthor: 'leo_vlt',
      replyText: "QUOI ?! Je regarde mes Messages tout de suite, ne bouge pas !",
    },
    {
      id: 'kc-leo-discreet',
      text: "Quelqu'un surveille ce compte (@k_ombre77). Ne donne aucune info publique ici, passe en privé.",
      choiceTag: 'Averti Léo discrètement sur Kefa',
      clueId: 'clue-kefa-leo',
      replyAuthor: 'leo_vlt',
      replyText: "Ok reçu… je supprime rien mais j'attends tes messages en privé.",
    },
  ],
  kp7: [
    {
      id: 'kc-clara-warn',
      text: "Clara, j'ai retrouvé le téléphone de Lucas. Est-ce que tu sais ce qu'il a photographié mardi ?",
      choiceTag: 'Questionné Clara publiquement sur Kefa',
      clueId: 'clue-kefa-clara',
      replyAuthor: 'clara_shoot',
      replyText: "Oh non… Vérifie son appli Photos et ses commandes Amazoof, il avait peur qu'on le suive !",
    },
  ],
  kp8: [
    {
      id: 'kc-press-tip',
      text: "Un photographe présent ce soir au Hangar a peut-être des preuves photo de ces livraisons.",
      choiceTag: 'Alerté Le Petit Courrier sur Kefa',
      clueId: 'clue-news-article',
      replyAuthor: 'petitcourrier',
      replyText: "Merci pour ce signalement. Notre journaliste de permanence vous contacte au plus vite.",
    },
  ],
};

// PoireStore (Fake App Store — cannot install apps yet!)
export const POIRESTORE_APPS = [
  { id: 'ps1', name: 'Instagrom', sub: 'Photos & Stories', cat: 'Réseaux', rating: '4,7', icon: 'camera', bg: 'linear-gradient(135deg, #f59e0b, #ec4899, #8b5cf6)' },
  { id: 'ps2', name: 'TockTock', sub: 'Vidéos courtes & trends', cat: 'Divertissement', rating: '4,8', icon: 'music', bg: 'linear-gradient(135deg, #111827, #06b6d4)' },
  { id: 'ps3', name: 'Snappo', sub: 'Messages éphémères', cat: 'Réseaux', rating: '4,5', icon: 'sparkle', bg: 'linear-gradient(135deg, #facc15, #eab308)' },
  { id: 'ps4', name: 'SpotiPoire', sub: 'Streaming musical', cat: 'Musique', rating: '4,9', icon: 'speaker', bg: 'linear-gradient(135deg, #22c55e, #15803d)' },
  { id: 'ps5', name: 'Clash of Patates', sub: 'Stratégie & Purée', cat: 'Jeux', rating: '4,6', icon: 'gamepad', bg: 'linear-gradient(135deg, #ea580c, #b91c1c)' },
  { id: 'ps6', name: 'MineCroûte', sub: 'Blocs & Survie', cat: 'Jeux', rating: '4,8', icon: 'box', bg: 'linear-gradient(135deg, #16a34a, #713f12)' },
  { id: 'ps7', name: 'UberFrites', sub: 'Livraison express nuit', cat: 'Cuisine', rating: '4,4', icon: 'bag', bg: 'linear-gradient(135deg, #0f172a, #10b981)' },
  { id: 'ps8', name: 'Vintedel', sub: 'Vêtements seconde main', cat: 'Shopping', rating: '4,7', icon: 'store', bg: 'linear-gradient(135deg, #0d9488, #0284c7)' },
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
  'clue-owner-name': "Propriétaire identifié : Lucas Morel (E-Billet Surfari)",
  'clue-owner-face': "Visage de Lucas et Léo identifié (Photos)",
  'clue-leo-contacted': "Contact établi avec Léo, le meilleur ami de Lucas",
  'clue-leo-vm': "Message vocal de Léo : un homme suspect a abordé Lucas près du bar",
  'clue-urgent-note': "Note d'urgence : Lucas a caché une mini balise GPS dans sa veste !",
  'clue-bank-creds': "Identifiants NéoBanque découverts dans les Notes verrouillées",
  'clue-bank-amazoof': "Relevé NéoBanque : achat Amazoof de 49,90 € confirmé le 21 mai",
  'clue-amazoof-gps': "Commande Amazoof : identifiant de la balise GPS de Lucas (TT-884-LUCAS)",
  'clue-photos-hint': "Code par défaut de Photos/Notes repéré dans Notes (1234)",
  'clue-photo-corridor': "Photo floue du couloir de service Nord à 23h39",
  'clue-photo-parking': "Photo du Parking Souterrain Est à 23h42 (voiture + pass au sol)",
  'clue-voice-memo': "Mémo vocal 23h43 : Lucas ne s'est pas perdu, il a été enlevé !",
  'clue-news-article': "Article Le Petit Courrier : livraisons suspectes derrière Le Hangar",
  'clue-cameras-off': "Avis voirie : caméras du Parking Est volontairement coupées ce week-end",
  'clue-kefa-dm-k': "DM Kefa de @k_ombre77 : il surveillait les posts de Lucas depuis mardi !",
  'clue-map-parking': "Dernière position GPS confirmée au Parking Souterrain Est",
};

// ===== AUTO-LOADER POUR LE DOSSIER /scenario (Discussions Messages & Appels Interactifs) =====
(function applyCustomScenarios() {
  if (typeof USER_MEDIA === 'undefined' || !USER_MEDIA.scenarios) return;

  // 1) Discussions personnalisées dans scenario/messages/*.json
  const customMsgs = USER_MEDIA.scenarios.messages || [];
  if (_cfg.remplacerDiscussionsParDefaut && customMsgs.length > 0) {
    INITIAL_CONVERSATIONS.length = 0;
  }

  customMsgs.forEach((sc, idx) => {
    const convId = String(sc.id || sc._fileKey || `perso_${idx}`);
    const stagePrefix = `sc_${convId}_`;

    if (sc.etapes && typeof sc.etapes === 'object') {
      Object.entries(sc.etapes).forEach(([stageName, choices]) => {
        if (!Array.isArray(choices)) return;
        DIALOGUE_CHOICES[stagePrefix + stageName] = choices.map((ch, ci) => ({
          id: ch.id || `${stagePrefix}${stageName}_${ci}`,
          text: ch.texte || ch.text || '...',
          major: Boolean(ch.majeur || ch.major),
          consequenceNotif: ch.notificationConsequence || ch.consequenceNotif || '',
          memoryFlag: ch.souvenir || ch.memoryFlag || '',
          requiresFlag: ch.siSouvenir || ch.requiresFlag || '',
          forbidsFlag: ch.siPasSouvenir || ch.forbidsFlag || '',
          readDelay: Number(ch.delaiLecture) > 0 ? Number(ch.delaiLecture) : 2400,
          replies: (ch.reponses || ch.replies || []).map((r) => ({
            pauseMs: Number(r.pauseAvant || r.pauseMs) || 0,
            typingMs: Number(r.tempsEcriture || r.typingMs) || 2000,
            text: typeof r === 'string' ? r : r.texte || r.text || '',
          })),
          nextStage: ch.suivant ? stagePrefix + ch.suivant : null,
          clueId: ch.indice || null,
          choiceTag: ch.tagChoix || ch.souvenir || null,
        }));
      });
    }

    const startStage = sc.etapeDepart ? stagePrefix + sc.etapeDepart : null;
    const convObj = {
      id: convId,
      name: sc.nom || convId,
      avatarText: sc.avatarLettre || String(sc.nom || '?').charAt(0).toUpperCase(),
      avatarColor: sc.avatarCouleur || 'linear-gradient(135deg, #0ea5e9, #6366f1)',
      unread: Number(sc.nonLus) || 0,
      timeLabel: sc.heure || 'Maintenant',
      isSms: Boolean(sc.estSms),
      messages: (sc.messagesInitiaux || []).map((m, mi) => ({
        id: `${convId}_m${mi}`,
        from: m.qui === 'date' || m.from === 'date' ? 'date' : m.qui === 'moi' || m.from === 'me' ? 'me' : 'them',
        text: m.texte || m.text || '',
        time: m.heure || m.time || '',
      })),
      choiceStage: startStage,
    };

    const existingIdx = INITIAL_CONVERSATIONS.findIndex((c) => c.id === convId);
    if (existingIdx >= 0) {
      INITIAL_CONVERSATIONS[existingIdx] = convObj;
    } else {
      INITIAL_CONVERSATIONS.unshift(convObj);
    }
  });

  // 2) Nouveaux contacts créés dans scenario/appels/*.json (ajoutés automatiquement à Contacts !)
  const customCalls = USER_MEDIA.scenarios.appels || [];
  customCalls.forEach((sc, idx) => {
    const cid = String(sc.contactId || sc.id || sc._fileKey || `appel_${idx}`);
    const exists = CONTACTS.some((c) => c.id === cid);
    if (!exists) {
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
})();
