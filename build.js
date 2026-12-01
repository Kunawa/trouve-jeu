#!/usr/bin/env node
// Builds universal non-module app.js (works on file://, LAN server, and any web host)
const fs = require('fs');
const path = require('path');

const root = __dirname;
const out = path.join(root, 'site-web');
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });
fs.mkdirSync(path.join(out, 'styles'), { recursive: true });

const order = [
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

console.log('Built app.js and synced site-web/ successfully.');
