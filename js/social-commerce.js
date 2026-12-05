// NéoBanque, Kefa (with clickable Tweet details + Comments + Branching Comment Choices!), Amazoof & PoireStore
// 100% SVG icons — ZERO emojis on UI buttons or symbols!
import {
  BANK_CREDENTIALS,
  BANK_INFO,
  BANK_TRANSACTIONS,
  AMAZOOF_ORDERS,
  AMAZOOF_CATALOG,
  KEFA_PROFILES,
  KEFA_POSTS,
  KEFA_DMS,
  KEFA_COMMENTS,
  KEFA_COMMENT_CHOICES,
  KEFA_PLAYER_POST_CHOICES,
  POIRESTORE_APPS,
  OWNER_PROFILE,
  ensureKefaProfile,
} from './story.js';
import { sound } from './sound.js';
import { svgIcon } from './svg.js';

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
          <div style="width:58px;height:58px;border-radius:18px;background:linear-gradient(135deg,#059669,#10b981);display:inline-flex;align-items:center;justify-content:center;color:#fff;margin-bottom:10px;box-shadow:0 8px 22px rgba(16,185,129,0.35);">
            ${svgIcon('bank', 28)}
          </div>
          <h2 style="margin:0;font-size:24px;color:#fff;">NéoBanque</h2>
          <p style="margin:5px 0 0;font-size:13px;color:rgba(255,255,255,0.65);">Espace client sécurisé</p>
        </div>

        <label style="font-size:12px;color:#94a3b8;margin-bottom:4px;display:block;">Numéro d’identifiant</label>
        <input class="bank-input" id="bank-id-input" type="text" readonly inputmode="none" data-vkb="numeric" placeholder="Ex : 48291037" value="${escSC(ctx.state.bankDraftId || '')}" />

        <label style="font-size:12px;color:#94a3b8;margin-bottom:4px;display:block;">Mot de passe / Code secret</label>
        <input class="bank-input" id="bank-pw-input" type="password" readonly inputmode="none" data-vkb="numeric" placeholder="••••••••" />

        <div id="bank-err" style="color:#f87171;font-size:12.5px;min-height:18px;margin-bottom:8px;"></div>
        <button type="button" class="bank-btn" id="bank-login-btn">Se connecter</button>
        <p style="text-align:center;font-size:11.5px;color:rgba(255,255,255,0.58);margin-top:14px;">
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
    idInput?.addEventListener('click', () => ctx.openVirtualKeyboard(idInput, 'numeric', () => ctx.openVirtualKeyboard(pwInput, 'numeric', tryLogin)));
    pwInput?.addEventListener('click', () => ctx.openVirtualKeyboard(pwInput, 'numeric', tryLogin));
    pwInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') tryLogin();
    });
    return;
  }

  const selectedTx = ctx.state.bankSelectedTx
    ? BANK_TRANSACTIONS.find((t) => t.id === ctx.state.bankSelectedTx)
    : null;

  if (selectedTx) {
    if (selectedTx.clueId) ctx.discoverClue(selectedTx.clueId);
    if (selectedTx.consequences && selectedTx.consequences.length && ctx.triggerActionConsequences) {
      ctx.triggerActionConsequences(`bank_tx_${selectedTx.id}`, selectedTx.consequences);
    }
    container.innerHTML = `
      <div class="ios-nav">
        <button type="button" class="ios-back-btn" id="bank-tx-back" style="color:#10b981;">${svgIcon('chevronLeft', 18)} Compte</button>
        <span class="ios-nav-title">Détail paiement</span>
        <span style="width:48px"></span>
      </div>
      <div class="app-scroll" style="padding:18px 16px;">
        <div style="text-align:center;padding:18px 0 22px;border-bottom:0.5px solid var(--ios-sep-dark);">
          <div style="font-size:14px;opacity:0.7;">${escSC(selectedTx.merchant)}</div>
          <div style="font-size:38px;font-weight:800;margin-top:4px;color:${selectedTx.amount > 0 ? '#10b981' : 'inherit'};">
            ${selectedTx.amount > 0 ? '+' : ''}${selectedTx.amount.toFixed(2).replace('.', ',')} €
          </div>
          <div style="font-size:12.5px;opacity:0.65;margin-top:4px;">${escSC(selectedTx.date)}</div>
        </div>
        <div class="settings-group" style="margin:16px 0;">
          <div class="settings-row"><span>Catégorie</span><span class="settings-val">${escSC(selectedTx.category)}</span></div>
          <div class="settings-row"><span>Statut</span><span class="settings-val" style="color:#10b981;">Confirmé</span></div>
          <div class="settings-row"><span>Carte</span><span class="settings-val">NéoCard •••• 4912</span></div>
          <div class="settings-row" style="flex-direction:column;align-items:flex-start;gap:4px;">
            <span style="font-size:12px;opacity:0.65;">Libellé complet</span>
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
      <span class="ios-nav-title" style="color:#10b981;display:inline-flex;align-items:center;gap:6px;">${svgIcon('bank', 17)} NéoBanque</span>
      <button type="button" class="ios-back-btn" id="bank-logout" style="font-size:12.5px;color:#f87171;">Déconnexion</button>
    </div>
    <div class="app-scroll">
      <div class="bank-card-hero" style="color:#fff;">
        <div style="display:flex;justify-content:space-between;font-size:11.5px;opacity:0.85;">
          <span>COMPTE COURANT</span>
          <span>NÉOCARD •••• ${escSC(BANK_INFO.cardLast4 || '4912')}</span>
        </div>
        <div style="font-size:34px;font-weight:800;margin:10px 0 4px;">${escSC(BANK_INFO.balance || '0,00 €')}</div>
        <div style="font-size:12.5px;opacity:0.85;">${escSC(OWNER_PROFILE.firstName)} ${escSC(OWNER_PROFILE.lastName)} • IBAN ${escSC(BANK_INFO.iban || 'FR76 •••• 9042')}</div>
      </div>

      <div style="padding:8px 16px 4px;font-size:12px;font-weight:700;opacity:0.65;letter-spacing:0.5px;">
        DERNIERS PAIEMENTS
      </div>

      ${
        BANK_TRANSACTIONS.length
          ? BANK_TRANSACTIONS.map(
              (tx) => `
              <button type="button" class="bank-tx-row" data-tx="${tx.id}">
                <div>
                  <div style="font-size:14.5px;font-weight:600;">${escSC(tx.merchant)}</div>
                  <div style="font-size:12px;opacity:0.65;margin-top:2px;">${escSC(tx.date)} • ${escSC(tx.category)}</div>
                </div>
                <div style="font-size:15px;font-weight:700;color:${tx.amount > 0 ? '#10b981' : 'inherit'};">
                  ${tx.amount > 0 ? '+' : ''}${tx.amount.toFixed(2).replace('.', ',')} €
                </div>
              </button>
            `
            ).join('')
          : `<div style="padding:32px 20px;text-align:center;opacity:0.6;font-size:13.5px;">Aucune opération enregistrée.</div>`
      }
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

/* ==================== KEFA (Social Feed — 100% Author-Driven) ==================== */
function getOwnerKefaHandle() {
  const keys = Object.keys(KEFA_PROFILES);
  return keys[0] || 'rose_m';
}

function getAllKefaPosts(ctx) {
  const dyn = Array.isArray(ctx.state.dynamicKefaPosts) ? ctx.state.dynamicKefaPosts : [];
  return [...dyn, ...KEFA_POSTS];
}

function getAvailablePlayerPostChoices(ctx) {
  const flags = ctx.state.storyFlags || new Set();
  const done = ctx.state.publishedKefaChoiceIds || new Set();
  return KEFA_PLAYER_POST_CHOICES.filter((cp) => {
    if (!cp.text || done.has(cp.id)) return false;
    if (cp.requiresFlag && !flags.has(cp.requiresFlag)) return false;
    return true;
  });
}

export function renderKefaApp(container, ctx) {
  const ownerHandle = getOwnerKefaHandle();
  const ownerProf = ensureKefaProfile(ownerHandle, `${OWNER_PROFILE.firstName} ${OWNER_PROFILE.lastName}`.trim());
  const tab = ctx.state.kefaTab || 'feed';
  const profileHandle = ctx.state.kefaProfileHandle;
  const activeDmId = ctx.state.kefaDmId;
  const openPostId = ctx.state.kefaOpenPostId;
  const allPosts = getAllKefaPosts(ctx);
  const availPlayerPosts = getAvailablePlayerPostChoices(ctx);

  // 1) Profile View (clickable from ANY post, comment, or DM!)
  if (profileHandle) {
    const p = ensureKefaProfile(profileHandle);
    const posts = allPosts.filter((post) => post.author === profileHandle);
    container.innerHTML = `
      <div class="ios-nav">
        <button type="button" class="ios-back-btn" id="kefa-prof-back" style="color:#38bdf8;">${svgIcon('chevronLeft', 18)} Retour</button>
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
          <div style="font-size:13px;opacity:0.65;">@${escSC(p.handle)}</div>
          <p style="font-size:13.5px;line-height:1.4;margin:8px 0;">${escSC(p.bio || 'Aucune bio renseignée.')}</p>
          <div style="font-size:12px;opacity:0.65;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span style="display:inline-flex;align-items:center;gap:4px;">${svgIcon('pin', 13)} ${escSC(p.location)}</span>
            <span style="display:inline-flex;align-items:center;gap:4px;">${svgIcon('calendar', 13)} ${escSC(p.joined)}</span>
          </div>
          <div style="display:flex;gap:14px;margin-top:8px;font-size:13px;">
            <span><strong>${p.following}</strong> <span style="opacity:0.65;">abonnements</span></span>
            <span><strong>${p.followers}</strong> <span style="opacity:0.65;">abonnés</span></span>
          </div>
        </div>
        ${
          posts.length
            ? posts.map((post) => renderKefaPostHtml(post, ctx)).join('')
            : `<div style="padding:26px;text-align:center;opacity:0.65;font-size:13.5px;">@${escSC(p.handle)} n’a publié aucun kef.</div>`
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

  // 2) Post Detail View
  if (openPostId) {
    const post = allPosts.find((p) => p.id === openPostId);
    if (post) {
      const prof = ensureKefaProfile(post.author);
      const baseComments = KEFA_COMMENTS[post.id] || [];
      const userComments = ctx.state.kefaUserComments[post.id] || [];
      const allComments = [...baseComments, ...userComments];
      const choices = KEFA_COMMENT_CHOICES[post.id];
      const alreadyCommented = ctx.state.kefaCommentedPosts.has(post.id);
      const liked = ctx.state.kefaLikes.has(post.id);
      const rekefed = ctx.state.kefaRekefs.has(post.id);

      container.innerHTML = `
        <div class="ios-nav">
          <button type="button" class="ios-back-btn" id="kefa-post-back" style="color:#38bdf8;">${svgIcon('chevronLeft', 18)} Kef</button>
          <span class="ios-nav-title">Discussion</span>
          <span style="width:48px"></span>
        </div>
        <div class="app-scroll">
          <div style="padding:14px 16px;border-bottom:0.5px solid var(--ios-sep-dark);">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              <button type="button" class="kefa-avatar" data-open-kefa-profile="${prof.handle}" style="background:${prof.avatarColor};">
                ${escSC(prof.avatarText)}
              </button>
              <button type="button" class="kefa-author-btn" data-open-kefa-profile="${prof.handle}">
                <div style="font-weight:700;font-size:15px;">${escSC(prof.name)}</div>
                <div class="kefa-handle">@${escSC(prof.handle)}</div>
              </button>
            </div>
            <div style="font-size:15.5px;line-height:1.45;margin-bottom:10px;">${escSC(post.text)}</div>
            <div style="font-size:12px;opacity:0.6;padding-bottom:10px;border-bottom:0.5px solid var(--ios-sep-dark);">${escSC(post.time)} · Kefa pour pPhone</div>
            <div class="kefa-actions" style="padding-top:10px;justify-content:space-around;">
              <span style="display:inline-flex;align-items:center;gap:5px;">${svgIcon('comment', 16)} ${allComments.length}</span>
              <button type="button" class="kefa-act-btn ${rekefed ? 'rekefed' : ''}" data-kefa-rk="${post.id}" style="display:inline-flex;align-items:center;gap:5px;">
                ${svgIcon('repeat', 16)} ${post.rekefs + (rekefed ? 1 : 0)}
              </button>
              <button type="button" class="kefa-act-btn ${liked ? 'liked' : ''}" data-kefa-like="${post.id}" style="display:inline-flex;align-items:center;gap:5px;">
                ${svgIcon(liked ? 'heartFill' : 'heart', 16)} ${post.likes + (liked ? 1 : 0)}
              </button>
            </div>
          </div>

          <div style="padding:10px 16px 4px;font-size:11.5px;font-weight:700;opacity:0.6;letter-spacing:0.6px;">
            COMMENTAIRES (${allComments.length})
          </div>

          ${
            allComments.length
              ? allComments
                  .map((cm) => {
                    const cp = ensureKefaProfile(cm.author);
                    return `
                      <div class="kefa-post">
                        <button type="button" class="kefa-avatar" data-open-kefa-profile="${cp.handle}" style="width:34px;height:34px;font-size:14px;background:${cp.avatarColor};">
                          ${escSC(cp.avatarText)}
                        </button>
                        <div class="kefa-body">
                          <button type="button" class="kefa-author-btn" data-open-kefa-profile="${cp.handle}">
                            <strong>${escSC(cp.name)}</strong> <span class="kefa-handle">@${escSC(cp.handle)}${cm.time ? ` · ${escSC(cm.time)}` : ''}</span>
                          </button>
                          <div class="kefa-text">${escSC(cm.text)}</div>
                        </div>
                      </div>
                    `;
                  })
                  .join('')
              : `<div style="padding:20px;text-align:center;opacity:0.6;font-size:13px;">Aucun commentaire sur ce kef.</div>`
          }
        </div>
        ${
          choices && choices.length && !alreadyCommented
            ? `
              <div class="choices-dock">
                <div class="choices-label">Commenter en tant que @${escSC(ownerHandle)}</div>
                ${choices
                  .map(
                    (ch) => `<button type="button" class="choice-btn" data-kefa-comment-choice="${ch.id}">${escSC(ch.text)}</button>`
                  )
                  .join('')}
              </div>
            `
            : `<div class="chat-readonly-bar">${alreadyCommented ? 'Votre commentaire a été publié.' : 'Les commentaires sont fermés sur ce kef.'}</div>`
        }
      `;

      container.querySelector('#kefa-post-back')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.kefaOpenPostId = null;
        renderKefaApp(container, ctx);
      });

      container.querySelectorAll('[data-kefa-comment-choice]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ch = choices.find((c) => c.id === btn.dataset.kefaCommentChoice);
          if (!ch) return;
          sound.playSend();
          ctx.state.kefaCommentedPosts.add(post.id);
          if (!ctx.state.kefaUserComments[post.id]) ctx.state.kefaUserComments[post.id] = [];
          ctx.state.kefaUserComments[post.id].push({
            author: ownerHandle,
            time: 'à l’instant',
            text: ch.text,
          });
          if (ch.choiceTag) ctx.state.choicesMade.push(ch.choiceTag);
          if (ch.clueId) ctx.discoverClue(ch.clueId);
          if (ch.consequences && ch.consequences.length && ctx.triggerActionConsequences) {
            ctx.triggerActionConsequences(`kefa_comment_${post.id}_${ch.id}`, ch.consequences);
          }
          renderKefaApp(container, ctx);

          if (ch.replyText && ch.replyAuthor) {
            setTimeout(() => {
              ctx.state.kefaUserComments[post.id].push({
                author: ch.replyAuthor,
                time: 'maint.',
                text: ch.replyText,
              });
              sound.playNotification();
              if (ctx.state.activeApp === 'kefa' && ctx.state.kefaOpenPostId === post.id) {
                renderKefaApp(container, ctx);
              }
            }, 2200);
          }
        });
      });

      wireKefaPostEvents(container, ctx);
      return;
    }
  }

  // 3) DM Thread View
  if (tab === 'dms' && activeDmId) {
    const dm = KEFA_DMS.find((d) => d.id === activeDmId);
    if (dm) {
      if (dm.clueId) ctx.discoverClue(dm.clueId);
      const prof = ensureKefaProfile(dm.withHandle);
      container.innerHTML = `
        <div class="ios-nav">
          <button type="button" class="ios-back-btn" id="kefa-dm-back" style="color:#38bdf8;">${svgIcon('chevronLeft', 18)} Messages</button>
          <button type="button" class="kefa-author-btn" data-open-kefa-profile="${prof.handle}" style="text-align:center;">
            <div style="font-size:14px;font-weight:700;">${escSC(prof.name)}</div>
            <div style="font-size:11px;color:#38bdf8;">@${escSC(prof.handle)} • Voir profil</div>
          </button>
          <span style="width:48px"></span>
        </div>
        <div class="chat-messages">
          ${dm.messages
            .map(
              (m, i) => `
            ${i === 0 && m.time ? `<div class="chat-timestamp">${escSC(m.time)}</div>` : ''}
            <div class="bubble ${m.from}">${escSC(m.text)}</div>
          `
            )
            .join('')}
        </div>
        <div class="chat-readonly-bar">Connecté en tant que @${escSC(ownerHandle)}</div>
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
        <button type="button" class="kefa-avatar" data-open-kefa-profile="${ownerHandle}" style="width:30px;height:30px;font-size:13px;background:${ownerProf.avatarColor};">${escSC(ownerProf.avatarText)}</button>
        <span class="ios-nav-title" style="color:#38bdf8;font-weight:900;font-size:18px;">Kefa</span>
        ${
          availPlayerPosts.length
            ? `<button type="button" id="kefa-compose-btn" style="border:none;background:#0ea5e9;color:#fff;font-size:11.5px;font-weight:800;padding:5px 11px;border-radius:99px;cursor:pointer;">+ Keffer</button>`
            : `<span style="font-size:11px;opacity:0.65;">@${escSC(ownerHandle)}</span>`
        }
      </div>
      ${
        ctx.state.kefaComposeOpen && availPlayerPosts.length
          ? `
            <div style="padding:12px 14px;background:rgba(14,165,233,0.12);border-bottom:1px solid rgba(56,189,248,0.28);display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:11.5px;font-weight:800;color:#7dd3fc;">PUBLIER EN TANT QUE @${escSC(ownerHandle)}</span>
                <button type="button" id="kefa-compose-close" style="border:none;background:none;color:rgba(255,255,255,0.65);font-size:12px;cursor:pointer;">Fermer</button>
              </div>
              ${availPlayerPosts
                .map(
                  (cp) => `<button type="button" class="choice-btn" data-kefa-pub-choice="${cp.id}">${escSC(cp.text)}</button>`
                )
                .join('')}
            </div>
          `
          : ''
      }
      <div class="app-scroll">
        ${
          allPosts.length
            ? allPosts.map((post) => renderKefaPostHtml(post, ctx)).join('')
            : `<div style="padding:46px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucune publication pour le moment.</div>`
        }
      </div>
    `;
  } else if (tab === 'dms') {
    bodyHtml = `
      <div class="ios-nav">
        <span class="ios-nav-title">Messages privés</span>
        <span style="font-size:11.5px;color:#38bdf8;">@${escSC(ownerHandle)}</span>
      </div>
      <div class="app-scroll">
        ${
          KEFA_DMS.length
            ? KEFA_DMS.map((dm) => {
                const prof = ensureKefaProfile(dm.withHandle);
                const last = dm.messages[dm.messages.length - 1];
                return `
                  <button type="button" class="msg-list-item" data-kefa-dm="${dm.id}">
                    <span class="msg-unread-dot ${dm.unread && !ctx.state.readKefaDms.has(dm.id) ? '' : 'read'}"></span>
                    <div class="msg-avatar" style="background:${prof.avatarColor}">${escSC(prof.avatarText)}</div>
                    <div class="msg-meta">
                      <div class="msg-row-top">
                        <span class="msg-name">${escSC(prof.name)} <span class="kefa-handle">@${escSC(prof.handle)}</span></span>
                        <span class="msg-time">${escSC(dm.time)}</span>
                      </div>
                      <div class="msg-snip">${escSC(last ? last.text : '')}</div>
                    </div>
                  </button>
                `;
              }).join('')
            : `<div style="padding:46px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucun message privé.</div>`
        }
      </div>
    `;
  }

  container.innerHTML = `
    ${bodyHtml}
    <nav class="ios-tabbar">
      <button type="button" class="ios-tab ${tab === 'feed' ? 'active' : ''}" data-ktab="feed"><span class="tab-ico">${svgIcon('home', 19)}</span>Fil</button>
      <button type="button" class="ios-tab ${tab === 'dms' ? 'active' : ''}" data-ktab="dms"><span class="tab-ico">${svgIcon('mail', 19)}</span>Messages</button>
      <button type="button" class="ios-tab" data-open-kefa-profile="${ownerHandle}"><span class="tab-ico">${svgIcon('user', 19)}</span>Profil</button>
    </nav>
  `;

  container.querySelectorAll('[data-ktab]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.kefaTab = b.dataset.ktab;
      ctx.state.kefaDmId = null;
      ctx.state.kefaProfileHandle = null;
      ctx.state.kefaOpenPostId = null;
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

  container.querySelector('#kefa-compose-btn')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.kefaComposeOpen = !ctx.state.kefaComposeOpen;
    renderKefaApp(container, ctx);
  });
  container.querySelector('#kefa-compose-close')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.kefaComposeOpen = false;
    renderKefaApp(container, ctx);
  });
  container.querySelectorAll('[data-kefa-pub-choice]').forEach((b) => {
    b.addEventListener('click', () => {
      const cp = availPlayerPosts.find((c) => c.id === b.dataset.kefaPubChoice);
      if (!cp) return;
      sound.playSend();
      if (!ctx.state.publishedKefaChoiceIds) ctx.state.publishedKefaChoiceIds = new Set();
      ctx.state.publishedKefaChoiceIds.add(cp.id);
      ctx.state.kefaComposeOpen = false;
      if (!Array.isArray(ctx.state.dynamicKefaPosts)) ctx.state.dynamicKefaPosts = [];
      ctx.state.dynamicKefaPosts.unshift({
        id: `kuser_${Date.now()}`,
        author: ownerHandle,
        time: 'à l’instant',
        text: cp.text,
        likes: 0,
        rekefs: 0,
        replies: 0,
        clueId: null,
        consequencesLike: [],
        consequencesRekef: [],
      });
      if (cp.memoryFlag) ctx.state.storyFlags.add(cp.memoryFlag);
      if (cp.choiceTag) ctx.state.choicesMade.push(cp.choiceTag);
      if (cp.consequences && cp.consequences.length && ctx.triggerActionConsequences) {
        ctx.triggerActionConsequences(`kefa_post_${cp.id}`, cp.consequences);
      }
      if (ctx.triggerAutoSave) ctx.triggerAutoSave(true);
      renderKefaApp(container, ctx);
    });
  });

  wireKefaPostEvents(container, ctx);
}

function renderKefaPostHtml(post, ctx) {
  const prof = ensureKefaProfile(post.author);
  const liked = ctx.state.kefaLikes.has(post.id);
  const rekefed = ctx.state.kefaRekefs.has(post.id);
  const userReplies = (ctx.state.kefaUserComments[post.id] || []).length;
  const baseReplies = (KEFA_COMMENTS[post.id] || []).length;
  const canComment = !!KEFA_COMMENT_CHOICES[post.id] && !ctx.state.kefaCommentedPosts.has(post.id);
  if (post.clueId) ctx.discoverClue(post.clueId);

  return `
    <article class="kefa-post kefa-post-clickable" data-open-kefa-post="${post.id}">
      <button type="button" class="kefa-avatar" data-open-kefa-profile="${prof.handle}" style="background:${prof.avatarColor};">
        ${escSC(prof.avatarText)}
      </button>
      <div class="kefa-body">
        <button type="button" class="kefa-author-btn" data-open-kefa-profile="${prof.handle}">
          <strong>${escSC(prof.name)}</strong> <span class="kefa-handle">@${escSC(prof.handle)} · ${escSC(post.time)}</span>
        </button>
        <div class="kefa-text">${escSC(post.text)}</div>
        <div class="kefa-actions">
          <span style="display:inline-flex;align-items:center;gap:4px;">${svgIcon('comment', 15)} ${baseReplies + userReplies}</span>
          <button type="button" class="kefa-act-btn ${rekefed ? 'rekefed' : ''}" data-kefa-rk="${post.id}" style="display:inline-flex;align-items:center;gap:4px;">
            ${svgIcon('repeat', 15)} ${post.rekefs + (rekefed ? 1 : 0)}
          </button>
          <button type="button" class="kefa-act-btn ${liked ? 'liked' : ''}" data-kefa-like="${post.id}" style="display:inline-flex;align-items:center;gap:4px;">
            ${svgIcon(liked ? 'heartFill' : 'heart', 15)} ${post.likes + (liked ? 1 : 0)}
          </button>
        </div>
        ${canComment ? `<div class="kefa-comment-badge">${svgIcon('comment', 11)} Réponse possible</div>` : ''}
      </div>
    </article>
  `;
}

function wireKefaProfileLinks(container, ctx) {
  container.querySelectorAll('[data-open-kefa-profile]').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      sound.playTap();
      ctx.state.kefaProfileHandle = b.dataset.openKefaProfile;
      renderKefaApp(container, ctx);
    });
  });
}

function wireKefaPostEvents(container, ctx) {
  wireKefaProfileLinks(container, ctx);
  container.querySelectorAll('[data-open-kefa-post]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      sound.playTap();
      ctx.state.kefaOpenPostId = card.dataset.openKefaPost;
      renderKefaApp(container, ctx);
    });
  });
  container.querySelectorAll('[data-kefa-like]').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      sound.playTap(1.15);
      const id = b.dataset.kefaLike;
      if (ctx.state.kefaLikes.has(id)) {
        ctx.state.kefaLikes.delete(id);
      } else {
        ctx.state.kefaLikes.add(id);
        const post = getAllKefaPosts(ctx).find((p) => p.id === id);
        if (post && post.consequencesLike && post.consequencesLike.length && ctx.triggerActionConsequences) {
          ctx.triggerActionConsequences(`kefa_like_${id}`, post.consequencesLike);
        }
      }
      renderKefaApp(container, ctx);
    });
  });
  container.querySelectorAll('[data-kefa-rk]').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      sound.playTap(1.05);
      const id = b.dataset.kefaRk;
      if (ctx.state.kefaRekefs.has(id)) {
        ctx.state.kefaRekefs.delete(id);
      } else {
        ctx.state.kefaRekefs.add(id);
        const post = getAllKefaPosts(ctx).find((p) => p.id === id);
        if (post && post.consequencesRekef && post.consequencesRekef.length && ctx.triggerActionConsequences) {
          ctx.triggerActionConsequences(`kefa_rekef_${id}`, post.consequencesRekef);
        }
      }
      renderKefaApp(container, ctx);
    });
  });
}

/* ==================== AMAZOOF (Fake Amazon — 100% SVG!) ==================== */
export function renderAmazoofApp(container, ctx) {
  const tab = ctx.state.azTab || 'orders';
  const cartCount = ctx.state.azCart.length;

  const itemIconFor = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes('gps') || lower.includes('balise')) return svgIcon('pin', 20);
    if (lower.includes('carte sd')) return svgIcon('sdCard', 20);
    if (lower.includes('lampe')) return svgIcon('torch', 20);
    if (lower.includes('batterie')) return svgIcon('battery', 20);
    if (lower.includes('trépied') || lower.includes('photo')) return svgIcon('camera', 20);
    if (lower.includes('bouchons')) return svgIcon('speaker', 20);
    return svgIcon('box', 20);
  };

  let bodyHtml = '';
  if (tab === 'orders') {
    bodyHtml = `
      <div style="padding:10px 14px 2px;font-size:17px;font-weight:800;">Mes commandes récentes</div>
      <div style="padding:0 14px 6px;font-size:12px;opacity:0.68;">Compte : ${escSC(OWNER_PROFILE.firstName)} ${escSC(OWNER_PROFILE.lastName)}</div>
      ${
        AMAZOOF_ORDERS.length
          ? AMAZOOF_ORDERS.map((ord) => {
              if (ord.clueId) ctx.discoverClue(ord.clueId);
              if (ord.consequences && ord.consequences.length && ctx.triggerActionConsequences) {
                ctx.triggerActionConsequences(`amazoof_ord_${ord.id}`, ord.consequences);
              }
              return `
                <div class="az-card">
                  <div style="display:flex;justify-content:space-between;font-size:11.5px;opacity:0.7;border-bottom:0.5px solid var(--ios-sep-dark);padding-bottom:6px;margin-bottom:8px;">
                    <span>CMD #${escSC(ord.id)} • ${escSC(ord.date)}</span>
                    <strong style="color:#f59e0b;">${ord.total.toFixed(2).replace('.', ',')} €</strong>
                  </div>
                  <div style="font-size:12px;color:#10b981;font-weight:700;margin-bottom:8px;display:inline-flex;align-items:center;gap:4px;">
                    ${svgIcon('check', 14)} ${escSC(ord.status)}
                  </div>
                  ${ord.items
                    .map(
                      (it) => `
                    <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;">
                      <div style="width:42px;height:42px;border-radius:10px;background:rgba(56,189,248,0.14);color:#38bdf8;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                        ${itemIconFor(it.name)}
                      </div>
                      <div style="flex:1;min-width:0;">
                        <div style="font-size:13px;font-weight:600;line-height:1.3;">${escSC(it.name)}</div>
                        <div style="font-size:11.5px;opacity:0.7;margin-top:2px;">${escSC(it.note)} • ${it.price.toFixed(2).replace('.', ',')} €</div>
                      </div>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              `;
            }).join('')
          : `<div style="padding:40px 20px;text-align:center;opacity:0.6;font-size:13.5px;">Aucune commande récente.</div>`
      }
    `;
  } else if (tab === 'shop') {
    bodyHtml = `
      <div style="padding:10px 14px 2px;font-size:17px;font-weight:800;">Recommandé pour ${escSC(OWNER_PROFILE.firstName)}</div>
      ${
        AMAZOOF_CATALOG.length
          ? AMAZOOF_CATALOG.map(
              (prod) => `
              <div class="az-card">
                <div style="display:flex;gap:12px;align-items:center;">
                  <div style="width:52px;height:52px;border-radius:14px;background:rgba(245,158,11,0.15);color:#f59e0b;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                    ${itemIconFor(prod.name)}
                  </div>
                  <div style="flex:1;">
                    <div style="font-size:14px;font-weight:700;line-height:1.3;">${escSC(prod.name)}</div>
                    <div style="font-size:12px;color:#f59e0b;margin-top:2px;display:inline-flex;align-items:center;gap:4px;">
                      ${svgIcon('star', 13)} <strong>${prod.rating}</strong> <span style="opacity:0.65;">(${prod.reviews})</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;margin-top:4px;">
                      <strong style="font-size:16px;">${prod.price.toFixed(2).replace('.', ',')} €</strong>
                      <span class="az-prime">${svgIcon('check', 11)} Zoof Prime</span>
                    </div>
                  </div>
                </div>
                <p style="font-size:12px;opacity:0.78;margin:8px 0 2px;line-height:1.4;">${escSC(prod.desc)}</p>
                <button type="button" class="az-buy-btn" data-az-add="${prod.id}">Ajouter au panier</button>
              </div>
            `
            ).join('')
          : `<div style="padding:40px 20px;text-align:center;opacity:0.6;font-size:13.5px;">Catalogue vide.</div>`
      }
    `;
  } else {
    const total = ctx.state.azCart.reduce((acc, item) => acc + item.price, 0);
    bodyHtml = `
      <div style="padding:10px 14px 4px;font-size:17px;font-weight:800;">Votre panier (${cartCount})</div>
      ${
        cartCount === 0
          ? `<div style="padding:40px 20px;text-align:center;opacity:0.65;font-size:13.5px;">Votre panier Amazoof est vide.</div>`
          : `
            ${ctx.state.azCart
              .map(
                (it, idx) => `
              <div class="az-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                <div>
                  <div style="font-size:13.5px;font-weight:600;">${escSC(it.name)}</div>
                  <div style="font-size:12.5px;color:#f59e0b;">${it.price.toFixed(2).replace('.', ',')} €</div>
                </div>
                <button type="button" class="ios-back-btn" data-az-rem="${idx}" style="color:#f87171;font-size:12.5px;">Retirer</button>
              </div>
            `
              )
              .join('')}
            <div style="padding:12px 14px;">
              <div style="font-size:15px;font-weight:700;margin-bottom:8px;">Sous-total : ${total.toFixed(2).replace('.', ',')} €</div>
              <button type="button" class="az-buy-btn" id="az-checkout-btn">Passer la commande</button>
            </div>
          `
      }
    `;
  }

  container.innerHTML = `
    <div class="az-header">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div class="az-brand">amazoof<span>.fr</span></div>
        <span style="font-size:11.5px;color:#cbd5e1;">Livrer à ${escSC(OWNER_PROFILE.firstName)}</span>
      </div>
      <div class="az-search">
        <span style="display:inline-flex;align-items:center;gap:6px;">${svgIcon('search', 14)} Rechercher sur Amazoof…</span>
        <span>${svgIcon('camera', 15)}</span>
      </div>
    </div>
    <div class="app-scroll">${bodyHtml}</div>
    <nav class="ios-tabbar">
      <button type="button" class="ios-tab ${tab === 'orders' ? 'active' : ''}" data-aztab="orders"><span class="tab-ico">${svgIcon('box', 19)}</span>Commandes</button>
      <button type="button" class="ios-tab ${tab === 'shop' ? 'active' : ''}" data-aztab="shop"><span class="tab-ico">${svgIcon('bag', 19)}</span>Boutique</button>
      <button type="button" class="ios-tab ${tab === 'cart' ? 'active' : ''}" data-aztab="cart"><span class="tab-ico">${svgIcon('cart', 19)}</span>Panier (${cartCount})</button>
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
    ctx.showToast(`${svgIcon('bank', 15)} Validation NéoBanque requise`, true);
  });
}

/* ==================== POIRESTORE (Fake App Store — Uninstallable Mock Apps!) ==================== */
export function renderAppStoreApp(container, ctx) {
  const tab = ctx.state.storeTab || 'today';
  const filtered =
    tab === 'games'
      ? POIRESTORE_APPS.filter((a) => a.cat === 'Jeux')
      : tab === 'apps'
      ? POIRESTORE_APPS.filter((a) => a.cat !== 'Jeux')
      : POIRESTORE_APPS;

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="display:inline-flex;align-items:center;gap:6px;color:#38bdf8;">${svgIcon('store', 18)} PoireStore</span>
      <span style="font-size:11.5px;opacity:0.65;">${escSC(OWNER_PROFILE.email)}</span>
    </div>
    <div class="app-scroll">
      ${
        tab === 'today'
          ? `
            <div class="store-hero">
              <div style="font-size:10.5px;font-weight:800;letter-spacing:1px;opacity:0.8;">SÉLECTION DU JOUR</div>
              <h2 style="margin:6px 0 4px;font-size:22px;">Les apps indispensables</h2>
              <p style="margin:0;font-size:12.5px;opacity:0.86;">Découvrez les nouveautés du PoireStore pour votre pPhone.</p>
            </div>
          `
          : `<h1 class="ios-large-title">${tab === 'games' ? 'Jeux' : 'Applications'}</h1>`
      }

      ${filtered
        .map(
          (app) => `
        <div class="store-row">
          <div class="store-ico" style="background:${app.bg};">${svgIcon(app.icon, 24)}</div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:15px;font-weight:700;">${escSC(app.name)}</div>
            <div style="font-size:12px;opacity:0.65;">${escSC(app.sub)} · ${escSC(app.cat)}</div>
            <div style="font-size:11.5px;color:#f59e0b;margin-top:2px;display:inline-flex;align-items:center;gap:3px;">
              ${svgIcon('star', 12)} ${app.rating}
            </div>
          </div>
          <button type="button" class="store-get-btn" data-store-get="${app.id}">OBTENIR</button>
        </div>
      `
        )
        .join('')}
    </div>
    <nav class="ios-tabbar">
      <button type="button" class="ios-tab ${tab === 'today' ? 'active' : ''}" data-stab="today"><span class="tab-ico">${svgIcon('sparkle', 19)}</span>Aujourd’hui</button>
      <button type="button" class="ios-tab ${tab === 'games' ? 'active' : ''}" data-stab="games"><span class="tab-ico">${svgIcon('gamepad', 19)}</span>Jeux</button>
      <button type="button" class="ios-tab ${tab === 'apps' ? 'active' : ''}" data-stab="apps"><span class="tab-ico">${svgIcon('store', 19)}</span>Apps</button>
    </nav>
  `;

  container.querySelectorAll('[data-stab]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.storeTab = b.dataset.stab;
      renderAppStoreApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-store-get]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playError();
      btn.textContent = 'Indisponible';
      btn.classList.add('blocked');
      ctx.showToast(`${svgIcon('lock', 14)} Mot de passe pCloud requis pour installer`, true, 2400);
    });
  });
}
