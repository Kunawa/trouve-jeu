// Main iOS OS Kernel, Lock Screen, Emergency Calls, Narrative Events & App Orchestrator
import {
  PASSCODE_PHONE,
  EMERGENCY_CONTACTS,
  INITIAL_CALL_RECENTS,
  INITIAL_CONVERSATIONS,
  DIALOGUE_CHOICES,
  CLUE_CATALOG,
} from './story.js';
import { HOME_APPS, DOCK_APPS } from './icons.js';
import { renderApp } from './apps.js';
import { sound } from './sound.js';
import { batteryMonitor } from './battery.js';

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function createInitialState() {
  return {
    unlocked: false,
    passcodeOpen: false,
    emergencyOpen: false,
    activeApp: null,
    photosUnlocked: false,
    photosAlbum: 'Toutes',
    activePhotoId: null,
    photoSlideDir: null,
    photoInfoOpen: false,
    activeNoteId: null,
    activeConversationId: null,
    typingConvId: null,
    waitingConvId: null,
    flappyBest: 14,
    patateBocalBest: 124,
    phoneTab: 'recents',
    dialNumber: '',
    safariTabId: 'tab-ticket',
    mapPlaceId: 'place-parking',
    calDay: 23,
    musicIndex: 0,
    musicPlaying: false,
    torchOn: false,
    alarms: [
      { time: '07:15', label: 'Fac / Stage photo', on: true },
      { time: '09:30', label: 'Week-end', on: false },
      { time: '20:00', label: 'Départ concert avec Léo', on: true },
    ],
    conversations: clone(INITIAL_CONVERSATIONS),
    callRecents: clone(INITIAL_CALL_RECENTS),
    openedVoicemails: new Set(),
    clues: new Set(),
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
let islandTimer = null;
let activeAppCleanup = null;

function runAppCleanup() {
  if (typeof activeAppCleanup === 'function') {
    try { activeAppCleanup(); } catch (_) {}
    activeAppCleanup = null;
  }
}

// DOM Refs
const $ = (id) => document.getElementById(id);

const els = {
  sbTime: $('sb-time'),
  statusBar: $('status-bar'),
  dynamicIsland: $('dynamic-island'),
  diContent: $('di-content'),
  sbBattery: $('sb-battery'),
  sbBatFill: $('sb-bat-fill'),
  sbBatPct: $('sb-bat-pct'),
  sbBatBolt: $('sb-bat-bolt'),
  introOverlay: $('intro-overlay'),
  introStartBtn: $('intro-start-btn'),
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
  pcDots: $('pc-dots'),
  pcKeypad: $('pc-keypad'),
  pcEmergencyBtn: $('pc-emergency-btn'),
  pcCancelBtn: $('pc-cancel-btn'),
  emergencySheet: $('emergency-sheet'),
  emCloseBtn: $('em-close-btn'),
  emContactsList: $('em-contacts-list'),
  homeScreen: $('home-screen'),
  appGrid: $('app-grid'),
  homeDock: $('home-dock'),
  appViewport: $('app-viewport'),
  appContainer: $('app-container'),
  appHomeBtn: $('app-home-btn'),
  callScreen: $('call-screen'),
  callAvatar: $('call-avatar'),
  callName: $('call-name'),
  callStatus: $('call-status'),
  callVoicemailBox: $('call-voicemail-box'),
  callVoicemailText: $('call-voicemail-text'),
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
  endingResetBtn: $('ending-reset-btn'),
  hwPowerBtn: $('hw-power-btn'),
  cpSoundBtn: $('cp-sound-btn'),
  cpClueCount: $('cp-clue-count'),
  cpCluesList: $('cp-clues-list'),
  cpChoicesList: $('cp-choices-list'),
  cpLockBtn: $('cp-lock-btn'),
  cpResetBtn: $('cp-reset-btn'),
  cpBatteryInfo: $('cp-battery-info'),
};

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
      els.cpBatteryInfo.textContent = `${pct}% ${snap.charging ? '(en charge ⚡)' : ''} — ${
        snap.isReal ? 'Synchronisée avec votre appareil' : 'Niveau par défaut (API Batterie restreinte par ce navigateur)'
      }`;
    }
  });
  batteryMonitor.init();
}

