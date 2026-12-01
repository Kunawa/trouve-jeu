// Main pOS Kernel: Lock Screen, Progressive Lockout, Safe Notification Center, Draggable Folders & Apps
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

const LAYOUT_KEY = 'trouve_home_layout_v2';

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
    // Ensure any newly added apps are present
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
  return [
    { id: 'n-leo', icon: '💬', app: 'Messages', title: 'Léo', text: "Lucas réponds bordel, je tourne autour de la salle depuis 15 min…", time: '23:58', targetApp: 'messages', convId: 'leo' },
    { id: 'n-maman', icon: '📞', app: 'Téléphone', title: 'Maman ❤️', text: '2 appels manqués', time: '00:12', targetApp: 'phone' },
    { id: 'n-kefa', icon: '✉️', app: 'Kefa', title: 'Nouveau DM de @k_ombre77', text: "Tu ne vas rien poster du tout. Vérifie tes SMS.", time: '23:05', targetApp: 'kefa', kefaDm: 'dm-k' },
    { id: 'n-az', icon: '📦', app: 'Amazoof', title: 'Colis livré', text: 'Votre commande #AZ-90421 (2 articles) a été livrée.', time: 'Hier', targetApp: 'amazoof' },
  ];
}

function createInitialState() {
  return {
    unlocked: false,
    passcodeOpen: false,
    emergencyOpen: false,
    notifCenterOpen: false,
    editMode: false,
    openFolderId: null,
    activeApp: null,
    photosUnlocked: false,
    notesUnlocked: false,
    photosAlbum: 'Toutes',
    activePhotoId: null,
    photoSlideDir: null,
    photoInfoOpen: false,
    activeNoteId: null,
    activeConversationId: null,
    typingConvId: null,
    waitingConvId: null,
    phoneTab: 'recents',
    dialNumber: '',
    safariTabId: 'tab-hangar',
    safariOpenPageId: null,
    mapPlaceId: 'place-parking',
    calDay: 23,
    musicIndex: 0,
    musicPlaying: false,
    torchOn: false,
    bankLoggedIn: false,
    bankDraftId: '',
    bankSelectedTx: null,
    kefaTab: 'feed',
    kefaProfileHandle: null,
    kefaDmId: null,
    kefaLikes: new Set(),
    kefaRekefs: new Set(),
    readKefaDms: new Set(),
    azTab: 'orders',
    azCart: [],
    flappyBest: 14,
    patateBocalBest: 124,
    stickLevel: 0,
    groinBest: 420,
    failedPasscodeCount: 0,
    lockoutUntil: 0,
    homeLayout: loadHomeLayout(),
    notifications: createInitialNotifications(),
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
let toastTimer = null;
let lockoutInterval = null;
let activeAppCleanup = null;

function runAppCleanup() {
  if (typeof activeAppCleanup === 'function') {
    try { activeAppCleanup(); } catch (_) {}
    activeAppCleanup = null;
  }
}

const $ = (id) => document.getElementById(id);

const els = {
  iphoneScreen: $('iphone-screen'),
  sbTime: $('sb-time'),
  statusBar: $('status-bar'),
  notifPullHandle: $('notif-pull-handle'),
  nphCount: $('nph-count'),
  systemToast: $('system-toast'),
  sbBattery: $('sb-battery'),
  sbBatFill: $('sb-bat-fill'),
  sbBatPct: $('sb-bat-pct'),
  sbBatBolt: $('sb-bat-bolt'),
  notifCenter: $('notif-center'),
  ncList: $('nc-list'),
  ncClearBtn: $('nc-clear-btn'),
  ncCloseBtn: $('nc-close-btn'),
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
  pcLockoutBanner: $('pc-lockout-banner'),
  pcDots: $('pc-dots'),
  pcKeypad: $('pc-keypad'),
  pcEmergencyBtn: $('pc-emergency-btn'),
  pcCancelBtn: $('pc-cancel-btn'),
  emergencySheet: $('emergency-sheet'),
  emCloseBtn: $('em-close-btn'),
  emContactsList: $('em-contacts-list'),
  homeScreen: $('home-screen'),
  homeEditBar: $('home-edit-bar'),
  homeEditDone: $('home-edit-done'),
  appGrid: $('app-grid'),
  homeDock: $('home-dock'),
  folderModal: $('folder-modal'),
  folderModalCard: $('folder-modal-card'),
  folderNameInput: $('folder-name-input'),
  folderModalGrid: $('folder-modal-grid'),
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
        snap.isReal ? 'Synchronisée avec votre appareil' : 'Niveau par défaut (API Batterie restreinte)'
      }`;
    }
  });
  batteryMonitor.init();
}

/* ==================== SYSTEM TOAST & SWIPEABLE BANNER ==================== */
function showToast(html, isError = false, duration = 2000) {
  clearTimeout(toastTimer);
  els.systemToast.innerHTML = html;
  els.systemToast.classList.toggle('error', !!isError);
  els.systemToast.classList.remove('hidden');
  toastTimer = setTimeout(() => {
    els.systemToast.classList.add('hidden');
    els.systemToast.classList.remove('error');
  }, duration);
}

let pendingBannerAction = null;
function showBanner({ icon = '💬', app = 'Messages', title, text, onClick, targetApp, convId, kefaDm }) {
  clearTimeout(bannerTimer);
  sound.playNotification();
  els.bannerIcon.textContent = icon;
  els.bannerApp.textContent = app;
  els.bannerTitle.textContent = title;
  els.bannerText.textContent = text;
  pendingBannerAction = onClick || null;
  els.iosBanner.style.transform = '';
  els.iosBanner.style.opacity = '';
  els.iosBanner.classList.remove('hidden');

  // Also log into in-game Notification Center (deduplicating same thread/title)
  state.notifications = state.notifications.filter(
    (x) => !(x.title === title && x.app === app)
  );
  state.notifications.unshift({
    id: `n-${Date.now()}-${Math.random()}`,
    icon,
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

// Swipe UP on banner to dismiss, or tap to open!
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
      // Dismissed upward!
      clearTimeout(bannerTimer);
      els.iosBanner.style.transform = 'translateY(-110px)';
      els.iosBanner.style.opacity = '0';
      setTimeout(() => {
        els.iosBanner.classList.add('hidden');
        els.iosBanner.style.transform = '';
        els.iosBanner.style.opacity = '';
      }, 190);
    } else if (Math.abs(dy) < 10) {
      // Regular tap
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

/* ==================== SAFE IN-GAME NOTIFICATION CENTER ==================== */
function updateNotifHandleCount() {
  const n = state.notifications.length;
  els.nphCount.textContent = String(n);
  els.nphCount.classList.toggle('zero', n === 0);
}

function openNotifCenter() {
  if (!state.unlocked && !els.introOverlay.classList.contains('hidden')) return;
  sound.playTap(1.05);
  state.notifCenterOpen = true;
  renderNotifCenter();
  els.notifCenter.classList.remove('hidden');
}

function closeNotifCenter() {
  sound.playTap(0.85);
  state.notifCenterOpen = false;
  els.notifCenter.classList.add('hidden');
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
        <div class="nc-item-ico">${n.icon}</div>
        <div class="nc-item-body">
          <div class="nc-item-top"><span>${n.app}</span><span>${n.time}</span></div>
          <div class="nc-item-title">${n.title}</div>
          <div class="nc-item-text">${n.text}</div>
        </div>
      </div>
    `
    )
    .join('');

  els.ncList.querySelectorAll('.nc-item').forEach((card) => {
    let sx = null;
    let sy = null;
    let dx = 0;
    let dy = 0;

    card.addEventListener('pointerdown', (e) => {
      sx = e.clientX;
      sy = e.clientY;
      dx = 0;
      dy = 0;
      card.style.transition = 'none';
    });
    card.addEventListener('pointermove', (e) => {
      if (sx === null) return;
      dx = e.clientX - sx;
      dy = e.clientY - sy;
      if (dy < -12 && Math.abs(dy) > Math.abs(dx)) {
        card.style.transform = `translateY(${dy}px)`;
        card.style.opacity = String(Math.max(0.15, 1 + dy / 90));
      } else if (dx > 12) {
        card.style.transform = `translateX(${dx}px)`;
        card.style.opacity = String(Math.max(0.15, 1 - dx / 180));
      }
    });
    const endCard = () => {
      if (sx === null) return;
      card.style.transition = '';
      const id = card.dataset.ncId;
      if (dy < -36 || dx > 75) {
        sound.playTap(0.9);
        state.notifications = state.notifications.filter((x) => x.id !== id);
        renderNotifCenter();
      } else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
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
    };
    card.addEventListener('pointerup', endCard);
    card.addEventListener('pointercancel', endCard);
  });
}

