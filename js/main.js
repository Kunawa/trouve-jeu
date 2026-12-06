// Main pOS Kernel: Z Fold 8 Ultra Duo Unfold, Real Flashlight LED, Liquid Glass Control Center, Light/Dark Mode & SVG UI
import {
  PASSCODE_PHONE,
  EMERGENCY_CONTACTS,
  CONTACTS,
  INITIAL_CALL_RECENTS,
  INITIAL_CONVERSATIONS,
  DIALOGUE_CHOICES,
  DIALOGUE_STAGE_MESSAGES,
  DIALOGUE_STAGE_MESSAGES_POS,
  DIALOGUE_STAGE_MESSAGES_NEG,
  MUSIC_TRACKS,
  CLUE_CATALOG,
  ensureKefaProfile,
} from './story.js';
import { HOME_APPS, DOCK_APPS } from './icons.js';
import {
  renderApp,
  appendChatMessageDom,
  updateChatReceiptDom,
  setChatTypingDom,
  renderChatBottomBarDom,
  attachReactionDom,
} from './apps.js';
import { sound } from './sound.js';
import { batteryMonitor } from './battery.js';
import { svgIcon } from './svg.js';
import { USER_MEDIA } from './media-manifest.js';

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