/* ==================== DYNAMIC ISLAND & BANNER ==================== */
function flashDynamicIsland(html, opts = {}) {
  clearTimeout(islandTimer);
  els.diContent.innerHTML = html;
  els.dynamicIsland.classList.add('expanded');
  els.dynamicIsland.classList.toggle('error', !!opts.error);

  islandTimer = setTimeout(() => {
    els.dynamicIsland.classList.remove('expanded', 'error');
    els.diContent.innerHTML = '';
  }, opts.duration || 2000);
}

let pendingBannerAction = null;
function showBanner({ icon = '💬', app = 'Messages', title, text, onClick }) {
  clearTimeout(bannerTimer);
  sound.playNotification();
  els.bannerIcon.textContent = icon;
  els.bannerApp.textContent = app;
  els.bannerTitle.textContent = title;
  els.bannerText.textContent = text;
  pendingBannerAction = onClick || null;
  els.iosBanner.classList.remove('hidden');

  bannerTimer = setTimeout(() => {
    els.iosBanner.classList.add('hidden');
  }, 5500);
}

els.iosBanner.addEventListener('click', () => {
  els.iosBanner.classList.add('hidden');
  clearTimeout(bannerTimer);
  if (pendingBannerAction) pendingBannerAction();
});

/* ==================== VISAGE ID & LOCK SCREEN ==================== */
function triggerFaceIdAttempt() {
  if (state.unlocked) return;
  els.lockFaceIdStatus.classList.remove('failed');
  els.lockPadlock.textContent = '🔒';
  els.lockFaceIdMsg.textContent = 'Visage ID…';
  flashDynamicIsland('<span>👤</span><span>Scan Visage ID…</span>', { duration: 1100 });

  setTimeout(() => {
    if (state.unlocked) return;
    sound.playError();
    els.lockFaceIdStatus.classList.add('failed');
    els.lockFaceIdMsg.textContent = 'Visage ID incorrect';
    flashDynamicIsland('<span style="color:#ff453a">✕</span><span style="color:#ff7b74">Visage ID non reconnu</span>', {
      error: true,
      duration: 2100,
    });
  }, 950);
}

function openPasscodeSheet() {
  if (state.unlocked) return;
  sound.playTap();
  state.passcodeOpen = true;
  phonePasscodeInput = '';
  updatePhonePasscodeDots();
  els.pcTitle.textContent = 'Saisir le code';
  els.pcTitle.style.color = '#fff';
  els.passcodeSheet.classList.remove('hidden');
  updateCancelButtonLabel();
}

function closePasscodeSheet() {
  sound.playTap(0.85);
  state.passcodeOpen = false;
  phonePasscodeInput = '';
  els.passcodeSheet.classList.add('hidden');
}

function updatePhonePasscodeDots() {
  const dots = els.pcDots.querySelectorAll('.pc-dot');
  dots.forEach((d, idx) => d.classList.toggle('filled', idx < phonePasscodeInput.length));
}

function updateCancelButtonLabel() {
  els.pcCancelBtn.textContent = phonePasscodeInput.length > 0 ? 'Effacer' : 'Annuler';
}

