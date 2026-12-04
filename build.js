#!/usr/bin/env node
// Scans media/ (photos+videos, custom icons, custom wallpapers, audio) + config/codes.json -> bundles app.js & syncs site-web/
const fs = require('fs');
const path = require('path');

const root = __dirname;
const out = path.join(root, 'site-web');
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });
fs.mkdirSync(path.join(out, 'styles'), { recursive: true });

const IMG_EXTS = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
const VID_EXTS = ['.mp4', '.mov', '.webm', '.m4v'];
const AUD_EXTS = ['.mp3', '.m4a', '.wav', '.ogg'];
const DOC_EXTS = ['.pdf', '.txt', '.md', '.doc', '.docx', '.jpg', '.jpeg', '.png', '.webp'];

function scanDir(relDir, exts) {
  const full = path.join(root, relDir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => !f.startsWith('.') && exts.includes(path.extname(f).toLowerCase()))
    .sort()
    .map((f) => {
      const ext = path.extname(f).toLowerCase();
      const base = path.basename(f, ext);
      const title = base.replace(/[_-]+/g, ' ').trim() || base;
      return {
        file: f,
        key: base.toLowerCase(),
        src: `./${relDir}/${encodeURIComponent(f)}`,
        title,
        mediaType: VID_EXTS.includes(ext) ? 'video' : IMG_EXTS.includes(ext) ? 'image' : 'audio',
      };
    });
}

function copyDirRecursive(srcDir, dstDir) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(dstDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const s = path.join(srcDir, entry.name);
    const d = path.join(dstDir, entry.name);
    if (entry.isDirectory()) copyDirRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}

