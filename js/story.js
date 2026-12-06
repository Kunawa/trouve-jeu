// Every Thorn — 100% Author-Driven Story Data Loader (zero hardcoded fake scenarios!)
import { USER_MEDIA } from './media-manifest.js';

const _cfg = (typeof USER_MEDIA !== 'undefined' && USER_MEDIA.config) || {};
const _apps = (typeof USER_MEDIA !== 'undefined' && USER_MEDIA.apps) || {};

export const PASSCODE_PHONE = String(_cfg.codeTelephone || '1805');
export const PASSCODE_PHOTOS = String(_cfg.codePhotos || '1234');
export const PASSCODE_NOTES = String(_cfg.codeNotes || '1234');
export const BANK_CREDENTIALS = {
  userId: String(_cfg.banqueIdentifiant || '48291037'),
  password: String(_cfg.banqueMotDePasse || '739104'),
};

export const OWNER_PROFILE = Object.assign(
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

export const EMERGENCY_CONTACTS =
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
export const CONTACTS = [];
export const INITIAL_CALL_RECENTS = [];
export const VOICEMAILS = [];
export const INITIAL_CONVERSATIONS = [];
export const DIALOGUE_CHOICES = {};
export const DIALOGUE_STAGE_MESSAGES = {};
export const DIALOGUE_STAGE_MESSAGES_POS = {};
export const DIALOGUE_STAGE_MESSAGES_NEG = {};
export const PHOTOS_GALLERY = [];
export const NOTES_DATA = [];
export const FILES_DATA = [];
export const VOICE_MEMOS = [];
export const GOOGOL_TABS = [];
export const BANK_INFO = {
  balance: '0,00 €',
  cardLast4: '4912',
  iban: 'FR76 •••• 9042',
};
export const BANK_TRANSACTIONS = [];
export const AMAZOOF_ORDERS = [];
export const AMAZOOF_CATALOG = [];
export const KEFA_PROFILES = {};
export const KEFA_POSTS = [];
export const KEFA_DMS = [];
export const KEFA_COMMENTS = {};
export const KEFA_COMMENT_CHOICES = {};
export const KEFA_PLAYER_POST_CHOICES = [];
export const MAP_PLACES = [];
export const MUSIC_TRACKS = [];
export const CLUE_CATALOG = {};

// PoireStore catalog (non-narrative OS store shell)
export const POIRESTORE_APPS = [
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

export function ensureKefaProfile(rawHandle, displayName = '') {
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