function handlePhonePasscodeDigit(digit) {
  if (phonePasscodeInput.length >= 4) return;
  sound.playTap(1.08);
  phonePasscodeInput += digit;
  updatePhonePasscodeDots();
  updateCancelButtonLabel();

  if (phonePasscodeInput.length === 4) {
    if (phonePasscodeInput === PASSCODE_PHONE) {
      unlockPhone();
    } else {
      sound.playError();
      els.pcDots.classList.remove('shake');
      void els.pcDots.offsetWidth;
      els.pcDots.classList.add('shake');
      els.pcTitle.textContent = 'Code incorrect';
      els.pcTitle.style.color = '#ff7b74';
      setTimeout(() => {
        phonePasscodeInput = '';
        updatePhonePasscodeDots();
        updateCancelButtonLabel();
      }, 420);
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
  flashDynamicIsland('<span style="color:#30d158">🔓</span><span>Déverrouillé</span>', { duration: 1500 });
  renderHomeGrid();
  updateCompanionPanel();

  // Subtle first live notification shortly after unlocking!
  if (!state.clues.has('unlock-ping')) {
    state.clues.add('unlock-ping');
    setTimeout(() => {
      if (!state.unlocked) return;
      showBanner({
        icon: '💬',
        app: 'Messages',
        title: 'Léo',
        text: "Lucas réponds bordel, je tourne autour de la salle depuis 15 min…",
        onClick: () => {
          state.activeConversationId = 'leo';
          openApp('messages');
        },
      });
    }, 2400);
  }
}

function lockPhone() {
  sound.playLock();
  sound.stopMemoAudio();
  runAppCleanup();
  state.unlocked = false;
  state.activeApp = null;
  state.passcodeOpen = false;
  state.emergencyOpen = false;
  els.appViewport.classList.add('hidden');
  els.homeScreen.classList.add('hidden');
  els.passcodeSheet.classList.add('hidden');
  els.emergencySheet.classList.add('hidden');
  els.lockScreen.classList.remove('hidden');
  setTimeout(triggerFaceIdAttempt, 350);
}

/* ==================== SWIPE UP GESTURE ON LOCK SCREEN ==================== */
function initSwipeToUnlock() {
  let startY = null;
  let dragging = false;

  els.lockScreen.addEventListener('pointerdown', (e) => {
    if (state.passcodeOpen || state.emergencyOpen || state.unlocked) return;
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

  els.lockScreen.addEventListener('pointerup', () => {
    dragging = false;
    startY = null;
  });

  els.lockSwipeZone.addEventListener('click', openPasscodeSheet);
  els.lockScreen.querySelectorAll('[data-open-passcode]').forEach((el) => {
    el.addEventListener('click', openPasscodeSheet);
  });
}

/* ==================== EMERGENCY CONTACTS & CALL SYSTEM ==================== */
function renderEmergencyContacts() {
  els.emContactsList.innerHTML = EMERGENCY_CONTACTS.map(
    (c) => `
      <button class="em-contact-card" data-em-id="${c.id}">
        <div class="em-avatar" style="background:${c.avatarColor}">${c.avatarText}</div>
        <div class="em-info">
          <div class="em-name">${c.name}</div>
          <div class="em-rel">${c.relation} • Contact d’urgence</div>
          <div class="em-phone">${c.phone}</div>
        </div>
        <div class="em-call-pill">📞</div>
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
  els.emergencySheet.classList.add('hidden');
}

function startCall(contact) {
  clearTimeout(callTimeout);
  sound.stopRingback();
  sound.stopMusic();
  state.musicPlaying = false;
  activeCallContact = contact;

  els.callAvatar.style.background = contact.avatarColor || '#3a3a3c';
  els.callAvatar.textContent = contact.avatarText || '👤';
  els.callName.textContent = contact.name;
  els.callStatus.textContent = 'appel en cours…';
  els.callVoicemailBox.classList.add('hidden');
  els.callRetryBtn.classList.add('hidden');
  els.callScreen.classList.remove('hidden');

  flashDynamicIsland(`<span style="color:#30d158">📞</span><span>${contact.name}</span>`, { duration: 2200 });

  // Log call in recents if unlocked later
  const now = new Date();
  const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  state.callRecents.unshift({
    id: `call-${Date.now()}`,
    contactId: contact.id,
    name: contact.name,
    sub: 'Appel sortant • Aucune réponse',
    time: t,
    type: 'outgoing',
    count: 1,
  });

  if (contact.answerBehavior === 'busy-eerie') {
    sound.startRingback((ringNum) => {
      els.callStatus.textContent = `sonnerie… (${ringNum})`;
    });
    callTimeout = setTimeout(() => {
      sound.stopRingback();
      sound.playError();
      els.callStatus.textContent = 'Appel rejeté';
      els.callVoicemailText.textContent = contact.voicemailTranscript;
      els.callVoicemailBox.classList.remove('hidden');
      els.callRetryBtn.classList.remove('hidden');
    }, 4200);
    return;
  }

  // Realistic ringing: Maman ❤️ rings 3 times and NEVER answers!
  sound.startRingback((ringNum) => {
    els.callStatus.textContent = ringNum === 1 ? 'appel en cours…' : 'sonnerie…';
  });

  callTimeout = setTimeout(() => {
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
  clearTimeout(callTimeout);
  sound.stopRingback();
  sound.playTap(0.75);
  els.callScreen.classList.add('hidden');
  activeCallContact = null;
}

/* ==================== HOME SCREEN & APPS ==================== */
function getUnreadMessagesCount() {
  return state.conversations.reduce((acc, c) => acc + (c.unread || 0), 0);
}

function buildAppTile(app) {
  let badgeHtml = '';
  if (app.id === 'messages') {
    const count = getUnreadMessagesCount();
    if (count > 0) badgeHtml = `<span class="app-badge">${count}</span>`;
  } else if (app.id === 'phone') {
    badgeHtml = `<span class="app-badge">5</span>`;
  }
  const lockDot =
    app.lockedBadge && !state.photosUnlocked
      ? `<span class="app-lock-dot" title="Protégée par un code">🔒</span>`
      : '';

  return `
    <button class="app-icon-tile" data-open-app="${app.id}">
      <div class="app-squircle" style="background:${app.bg}">
        ${app.svg}
        ${badgeHtml}
        ${lockDot}
      </div>
      <span class="app-label">${app.name}</span>
    </button>
  `;
}

function renderHomeGrid() {
  els.appGrid.innerHTML = HOME_APPS.map(buildAppTile).join('');
  els.homeDock.innerHTML = DOCK_APPS.map(buildAppTile).join('');
  document.querySelectorAll('[data-open-app]').forEach((btn) => {
    btn.addEventListener('click', () => openApp(btn.dataset.openApp));
  });
}

function openApp(appId) {
  sound.playTap(1.05);
  runAppCleanup();
  state.activeApp = appId;
  els.appViewport.classList.remove('hidden');
  renderApp(appId, els.appContainer, appContext);
}

function closeActiveApp() {
  sound.playTap(0.9);
  sound.stopMemoAudio();
  runAppCleanup();
  state.activeApp = null;
  els.appViewport.classList.add('hidden');
  renderHomeGrid();
}

/* ==================== NARRATIVE ENGINE & BRANCHING CHOICES ==================== */
function discoverClue(clueId) {
  if (!clueId || state.clues.has(clueId)) return;
  state.clues.add(clueId);
  updateCompanionPanel();
  checkClimaxTrigger();
}

function checkClimaxTrigger() {
  if (state.climaxTriggered) return;
  // Trigger dramatic twist once the player discovers major dark clues (Voice Memo OR both eerie Photos OR Urgent Note + 1 eerie clue)
  const majorClues = [
    'clue-voice-memo',
    'clue-photo-parking',
    'clue-photo-corridor',
    'clue-urgent-note',
  ];
  const foundMajor = majorClues.filter((id) => state.clues.has(id)).length;
  if (foundMajor >= 2 || state.clues.has('clue-voice-memo')) {
    state.climaxTriggered = true;
    setTimeout(() => {
      if (!state.unlocked) return;
      const kConv = state.conversations.find((c) => c.id === 'k');
      if (!kConv) return;
      const now = new Date();
      const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      kConv.messages.push(
        { id: `k-live-1`, from: 'them', text: "Tu n'es pas Lucas.", time: t },
        { id: `k-live-2`, from: 'them', text: "Je vois le téléphone actif. Pose-le où tu l'as trouvé et pars. Tout de suite.", time: t }
      );
      kConv.unread += 2;
      kConv.timeLabel = 'maint.';
      kConv.choiceStage = 'k_climax';
      renderHomeGrid();
      if (state.activeApp === 'messages') {
        renderApp('messages', els.appContainer, appContext);
      }
      showBanner({
        icon: '⚠️',
        app: 'Messages • Inconnu',
        title: '07 80 04 19 72',
        text: "Tu n'es pas Lucas. Pose ce téléphone où tu l'as trouvé. Tout de suite.",
        onClick: () => {
          state.activeConversationId = 'k';
          openApp('messages');
        },
      });
    }, 2600);
  }
}

function selectDialogueChoice(convId, choiceId) {
  const conv = state.conversations.find((c) => c.id === convId);
  if (!conv || !conv.choiceStage) return;
  const list = DIALOGUE_CHOICES[conv.choiceStage] || [];
  const choice = list.find((c) => c.id === choiceId);
  if (!choice) return;

  sound.playSend();
  const now = new Date();
  const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const sentMsg = { id: `me-${Date.now()}`, from: 'me', text: choice.text, time: t, receipt: 'Distribué' };
  conv.messages.push(sentMsg);
  conv.timeLabel = 'maint.';
  conv.choiceStage = null;

  if (choice.choiceTag) {
    state.choicesMade.push(choice.choiceTag);
  }
  if (choice.clueId) {
    discoverClue(choice.clueId);
  }

  // Realistic human delay: wait as if the recipient pulls their phone out of their pocket before reading & typing!
  state.waitingConvId = convId;
  state.typingConvId = null;
  updateCompanionPanel();
  if (state.activeApp === 'messages') {
    renderApp('messages', els.appContainer, appContext);
  }

  const replies = choice.replies || [];
  const readDelay = choice.readDelay ?? 2800;

  const refreshMessagesIfOpen = () => {
    if (state.activeApp === 'messages' && state.activeConversationId === convId) {
      renderApp('messages', els.appContainer, appContext);
    }
  };

  let cursor = readDelay;

  // Step 1: Recipient pulls out phone & reads message -> receipt turns to "Lu"
  setTimeout(() => {
    sentMsg.receipt = 'Lu';
    state.waitingConvId = null;
    if (replies.length > 0) {
      state.typingConvId = convId;
    }
    refreshMessagesIfOpen();
  }, readDelay);

  // Step 2: Sequential realistic typing & replies
  replies.forEach((rep, idx) => {
    if (idx > 0) {
      const pause = rep.pauseMs ?? 900;
      cursor += pause;
      const startTypingAt = cursor;
      setTimeout(() => {
        state.typingConvId = convId;
        refreshMessagesIfOpen();
      }, startTypingAt);
    }

    const typingMs = rep.typingMs ?? 2000;
    cursor += typingMs;
    const arriveAt = cursor;

    setTimeout(() => {
      const rNow = new Date();
      const rt = `${String(rNow.getHours()).padStart(2, '0')}:${String(rNow.getMinutes()).padStart(2, '0')}`;
      conv.messages.push({
        id: `rep-${Date.now()}-${idx}`,
        from: 'them',
        text: rep.text,
        time: rt,
      });
      state.typingConvId = null;
      sound.playNotification();

      const isLast = idx === replies.length - 1;
      if (isLast) {
        if (choice.nextStage === 'demo_end') {
          setTimeout(() => showDemoEnding(choice.choiceTag), 1600);
        } else {
          conv.choiceStage = choice.nextStage || null;
        }
      }

      if (state.activeApp === 'messages' && state.activeConversationId === convId) {
        renderApp('messages', els.appContainer, appContext);
      } else {
        conv.unread += 1;
        renderHomeGrid();
        showBanner({
          icon: '💬',
          app: 'Messages',
          title: conv.name,
          text: rep.text,
          onClick: () => {
            state.activeConversationId = convId;
            openApp('messages');
          },
        });
      }
    }, arriveAt);
  });
}

function showDemoEnding(endingChoice) {
  if (state.endingShown) return;
  state.endingShown = true;
  const catalogCount = Object.keys(CLUE_CATALOG).length;
  const foundKnown = Object.keys(CLUE_CATALOG).filter((k) => state.clues.has(k)).length;
  els.endingSummary.textContent =
    "Lucas Morel n'a pas simplement perdu son téléphone après le concert. Quelqu'un sait désormais que vous l'avez entre les mains… La suite de l'histoire dépendra de vos choix.";
  els.endingStats.innerHTML = `
    <div><strong>Dernier choix :</strong> ${endingChoice || 'Confrontation'}</div>
    <div style="margin-top:4px;"><strong>Indices découverts :</strong> ${foundKnown} / ${catalogCount}</div>
    <div style="margin-top:4px;"><strong>Décisions prises :</strong> ${state.choicesMade.length}</div>
  `;
  els.endingOverlay.classList.remove('hidden');
}

/* ==================== COMPANION PANEL SYNC ==================== */
function updateCompanionPanel() {
  const keys = Object.keys(CLUE_CATALOG);
  const found = keys.filter((k) => state.clues.has(k));
  els.cpClueCount.textContent = `${found.length} / ${keys.length}`;

  if (found.length === 0) {
    els.cpCluesList.innerHTML = `<li class="cp-empty">${
      state.unlocked
        ? 'Fouillez les applications (Messages, Notes, Photos, Dictaphone, Surfari…) pour trouver des indices.'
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
  els.cpSoundBtn.textContent = sound.enabled ? '🔊' : '🔇';
}

function resetGame() {
  sound.stopRingback();
  sound.stopMusic();
  sound.stopMemoAudio();
  runAppCleanup();
  state = createInitialState();
  phonePasscodeInput = '';
  els.endingOverlay.classList.add('hidden');
  els.callScreen.classList.add('hidden');
  els.appViewport.classList.add('hidden');
  els.homeScreen.classList.add('hidden');
  els.passcodeSheet.classList.add('hidden');
  els.emergencySheet.classList.add('hidden');
  els.lockScreen.classList.remove('hidden');
  els.introOverlay.classList.remove('hidden');
  updateCompanionPanel();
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
  setAppCleanup(fn) {
    runAppCleanup();
    activeAppCleanup = fn;
  },
};

/* ==================== EVENT WIRING ==================== */
els.introStartBtn.addEventListener('click', () => {
  els.introOverlay.classList.add('hidden');
  try {
    sound.ensureContext();
    sound.playTap();
  } catch (_) {}
  setTimeout(triggerFaceIdAttempt, 320);
});

els.pcKeypad.querySelectorAll('[data-digit]').forEach((btn) => {
  btn.addEventListener('click', () => handlePhonePasscodeDigit(btn.dataset.digit));
});

els.pcCancelBtn.addEventListener('click', () => {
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
els.callRetryBtn.addEventListener('click', () => {
  if (activeCallContact) startCall(activeCallContact);
});
els.callMuteBtn.addEventListener('click', () => {
  sound.playTap();
  els.callMuteBtn.classList.toggle('active');
});
els.callSpeakerBtn.addEventListener('click', () => {
  sound.playTap();
  els.callSpeakerBtn.classList.toggle('active');
});

els.lockTorchBtn.addEventListener('click', () => {
  sound.playTap();
  state.torchOn = !state.torchOn;
  els.lockTorchBtn.classList.toggle('on', state.torchOn);
  els.torchOverlay.classList.toggle('hidden', !state.torchOn);
});

els.lockCamBtn.addEventListener('click', () => {
  sound.playShutter();
  flashDynamicIsland('<span>📷</span><span>Appareil photo verrouillé</span>', { duration: 1400 });
});

els.appHomeBtn.addEventListener('click', closeActiveApp);
els.hwPowerBtn.addEventListener('click', () => {
  if (state.unlocked) lockPhone();
  else triggerFaceIdAttempt();
});

els.cpSoundBtn.addEventListener('click', toggleSound);
els.cpLockBtn.addEventListener('click', () => {
  if (state.unlocked) lockPhone();
  else triggerFaceIdAttempt();
});
els.cpResetBtn.addEventListener('click', resetGame);
els.endingContinueBtn.addEventListener('click', () => {
  sound.playTap();
  els.endingOverlay.classList.add('hidden');
});
els.endingResetBtn.addEventListener('click', resetGame);

// Physical keyboard support for fast passcode typing on desktop
window.addEventListener('keydown', (e) => {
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

/* ==================== PWA SERVICE WORKER & INSTALL ==================== */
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
      if (lastVersion && v && v !== lastVersion) {
        location.reload();
      }
      lastVersion = v;
    } catch (_) {}
  }, intervalMs);
})();

/* ==================== BOOT ==================== */
updateClock();
setInterval(updateClock, 15000);
initBattery();
initSwipeToUnlock();
renderHomeGrid();
updateCompanionPanel();