function normalizeKey(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

// French & English aliases -> exact app IDs
const ICON_ALIASES = {
  photos: 'photos', photo: 'photos', galerie: 'photos',
  notes: 'notes', note: 'notes',
  files: 'files', fichiers: 'files', fichier: 'files', cours: 'files', documents: 'files',
  voicememos: 'voicememos', dictaphone: 'voicememos', enregistrements: 'voicememos',
  maps: 'maps', plans: 'maps', cartes: 'maps',
  calendar: 'calendar', calendrier: 'calendar',
  clock: 'clock', horloge: 'clock',
  camera: 'camera', appareilphoto: 'camera', photoappareil: 'camera',
  weather: 'weather', meteo: 'weather',
  calculator: 'calculator', calculatrice: 'calculator', calculette: 'calculator',
  bank: 'bank', banque: 'bank', neobanque: 'bank',
  kefa: 'kefa', twitter: 'kefa',
  amazoof: 'amazoof', amazon: 'amazoof', boutique: 'amazoof',
  appstore: 'appstore', poirestore: 'appstore', store: 'appstore',
  flappypatate: 'flappypatate', flappy: 'flappypatate',
  patatebocal: 'patatebocal', patate: 'patatebocal', bocal: 'patatebocal',
  stickgrappin: 'stickgrappin', stickman: 'stickgrappin', grappin: 'stickgrappin',
  groinsaut: 'groinsaut', cochon: 'groinsaut', doodle: 'groinsaut',
  settings: 'settings', reglages: 'settings', parametres: 'settings',
  phone: 'phone', telephone: 'phone', appels: 'phone',
  messages: 'messages', sms: 'messages', message: 'messages',
  safari: 'safari', surfari: 'safari', navigateur: 'safari', internet: 'safari',
  music: 'music', musique: 'music',
};

// Scan custom icons map: e.g. media/icones/kefa.png or telephone.png -> customIcons["phone"]
const customIconsList = scanDir('media/icones', IMG_EXTS);
const customIcons = {};
customIconsList.forEach((it) => {
  const norm = normalizeKey(it.key);
  const mapped = ICON_ALIASES[norm] || it.key;
  customIcons[mapped] = it.src;
});

// Scan custom live phone call audio: media/appels/maman.mp3, leo.m4a, 0642881904.mp3, etc.
const appelsList = scanDir('media/appels', AUD_EXTS);
const customAppels = {};
appelsList.forEach((it) => {
  const norm = normalizeKey(it.key);
  if (norm) customAppels[norm] = it.src;
});

// Scan custom wallpapers: media/fonds-ecran/verrouille.* and accueil.*
const wpList = scanDir('media/fonds-ecran', IMG_EXTS);
const customWallpapers = {};
wpList.forEach((it) => {
  if (it.key.includes('verrouil') || it.key === 'lock') customWallpapers.lock = it.src;
  if (it.key.includes('accueil') || it.key === 'home') customWallpapers.home = it.src;
});

// Scan custom potato voices: media/voix-patates/patate_0.* .. patate_7.*
const pvList = scanDir('media/voix-patates', AUD_EXTS);
const customPotatoVoices = {};
pvList.forEach((it) => { customPotatoVoices[it.key] = it.src; });

// Read optional user config/codes.json
let userConfig = {};
try {
  const cfgPath = path.join(root, 'config', 'codes.json');
  if (fs.existsSync(cfgPath)) {
    userConfig = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  }
} catch (err) {
  console.warn('Warning: could not parse config/codes.json:', err.message);
}

// Scan JSON scenario files in scenario/messages/ and scenario/appels/ (ignores files starting with _ or .)
function scanJsonDir(relDir) {
  const full = path.join(root, relDir);
  if (!fs.existsSync(full)) return [];
  const items = [];
  for (const f of fs.readdirSync(full).sort()) {
    if (f.startsWith('.') || f.startsWith('_') || !f.toLowerCase().endsWith('.json')) continue;
    const p = path.join(full, f);
    try {
      const parsed = JSON.parse(fs.readFileSync(p, 'utf8'));
      parsed._fileKey = path.basename(f, path.extname(f));
      items.push(parsed);
    } catch (err) {
      console.warn(`⚠️ Erreur JSON dans ${relDir}/${f} : ${err.message}`);
    }
  }
  return items;
}

function readOptionalJson(relPath, fallback) {
  const p = path.join(root, relPath);
  if (!fs.existsSync(p)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (err) {
    console.warn(`⚠️ Erreur JSON dans ${relPath} : ${err.message}`);
    return fallback;
  }
}

const customMessageScenarios = scanJsonDir('scenario/messages');
const customCallScenarios = scanJsonDir('scenario/appels');

const customAppsData = {
  kefa: readOptionalJson('scenario/kefa.json', null),
  notes: readOptionalJson('scenario/notes.json', null),
  photos: readOptionalJson('scenario/photos.json', null),
  dictaphone: readOptionalJson('scenario/dictaphone.json', null),
  surfari: readOptionalJson('scenario/surfari.json', null),
  banque: readOptionalJson('scenario/banque.json', null),
  amazoof: readOptionalJson('scenario/amazoof.json', null),
  voicemails: readOptionalJson('scenario/voicemails.json', null),
  musique: readOptionalJson('scenario/musique.json', null),
  contacts: readOptionalJson('scenario/contacts.json', null),
  plans: readOptionalJson('scenario/plans.json', null),
  fichiers: readOptionalJson('scenario/fichiers.json', null),
};

const mediaManifest = {
  photos: scanDir('media/photos', [...IMG_EXTS, ...VID_EXTS]),
  fichiers: scanDir('media/fichiers', DOC_EXTS),
  enregistrements: scanDir('media/enregistrements', AUD_EXTS),
  boiteVocale: scanDir('media/boite-vocale', AUD_EXTS),
  appels: customAppels,
  musique: scanDir('media/musique', AUD_EXTS),
  icons: customIcons,
  wallpapers: customWallpapers,
  potatoVoices: customPotatoVoices,
  config: userConfig,
  scenarios: {
    messages: customMessageScenarios,
    appels: customCallScenarios,
  },
  apps: customAppsData,
};

fs.writeFileSync(
  path.join(root, 'js', 'media-manifest.js'),
  `// Auto-generated by build.js from /media and /config folders\nexport const USER_MEDIA = ${JSON.stringify(mediaManifest, null, 2)};\n`,
  'utf8'
);

const order = [
  'svg.js',
  'media-manifest.js',
  'sound.js',
  'battery.js',
  'story.js',
  'icons.js',
  'social-commerce.js',
  'extra-games.js',
  'apps.js',
  'main.js',
];

let bundle = '(function () {\n"use strict";\n\n';
for (const f of order) {
  let code = fs.readFileSync(path.join(root, 'js', f), 'utf8');
  code = code.replace(/^import\s[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '');
  code = code.replace(/^export\s+(?=(const|let|var|function|class)\b)/gm, '');
  bundle += `/* ===== ${f} ===== */\n${code}\n\n`;
}
bundle += '})();\n';

fs.writeFileSync(path.join(root, 'app.js'), bundle, 'utf8');
fs.writeFileSync(path.join(out, 'app.js'), bundle, 'utf8');
fs.copyFileSync(path.join(root, 'index.html'), path.join(out, 'index.html'));
fs.copyFileSync(path.join(root, 'manifest.json'), path.join(out, 'manifest.json'));
fs.copyFileSync(path.join(root, 'sw.js'), path.join(out, 'sw.js'));
fs.copyFileSync(path.join(root, 'styles', 'ios.css'), path.join(out, 'styles', 'ios.css'));
copyDirRecursive(path.join(root, 'media'), path.join(out, 'media'));

console.log(
  `Built app.js + synced site-web/ (media: ${mediaManifest.photos.length} photos/videos, ${Object.keys(customIcons).length} icons, ${Object.keys(customAppels).length} appels audio | scenarios: ${customMessageScenarios.length} messages, ${customCallScenarios.length} appels).`
);
