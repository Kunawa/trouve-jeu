// Full-bleed custom squircle SVG icons for Home Screen & Dock (including Flappy Patate!)

export const HOME_APPS = [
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
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <line x1="0" y1="17.5" x2="60" y2="17.5" stroke="#d1d1d6" stroke-width="1.6" stroke-dasharray="3 2.5"/>
      <line x1="8" y1="27" x2="52" y2="27" stroke="#c7c7cc" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="8" y1="36.5" x2="52" y2="36.5" stroke="#c7c7cc" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="8" y1="46" x2="39" y2="46" stroke="#c7c7cc" stroke-width="2.6" stroke-linecap="round"/>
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
    bg: 'linear-gradient(180deg, #242428, #0e0e10)',
    svg: `<svg viewBox="0 0 60 60" fill="none">
      <rect x="7" y="7" width="20" height="20" rx="10" fill="#636366"/>
      <rect x="33" y="7" width="20" height="20" rx="10" fill="#ff9f0a"/>
      <rect x="7" y="33" width="20" height="20" rx="10" fill="#636366"/>
      <rect x="33" y="33" width="20" height="20" rx="10" fill="#ff9f0a"/>
      <path d="M17 12.5v9M12.5 17h9M38.5 17h9M38.5 40.5h9M38.5 45.5h9M12.5 43h9" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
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

export const DOCK_APPS = [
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