function initNotificationCenterGestures() {
  // 1) Tap OR pull down the safe top pill handle (never conflicts with Samsung's physical top edge!)
  let handleY = null;
  els.notifPullHandle.addEventListener('pointerdown', (e) => {
    handleY = e.clientY;
  });
  els.notifPullHandle.addEventListener('pointermove', (e) => {
    if (handleY !== null && e.clientY - handleY > 24) {
      handleY = null;
      openNotifCenter();
    }
  });
  els.notifPullHandle.addEventListener('pointerup', (e) => {
    if (handleY !== null) {
      handleY = null;
      if (state.notifCenterOpen) closeNotifCenter();
      else openNotifCenter();
    }
  });

  // 2) Safe upper-screen swipe-down zone (y between 28px and 150px inside the screen, safely below Samsung Android's edge!)
  let safeStartY = null;
  let safeStartX = null;
  els.iphoneScreen.addEventListener('pointerdown', (e) => {
    if (state.notifCenterOpen || state.passcodeOpen || state.emergencyOpen || state.editMode) return;
    if (e.target.closest('button, input, canvas')) return;
    const rect = els.iphoneScreen.getBoundingClientRect();
    const relY = e.clientY - rect.top;
    if (relY >= 24 && relY <= 155) {
      safeStartY = e.clientY;
      safeStartX = e.clientX;
    }
  });
  els.iphoneScreen.addEventListener('pointermove', (e) => {
    if (safeStartY === null) return;
    const dy = e.clientY - safeStartY;
    const dx = Math.abs(e.clientX - safeStartX);
    if (dy > 48 && dy > dx * 1.4) {
      safeStartY = null;
      openNotifCenter();
    }
  });
  els.iphoneScreen.addEventListener('pointerup', () => { safeStartY = null; });

  // 3) Swipe UP anywhere on Notification Center to close it
  let ncY = null;
  els.notifCenter.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.nc-item, button')) return;
    ncY = e.clientY;
  });
  els.notifCenter.addEventListener('pointermove', (e) => {
    if (ncY !== null && ncY - e.clientY > 45) {
      ncY = null;
      closeNotifCenter();
    }
  });
  els.notifCenter.addEventListener('pointerup', () => { ncY = null; });

  els.ncCloseBtn.addEventListener('click', closeNotifCenter);
  els.ncClearBtn.addEventListener('click', () => {
    sound.playTap();
    state.notifications = [];
    renderNotifCenter();
  });
}

