// Two new parodic mini-games: Stick-Grappin (black stickman energy-grapple levels) & Groin-Saut (pig Doodle Jump parody!)
import { sound } from './sound.js';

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

export function renderStickGrappinApp(container, ctx) {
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
export function renderGroinSautApp(container, ctx) {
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
