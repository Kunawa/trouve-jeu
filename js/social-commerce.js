// NéoBanque (Bank App with Login), Kefa (Twitter Parody), and Amazoof (Amazon Parody)
import {
  BANK_CREDENTIALS,
  BANK_TRANSACTIONS,
  AMAZOOF_ORDERS,
  AMAZOOF_CATALOG,
  KEFA_PROFILES,
  KEFA_POSTS,
  KEFA_DMS,
  OWNER_PROFILE,
} from './story.js';
import { sound } from './sound.js';

function escSC(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* ==================== NÉOBANQUE (Bank App with Login) ==================== */
export function renderBankApp(container, ctx) {
  if (!ctx.state.bankLoggedIn) {
    container.innerHTML = `
      <div class="bank-login-wrap">
        <div style="text-align:center;margin-bottom:24px;">
          <div style="width:58px;height:58px;border-radius:18px;background:linear-gradient(135deg,#059669,#10b981);display:inline-flex;align-items:center;justify-content:center;font-size:28px;margin-bottom:10px;box-shadow:0 8px 22px rgba(16,185,129,0.35);">🏛️</div>
          <h2 style="margin:0;font-size:24px;">NéoBanque</h2>
          <p style="margin:5px 0 0;font-size:13px;color:var(--ios-text-sec);">Espace client sécurisé</p>
        </div>

        <label style="font-size:12px;color:#94a3b8;margin-bottom:4px;display:block;">Numéro d’identifiant</label>
        <input class="bank-input" id="bank-id-input" type="text" inputmode="numeric" placeholder="Ex : 48291037" value="${escSC(ctx.state.bankDraftId || '')}" />

        <label style="font-size:12px;color:#94a3b8;margin-bottom:4px;display:block;">Mot de passe / Code secret</label>
        <input class="bank-input" id="bank-pw-input" type="password" inputmode="numeric" placeholder="••••••••" />

        <div id="bank-err" style="color:#f87171;font-size:12.5px;min-height:18px;margin-bottom:8px;"></div>
        <button class="bank-btn" id="bank-login-btn">Se connecter</button>
        <p style="text-align:center;font-size:11.5px;color:var(--ios-text-sec);margin-top:14px;">
          Identifiants oubliés ? Vérifiez vos notes personnelles.
        </p>
      </div>
    `;

    const idInput = container.querySelector('#bank-id-input');
    const pwInput = container.querySelector('#bank-pw-input');
    const errEl = container.querySelector('#bank-err');

    const tryLogin = () => {
      const uid = (idInput.value || '').replace(/\s+/g, '').trim();
      const pw = (pwInput.value || '').replace(/\s+/g, '').trim();
      ctx.state.bankDraftId = uid;
      if (uid === BANK_CREDENTIALS.userId && pw === BANK_CREDENTIALS.password) {
        sound.playUnlock();
        ctx.state.bankLoggedIn = true;
        renderBankApp(container, ctx);
      } else {
        sound.playError();
        errEl.textContent = 'Identifiant ou mot de passe incorrect.';
      }
    };

    container.querySelector('#bank-login-btn')?.addEventListener('click', tryLogin);
    pwInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') tryLogin();
    });
    return;
  }

  // Logged-in account view
  const selectedTx = ctx.state.bankSelectedTx
    ? BANK_TRANSACTIONS.find((t) => t.id === ctx.state.bankSelectedTx)
    : null;

  if (selectedTx) {
    if (selectedTx.clueId) ctx.discoverClue(selectedTx.clueId);
    container.innerHTML = `
      <div class="ios-nav">
        <button class="ios-back-btn" id="bank-tx-back" style="color:#10b981;">‹ Compte</button>
        <span class="ios-nav-title">Détail paiement</span>
        <span style="width:48px"></span>
      </div>
      <div class="app-scroll" style="padding:18px 16px;">
        <div style="text-align:center;padding:18px 0 22px;border-bottom:0.5px solid var(--ios-sep-dark);">
          <div style="font-size:14px;color:var(--ios-text-sec);">${escSC(selectedTx.merchant)}</div>
          <div style="font-size:38px;font-weight:800;margin-top:4px;color:${selectedTx.amount > 0 ? '#34d399' : '#fff'};">
            ${selectedTx.amount > 0 ? '+' : ''}${selectedTx.amount.toFixed(2).replace('.', ',')} €
          </div>
          <div style="font-size:12.5px;color:var(--ios-text-sec);margin-top:4px;">${escSC(selectedTx.date)}</div>
        </div>
        <div class="settings-group" style="margin:16px 0;">
          <div class="settings-row"><span>Catégorie</span><span class="settings-val">${escSC(selectedTx.category)}</span></div>
          <div class="settings-row"><span>Statut</span><span class="settings-val" style="color:#34d399;">Confirmé</span></div>
          <div class="settings-row"><span>Carte</span><span class="settings-val">NéoCard •••• 4912</span></div>
          <div class="settings-row" style="flex-direction:column;align-items:flex-start;gap:4px;">
            <span style="font-size:12px;color:var(--ios-text-sec);">Libellé complet</span>
            <span>${escSC(selectedTx.ref)}</span>
          </div>
        </div>
      </div>
    `;
    container.querySelector('#bank-tx-back')?.addEventListener('click', () => {
      sound.playTap();
      ctx.state.bankSelectedTx = null;
      renderBankApp(container, ctx);
    });
    return;
  }

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#34d399;">NéoBanque</span>
      <button class="ios-back-btn" id="bank-logout" style="font-size:12.5px;color:#f87171;">Déconnexion</button>
    </div>
    <div class="app-scroll">
      <div class="bank-card-hero">
        <div style="display:flex;justify-content:space-between;font-size:11.5px;opacity:0.85;">
          <span>COMPTE COURANT</span>
          <span>NÉOCARD •••• 4912</span>
        </div>
        <div style="font-size:34px;font-weight:800;margin:10px 0 4px;">1 248,60 €</div>
        <div style="font-size:12.5px;opacity:0.85;">${escSC(OWNER_PROFILE.firstName)} ${escSC(OWNER_PROFILE.lastName)} • IBAN FR76 •••• 9042</div>
      </div>

      <div style="padding:8px 16px 4px;font-size:12px;font-weight:700;color:var(--ios-text-sec);letter-spacing:0.5px;">
        DERNIERS PAIEMENTS
      </div>

      ${BANK_TRANSACTIONS.map(
        (tx) => `
        <button class="bank-tx-row" data-tx="${tx.id}">
          <div>
            <div style="font-size:14.5px;font-weight:600;">${escSC(tx.merchant)}</div>
            <div style="font-size:12px;color:var(--ios-text-sec);margin-top:2px;">${escSC(tx.date)} • ${escSC(tx.category)}</div>
          </div>
          <div style="font-size:15px;font-weight:700;color:${tx.amount > 0 ? '#34d399' : '#fff'};">
            ${tx.amount > 0 ? '+' : ''}${tx.amount.toFixed(2).replace('.', ',')} €
          </div>
        </button>
      `
      ).join('')}
    </div>
  `;

  container.querySelectorAll('[data-tx]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.bankSelectedTx = b.dataset.tx;
      renderBankApp(container, ctx);
    });
  });

  container.querySelector('#bank-logout')?.addEventListener('click', () => {
    sound.playLock();
    ctx.state.bankLoggedIn = false;
    ctx.state.bankSelectedTx = null;
    renderBankApp(container, ctx);
  });
}

/* ==================== KEFA (Fake Twitter — Auto Logged In!) ==================== */
export function renderKefaApp(container, ctx) {
  const tab = ctx.state.kefaTab || 'feed';
  const profileHandle = ctx.state.kefaProfileHandle;
  const activeDmId = ctx.state.kefaDmId;

  // Profile View (clickable from ANY tweet or DM!)
  if (profileHandle && KEFA_PROFILES[profileHandle]) {
    const p = KEFA_PROFILES[profileHandle];
    const posts = KEFA_POSTS.filter((post) => post.author === profileHandle);
    container.innerHTML = `
      <div class="ios-nav">
        <button class="ios-back-btn" id="kefa-prof-back" style="color:#38bdf8;">‹ Retour</button>
        <span class="ios-nav-title">${escSC(p.name)}</span>
        <span style="width:48px"></span>
      </div>
      <div class="app-scroll">
        <div style="height:84px;background:${p.bannerColor};"></div>
        <div style="padding:0 16px 14px;border-bottom:0.5px solid var(--ios-sep-dark);">
          <div class="kefa-avatar" style="width:66px;height:66px;font-size:26px;margin-top:-33px;border:3px solid #000;background:${p.avatarColor};cursor:default;">
            ${escSC(p.avatarText)}
          </div>
          <div style="font-size:19px;font-weight:800;margin-top:6px;">${escSC(p.name)}</div>
          <div style="font-size:13px;color:var(--ios-text-sec);">@${escSC(p.handle)}</div>
          <p style="font-size:13.5px;line-height:1.4;margin:8px 0;">${escSC(p.bio || 'Aucune bio renseignée.')}</p>
          <div style="font-size:12px;color:var(--ios-text-sec);">📍 ${escSC(p.location)} • 📅 ${escSC(p.joined)}</div>
          <div style="display:flex;gap:14px;margin-top:8px;font-size:13px;">
            <span><strong>${p.following}</strong> <span style="color:var(--ios-text-sec);">abonnements</span></span>
            <span><strong>${p.followers}</strong> <span style="color:var(--ios-text-sec);">abonnés</span></span>
          </div>
        </div>
        ${
          posts.length
            ? posts.map((post) => renderKefaPostHtml(post, ctx)).join('')
            : `<div style="padding:26px;text-align:center;color:var(--ios-text-sec);font-size:13.5px;">@${escSC(p.handle)} n’a publié aucun kef.</div>`
        }
      </div>
    `;
    container.querySelector('#kefa-prof-back')?.addEventListener('click', () => {
      sound.playTap();
      ctx.state.kefaProfileHandle = null;
      renderKefaApp(container, ctx);
    });
    wireKefaPostEvents(container, ctx);
    return;
  }

  // DM Thread View
  if (tab === 'dms' && activeDmId) {
    const dm = KEFA_DMS.find((d) => d.id === activeDmId);
    if (dm) {
      if (dm.clueId) ctx.discoverClue(dm.clueId);
      const prof = KEFA_PROFILES[dm.withHandle];
      container.innerHTML = `
        <div class="ios-nav">
          <button class="ios-back-btn" id="kefa-dm-back" style="color:#38bdf8;">‹ Messages</button>
          <button class="kefa-author-btn" data-open-kefa-profile="${prof.handle}" style="text-align:center;">
            <div style="font-size:14px;font-weight:700;">${escSC(prof.name)}</div>
            <div style="font-size:11px;color:#38bdf8;">@${escSC(prof.handle)} • Voir profil</div>
          </button>
          <span style="width:48px"></span>
        </div>
        <div class="chat-messages">
          ${dm.messages
            .map(
              (m, i) => `
            ${i === 0 ? `<div class="chat-timestamp">${escSC(m.time)}</div>` : ''}
            <div class="bubble ${m.from}">${escSC(m.text)}</div>
          `
            )
            .join('')}
        </div>
        <div class="chat-readonly-bar">Connecté en tant que @lucas_mrl</div>
      `;
      container.querySelector('#kefa-dm-back')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.kefaDmId = null;
        renderKefaApp(container, ctx);
      });
      wireKefaProfileLinks(container, ctx);
      return;
    }
  }

  let bodyHtml = '';
  if (tab === 'feed') {
    bodyHtml = `
      <div class="ios-nav">
        <button class="kefa-avatar" data-open-kefa-profile="lucas_mrl" style="width:30px;height:30px;font-size:13px;background:${KEFA_PROFILES.lucas_mrl.avatarColor};">L</button>
        <span class="ios-nav-title" style="color:#38bdf8;font-weight:900;font-size:18px;">Kefa</span>
        <span style="font-size:11px;color:var(--ios-text-sec);">@lucas_mrl</span>
      </div>
      <div class="app-scroll">
        ${KEFA_POSTS.map((post) => renderKefaPostHtml(post, ctx)).join('')}
      </div>
    `;
  } else if (tab === 'dms') {
    bodyHtml = `
      <div class="ios-nav">
        <span class="ios-nav-title">Messages privés</span>
        <span style="font-size:11.5px;color:#38bdf8;">@lucas_mrl</span>
      </div>
      <div class="app-scroll">
        ${KEFA_DMS.map((dm) => {
          const prof = KEFA_PROFILES[dm.withHandle];
          const last = dm.messages[dm.messages.length - 1];
          return `
            <button class="msg-list-item" data-kefa-dm="${dm.id}">
              <span class="msg-unread-dot ${dm.unread && !ctx.state.readKefaDms.has(dm.id) ? '' : 'read'}"></span>
              <div class="msg-avatar" style="background:${prof.avatarColor}">${escSC(prof.avatarText)}</div>
              <div class="msg-meta">
                <div class="msg-row-top">
                  <span class="msg-name">${escSC(prof.name)} <span class="kefa-handle">@${escSC(prof.handle)}</span></span>
                  <span class="msg-time">${escSC(dm.time)}</span>
                </div>
                <div class="msg-snip">${escSC(last.text)}</div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  } else if (tab === 'me') {
    ctx.state.kefaProfileHandle = 'lucas_mrl';
    return renderKefaApp(container, ctx);
  }

  container.innerHTML = `
    ${bodyHtml}
    <nav class="ios-tabbar">
      <button class="ios-tab ${tab === 'feed' ? 'active' : ''}" data-ktab="feed"><span class="tab-ico">🏠</span>Fil</button>
      <button class="ios-tab ${tab === 'dms' ? 'active' : ''}" data-ktab="dms"><span class="tab-ico">✉️</span>Messages</button>
      <button class="ios-tab" data-open-kefa-profile="lucas_mrl"><span class="tab-ico">👤</span>Profil</button>
    </nav>
  `;

  container.querySelectorAll('[data-ktab]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.kefaTab = b.dataset.ktab;
      ctx.state.kefaDmId = null;
      ctx.state.kefaProfileHandle = null;
      renderKefaApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-kefa-dm]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      const id = b.dataset.kefaDm;
      ctx.state.readKefaDms.add(id);
      ctx.state.kefaDmId = id;
      renderKefaApp(container, ctx);
    });
  });

  wireKefaPostEvents(container, ctx);
}

function renderKefaPostHtml(post, ctx) {
  const prof = KEFA_PROFILES[post.author] || KEFA_PROFILES.lucas_mrl;
  const liked = ctx.state.kefaLikes.has(post.id);
  const rekefed = ctx.state.kefaRekefs.has(post.id);
  if (post.clueId) ctx.discoverClue(post.clueId);

  return `
    <article class="kefa-post">
      <button class="kefa-avatar" data-open-kefa-profile="${prof.handle}" style="background:${prof.avatarColor};">${escSC(prof.avatarText)}</button>
      <div class="kefa-body">
        <button class="kefa-author-btn" data-open-kefa-profile="${prof.handle}">
          <strong>${escSC(prof.name)}</strong> <span class="kefa-handle">@${escSC(prof.handle)} · ${escSC(post.time)}</span>
        </button>
        <div class="kefa-text">${escSC(post.text)}</div>
        <div class="kefa-actions">
          <span>💬 ${post.replies}</span>
          <button class="kefa-act-btn ${rekefed ? 'rekefed' : ''}" data-kefa-rk="${post.id}">🔁 ${post.rekefs + (rekefed ? 1 : 0)}</button>
          <button class="kefa-act-btn ${liked ? 'liked' : ''}" data-kefa-like="${post.id}">${liked ? '❤️' : '🤍'} ${post.likes + (liked ? 1 : 0)}</button>
        </div>
      </div>
    </article>
  `;
}

function wireKefaProfileLinks(container, ctx) {
  container.querySelectorAll('[data-open-kefa-profile]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.kefaProfileHandle = b.dataset.openKefaProfile;
      renderKefaApp(container, ctx);
    });
  });
}

function wireKefaPostEvents(container, ctx) {
  wireKefaProfileLinks(container, ctx);
  container.querySelectorAll('[data-kefa-like]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap(1.15);
      const id = b.dataset.kefaLike;
      if (ctx.state.kefaLikes.has(id)) ctx.state.kefaLikes.delete(id);
      else ctx.state.kefaLikes.add(id);
      renderKefaApp(container, ctx);
    });
  });
  container.querySelectorAll('[data-kefa-rk]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap(1.05);
      const id = b.dataset.kefaRk;
      if (ctx.state.kefaRekefs.has(id)) ctx.state.kefaRekefs.delete(id);
      else ctx.state.kefaRekefs.add(id);
      renderKefaApp(container, ctx);
    });
  });
}

/* ==================== AMAZOOF (Fake Amazon Marketplace + Orders matching Bank!) ==================== */
export function renderAmazoofApp(container, ctx) {
  const tab = ctx.state.azTab || 'orders';
  const cartCount = ctx.state.azCart.length;

  let bodyHtml = '';
  if (tab === 'orders') {
    bodyHtml = `
      <div style="padding:10px 14px 2px;font-size:17px;font-weight:800;">Mes commandes récentes</div>
      <div style="padding:0 14px 6px;font-size:12px;color:var(--ios-text-sec);">Compte : ${escSC(OWNER_PROFILE.firstName)} ${escSC(OWNER_PROFILE.lastName)} • Carte NéoBanque •••• 4912</div>
      ${AMAZOOF_ORDERS.map((ord) => {
        if (ord.clueId) ctx.discoverClue(ord.clueId);
        return `
          <div class="az-card">
            <div style="display:flex;justify-content:space-between;font-size:11.5px;color:#94a3b8;border-bottom:0.5px solid var(--ios-sep-dark);padding-bottom:6px;margin-bottom:8px;">
              <span>CMD #${escSC(ord.id)} • ${escSC(ord.date)}</span>
              <strong style="color:#fbbf24;">${ord.total.toFixed(2).replace('.', ',')} €</strong>
            </div>
            <div style="font-size:12px;color:#34d399;font-weight:700;margin-bottom:8px;">✓ ${escSC(ord.status)}</div>
            ${ord.items
              .map(
                (it) => `
              <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;">
                <div style="width:42px;height:42px;border-radius:10px;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">${it.emoji}</div>
                <div style="flex:1;min-width:0;">
                  <div style="font-size:13px;font-weight:600;line-height:1.3;">${escSC(it.name)}</div>
                  <div style="font-size:11.5px;color:#94a3b8;margin-top:2px;">${escSC(it.note)} • ${it.price.toFixed(2).replace('.', ',')} €</div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        `;
      }).join('')}
    `;
  } else if (tab === 'shop') {
    bodyHtml = `
      <div style="padding:10px 14px 2px;font-size:17px;font-weight:800;">Recommandé pour Lucas</div>
      ${AMAZOOF_CATALOG.map(
        (prod) => `
        <div class="az-card">
          <div style="display:flex;gap:12px;align-items:center;">
            <div style="width:54px;height:54px;border-radius:14px;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0;">${prod.emoji}</div>
            <div style="flex:1;">
              <div style="font-size:14px;font-weight:700;line-height:1.3;">${escSC(prod.name)}</div>
              <div style="font-size:12px;color:#fbbf24;margin-top:2px;">★★★★★ <span style="color:#94a3b8;">${prod.rating} (${prod.reviews})</span></div>
              <div style="display:flex;align-items:center;gap:8px;margin-top:4px;">
                <strong style="font-size:16px;">${prod.price.toFixed(2).replace('.', ',')} €</strong>
                <span class="az-prime">✓ Zoof Prime</span>
              </div>
            </div>
          </div>
          <p style="font-size:12px;color:#cbd5e1;margin:8px 0 2px;line-height:1.4;">${escSC(prod.desc)}</p>
          <button class="az-buy-btn" data-az-add="${prod.id}">Ajouter au panier</button>
        </div>
      `
      ).join('')}
    `;
  } else {
    const total = ctx.state.azCart.reduce((acc, item) => acc + item.price, 0);
    bodyHtml = `
      <div style="padding:10px 14px 4px;font-size:17px;font-weight:800;">Votre panier (${cartCount})</div>
      ${
        cartCount === 0
          ? `<div style="padding:40px 20px;text-align:center;color:var(--ios-text-sec);font-size:13.5px;">Votre panier Amazoof est vide.</div>`
          : `
            ${ctx.state.azCart
              .map(
                (it, idx) => `
              <div class="az-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                <div>
                  <div style="font-size:13.5px;font-weight:600;">${it.emoji} ${escSC(it.name)}</div>
                  <div style="font-size:12.5px;color:#fbbf24;">${it.price.toFixed(2).replace('.', ',')} €</div>
                </div>
                <button class="ios-back-btn" data-az-rem="${idx}" style="color:#f87171;font-size:12.5px;">Retirer</button>
              </div>
            `
              )
              .join('')}
            <div style="padding:12px 14px;">
              <div style="font-size:15px;font-weight:700;margin-bottom:8px;">Sous-total : ${total.toFixed(2).replace('.', ',')} €</div>
              <button class="az-buy-btn" id="az-checkout-btn">Passer la commande (démo)</button>
            </div>
          `
      }
    `;
  }

  container.innerHTML = `
    <div class="az-header">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div class="az-brand">amazoof<span>.fr</span></div>
        <span style="font-size:11.5px;color:#cbd5e1;">Livrer à Lucas • 14 Rue des Tilleuls</span>
      </div>
      <div class="az-search"><span>🔍 Rechercher sur Amazoof…</span><span>📷</span></div>
    </div>
    <div class="app-scroll">${bodyHtml}</div>
    <nav class="ios-tabbar">
      <button class="ios-tab ${tab === 'orders' ? 'active' : ''}" data-aztab="orders"><span class="tab-ico">📦</span>Commandes</button>
      <button class="ios-tab ${tab === 'shop' ? 'active' : ''}" data-aztab="shop"><span class="tab-ico">🛍️</span>Boutique</button>
      <button class="ios-tab ${tab === 'cart' ? 'active' : ''}" data-aztab="cart"><span class="tab-ico">🛒</span>Panier (${cartCount})</button>
    </nav>
  `;

  container.querySelectorAll('[data-aztab]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.azTab = b.dataset.aztab;
      renderAmazoofApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-az-add]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playScore();
      const prod = AMAZOOF_CATALOG.find((p) => p.id === b.dataset.azAdd);
      if (prod) ctx.state.azCart.push(prod);
      renderAmazoofApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-az-rem]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.azCart.splice(parseInt(b.dataset.azRem, 10), 1);
      renderAmazoofApp(container, ctx);
    });
  });

  container.querySelector('#az-checkout-btn')?.addEventListener('click', () => {
    sound.playError();
    ctx.showToast('💳 Carte requiert validation NéoBanque', true);
  });
}