/* ==================== VISAGE ID, LOCK SCREEN & PROGRESSIVE LOCKOUT ==================== */
function triggerFaceIdAttempt() {
  if (state.unlocked) return;
  els.lockFaceIdStatus.classList.remove('failed');
  els.lockPadlock.textContent = '🔒';
  els.lockFaceIdMsg.textContent = 'Visage ID…';
  showToast('<span>👤</span><span>Scan Visage ID…</span>', false, 1000);

  setTimeout(() => {
    if (state.unlocked) return;
    sound.playError();
    els.lockFaceIdStatus.classList.add('failed');
    els.lockFaceIdMsg.textContent = 'Visage ID incorrect';
    showToast('<span style="color:#ff453a">✕</span><span style="color:#ff948e">Visage ID non reconnu</span>', true, 2100);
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

      if (state.failedPasscodeCount === 5) {
        startLockout(15);
      } else if (state.failedPasscodeCount >= 6) {
        startLockout(30);
      } else {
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
  showToast('<span style="color:#30d158">🔓</span><span>Déverrouillé</span>', false, 1500);
  renderHomeGrid();
  updateCompanionPanel();

  if (!state.clues.has('unlock-ping')) {
    state.clues.add('unlock-ping');
    setTimeout(() => {
      if (!state.unlocked) return;
      showBanner({
        icon: '💬',
        app: 'Messages',
        title: 'Léo',
        text: "Lucas réponds bordel, je tourne autour de la salle depuis 15 min…",
        targetApp: 'messages',
        convId: 'leo',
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
  state.editMode = false;
  state.openFolderId = null;
  els.folderModal.classList.add('hidden');
  els.homeEditBar.classList.add('hidden');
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
    if (state.passcodeOpen || state.emergencyOpen || state.unlocked || state.notifCenterOpen) return;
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

  showToast(`<span style="color:#30d158">📞</span><span>${contact.name}</span>`, false, 2000);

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
      ? `<span class="app-lock-dot" title="Protégée par un code">🔒</span>`
      : '';

  return `
    <button type="button" class="app-icon-tile ${state.editMode ? 'jiggle' : ''}" data-open-app="${app.id}" ${extraAttrs}>
      <div class="app-squircle" style="background:${app.bg}">
        ${app.svg}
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
          .map((a) => `<div class="folder-mini-ico" style="background:${a.bg}">${a.svg}</div>`)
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

function enterEditMode() {
  if (state.editMode) return;
  state.editMode = true;
  if (navigator.vibrate) try { navigator.vibrate(25); } catch (_) {}
  els.homeEditBar.classList.remove('hidden');
  renderHomeGrid();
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
          if (folder.apps.length === 1) {
            state.homeLayout[fIdx] = { type: 'app', id: folder.apps[0] };
          } else {
            state.homeLayout.splice(fIdx, 1);
          }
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

  // Dock & Widgets simple clicks
  els.homeDock.querySelectorAll('[data-open-app]').forEach((btn) => {
    btn.addEventListener('click', () => openApp(btn.dataset.openApp));
  });
  document.querySelectorAll('.ios-widget[data-open-app]').forEach((w) => {
    w.onclick = () => openApp(w.dataset.openApp);
  });

  // Grid Tiles: tap to open, LONG-PRESS to move or merge into a folder!
  els.appGrid.querySelectorAll('[data-layout-idx]').forEach((tile) => {
    const idx = parseInt(tile.dataset.layoutIdx, 10);
    let holdTimer = null;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let ghost = null;
    let hoverIdx = null;
    let hoverMode = null; // 'merge' | 'reorder'

    const startDrag = (clientX, clientY) => {
      dragging = true;
      moved = true;
      if (!state.editMode) {
        state.editMode = true;
        els.homeEditBar.classList.remove('hidden');
        els.appGrid.querySelectorAll('.app-icon-tile').forEach((t) => t.classList.add('jiggle'));
      }
      tile.classList.add('dragging');
      ghost = tile.cloneNode(true);
      ghost.classList.add('drag-ghost');
      ghost.classList.remove('dragging', 'jiggle');
      ghost.style.left = `${clientX}px`;
      ghost.style.top = `${clientY}px`;
      document.body.appendChild(ghost);
      if (navigator.vibrate) try { navigator.vibrate(25); } catch (_) {}
    };

    const cleanupDrag = () => {
      clearTimeout(holdTimer);
      holdTimer = null;
      tile.classList.remove('dragging');
      els.appGrid.querySelectorAll('.merge-target').forEach((el) => el.classList.remove('merge-target'));
      if (ghost) {
        ghost.remove();
        ghost = null;
      }
    };

    tile.addEventListener('pointerdown', (e) => {
      startX = e.clientX;
      startY = e.clientY;
      moved = false;
      dragging = false;
      hoverIdx = null;
      hoverMode = null;

      const delay = state.editMode ? 120 : 420;
      holdTimer = setTimeout(() => startDrag(startX, startY), delay);
    });

    const onMove = (e) => {
      if (holdTimer && !dragging) {
        if (Math.hypot(e.clientX - startX, e.clientY - startY) > 12) {
          clearTimeout(holdTimer);
          holdTimer = null;
        }
        return;
      }
      if (!dragging || !ghost) return;
      ghost.style.left = `${e.clientX}px`;
      ghost.style.top = `${e.clientY}px`;

      // Hit-test grid tiles
      els.appGrid.querySelectorAll('.merge-target').forEach((el) => el.classList.remove('merge-target'));
      hoverIdx = null;
      hoverMode = null;

      const draggedItem = state.homeLayout[idx];
      const tiles = Array.from(els.appGrid.querySelectorAll('[data-layout-idx]'));
      for (const other of tiles) {
        const oIdx = parseInt(other.dataset.layoutIdx, 10);
        if (oIdx === idx) continue;
        const rect = other.getBoundingClientRect();
        if (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        ) {
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const distCenter = Math.hypot(e.clientX - cx, e.clientY - cy);
          hoverIdx = oIdx;
          if (draggedItem.type === 'app' && distCenter < rect.width * 0.34) {
            hoverMode = 'merge';
            other.classList.add('merge-target');
          } else {
            hoverMode = 'reorder';
          }
          break;
        }
      }
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);

      const wasDragging = dragging;
      cleanupDrag();

      if (wasDragging) {
        if (hoverIdx !== null && hoverIdx !== idx) {
          const src = state.homeLayout[idx];
          const dst = state.homeLayout[hoverIdx];
          if (hoverMode === 'merge' && src && src.type === 'app' && dst) {
            sound.playScore();
            if (dst.type === 'folder') {
              if (!dst.apps.includes(src.id)) dst.apps.push(src.id);
              state.homeLayout.splice(idx, 1);
            } else if (dst.type === 'app') {
              const newFolder = {
                type: 'folder',
                id: `folder-${Date.now()}`,
                name: guessFolderName(dst.id, src.id),
                apps: [dst.id, src.id],
              };
              state.homeLayout[hoverIdx] = newFolder;
              state.homeLayout.splice(idx, 1);
            }
          } else {
            // Reorder!
            sound.playTap();
            const [item] = state.homeLayout.splice(idx, 1);
            state.homeLayout.splice(hoverIdx, 0, item);
          }
          saveHomeLayout(state.homeLayout);
          renderHomeGrid();
        }
        return;
      }

      if (!moved) {
        if (tile.dataset.folderId) {
          openFolderModal(tile.dataset.folderId);
        } else if (tile.dataset.openApp && !state.editMode) {
          openApp(tile.dataset.openApp);
        }
      }
    };

    tile.addEventListener('pointerdown', () => {
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });
  });
}

function openApp(appId) {
  sound.playTap(1.05);
  runAppCleanup();
  if (state.editMode) exitEditMode();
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
  const majorClues = [
    'clue-voice-memo',
    'clue-photo-parking',
    'clue-photo-corridor',
    'clue-urgent-note',
    'clue-kefa-dm-k',
    'clue-amazoof-gps',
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
        targetApp: 'messages',
        convId: 'k',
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

  if (choice.choiceTag) state.choicesMade.push(choice.choiceTag);
  if (choice.clueId) discoverClue(choice.clueId);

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
  setTimeout(() => {
    sentMsg.receipt = 'Lu';
    state.waitingConvId = null;
    if (replies.length > 0) state.typingConvId = convId;
    refreshMessagesIfOpen();
  }, readDelay);

  replies.forEach((rep, idx) => {
    if (idx > 0) {
      cursor += rep.pauseMs ?? 900;
      const startTypingAt = cursor;
      setTimeout(() => {
        state.typingConvId = convId;
        refreshMessagesIfOpen();
      }, startTypingAt);
    }

    cursor += rep.typingMs ?? 2000;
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

      if (idx === replies.length - 1) {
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
          targetApp: 'messages',
          convId,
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
  els.cpSoundBtn.textContent = sound.enabled ? '🔊' : '🔇';
}

function resetGame() {
  sound.stopRingback();
  sound.stopMusic();
  sound.stopMemoAudio();
  runAppCleanup();
  try { localStorage.removeItem(LAYOUT_KEY); } catch (_) {}
  if (lockoutInterval) { clearInterval(lockoutInterval); lockoutInterval = null; }
  state = createInitialState();
  phonePasscodeInput = '';
  els.endingOverlay.classList.add('hidden');
  els.callScreen.classList.add('hidden');
  els.notifCenter.classList.add('hidden');
  els.folderModal.classList.add('hidden');
  els.homeEditBar.classList.add('hidden');
  els.appViewport.classList.add('hidden');
  els.homeScreen.classList.add('hidden');
  els.passcodeSheet.classList.add('hidden');
  els.emergencySheet.classList.add('hidden');
  els.lockScreen.classList.remove('hidden');
  els.introOverlay.classList.remove('hidden');
  updateNotifHandleCount();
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
  showToast,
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

// Full-hitbox instant pointerdown on every passcode button!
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
  showToast('<span>📷</span><span>Appareil photo verrouillé</span>', false, 1400);
});

els.homeEditDone.addEventListener('click', () => {
  sound.playTap();
  exitEditMode();
});

els.folderModal.addEventListener('click', (e) => {
  if (e.target === els.folderModal) {
    sound.playTap(0.9);
    els.folderModal.classList.add('hidden');
    state.openFolderId = null;
  }
});

els.folderNameInput.addEventListener('input', () => {
  const folder = state.homeLayout.find((x) => x.type === 'folder' && x.id === state.openFolderId);
  if (folder) {
    folder.name = els.folderNameInput.value.trim() || 'Dossier';
    saveHomeLayout(state.homeLayout);
    renderHomeGrid();
  }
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
initBannerGestures();
initNotificationCenterGestures();
updateNotifHandleCount();
renderHomeGrid();
updateCompanionPanel();
