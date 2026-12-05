// All deeply-crafted iPhone app views & interactions
import {
  CONTACTS,
  VOICEMAILS,
  DIALOGUE_CHOICES,
  PHOTOS_GALLERY,
  PASSCODE_PHOTOS,
  PASSCODE_NOTES,
  NOTES_DATA,
  FILES_DATA,
  VOICE_MEMOS,
  GOOGOL_TABS,
  MAP_PLACES,
  MUSIC_TRACKS,
  OWNER_PROFILE,
} from './story.js';
import { sound } from './sound.js';
import { batteryMonitor } from './battery.js';
import { svgIcon } from './svg.js';
import { USER_MEDIA } from './media-manifest.js';
import { renderBankApp, renderKefaApp, renderAmazoofApp, renderAppStoreApp } from './social-commerce.js';
import { renderStickGrappinApp, renderGroinSautApp } from './extra-games.js';

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderApp(appId, container, ctx) {
  sound.stopMemoAudio();
  if (appId !== 'messages' && ctx.setMajorChoiceFx) ctx.setMajorChoiceFx(false);
  switch (appId) {
    case 'messages':
      return renderMessagesApp(container, ctx);
    case 'phone':
      return renderPhoneApp(container, ctx);
    case 'photos':
      return renderPhotosApp(container, ctx);
    case 'notes':
      return renderNotesApp(container, ctx);
    case 'files':
      return renderFilesApp(container, ctx);
    case 'voicememos':
      return renderVoiceMemosApp(container, ctx);
    case 'safari':
      return renderSafariApp(container, ctx);
    case 'maps':
      return renderMapsApp(container, ctx);
    case 'calendar':
      return renderCalendarApp(container, ctx);
    case 'music':
      return renderMusicApp(container, ctx);
    case 'clock':
      return renderClockApp(container, ctx);
    case 'calculator':
      return renderCalculatorApp(container, ctx);
    case 'weather':
      return renderWeatherApp(container, ctx);
    case 'camera':
      return renderCameraApp(container, ctx);
    case 'flappypatate':
      return renderFlappyPatateApp(container, ctx);
    case 'patatebocal':
      return renderPatateBocalApp(container, ctx);
    case 'stickgrappin':
      return renderStickGrappinApp(container, ctx);
    case 'groinsaut':
      return renderGroinSautApp(container, ctx);
    case 'bank':
      return renderBankApp(container, ctx);
    case 'kefa':
      return renderKefaApp(container, ctx);
    case 'amazoof':
      return renderAmazoofApp(container, ctx);
    case 'appstore':
      return renderAppStoreApp(container, ctx);
    case 'settings':
      return renderSettingsApp(container, ctx);
    default:
      container.innerHTML = `<div class="ios-nav"><span class="ios-nav-title">Application</span></div>`;
  }
}

function parseTimeToMinutes(timeStr) {
  if (!timeStr) return null;
  const m = String(timeStr).match(/(\d{1,2})\s*[:hH]\s*(\d{2})/);
  if (!m) return null;
  const h = parseInt(m[1], 10);
  const min = parseInt(m[2], 10);
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
}

// Show a spaced timestamp header ONLY when >= 30 minutes have elapsed (or new day / first message after date)
function shouldShowTimestamp(prev, cur) {
  if (!cur || !cur.time) return false;
  if (!prev) return true;
  if (prev.from === 'date') return true;
  const prevHasDay = /hier|mer\.|lun\.|mar\.|jeu\.|ven\.|sam\.|dim\./i.test(prev.time || '');
  const curHasDay = /hier|mer\.|lun\.|mar\.|jeu\.|ven\.|sam\.|dim\./i.test(cur.time || '');
  if (prevHasDay !== curHasDay) return true;
  const pm = parseTimeToMinutes(prev.time);
  const cm = parseTimeToMinutes(cur.time);
  if (pm === null || cm === null) return false;
  let diff = cm - pm;
  if (diff < 0) diff += 24 * 60; // crossed midnight (e.g. 23:50 -> 03:46)
  return diff >= 30;
}

// Detect if a message consists of a SINGLE emoji (renders giant without bubble box!)
function isSingleEmoji(text) {
  const s = String(text || '').trim();
  if (!s || s.length > 14) return false;
  // Strip variation selectors & ZWJ to check single pictographic cluster
  try {
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
      const segs = Array.from(new Intl.Segmenter('fr', { granularity: 'grapheme' }).segment(s));
      if (segs.length !== 1) return false;
    }
    return /^\p{Extended_Pictographic}(?:\uFE0F|\uFE0E|\p{Emoji_Modifier}|\u200D\p{Extended_Pictographic})*$/u.test(s);
  } catch (_) {
    return false;
  }
}

/* ==================== 1. MESSAGES (Incremental Fluid Animations + Reactions + Relations) ==================== */
function getRelMoodForConv(ctx, convId) {
  const rel = (ctx.state.relationships && ctx.state.relationships[convId]) || { pos: 0, neg: 0, score: 0 };
  if (rel.score >= 1) return 'positif';
  if (rel.score <= -1) return 'negatif';
  return 'neutre';
}

function getAvailableChoices(conv, ctx) {
  if (!conv || !conv.choiceStage || conv.ended) return [];
  const rawChoices = DIALOGUE_CHOICES[conv.choiceStage];
  if (!Array.isArray(rawChoices)) return [];
  const flags = ctx.state.storyFlags || new Set();
  const mood = getRelMoodForConv(ctx, conv.id);
  return rawChoices.filter((ch) => {
    if (ch.requiresFlag && !flags.has(ch.requiresFlag)) return false;
    if (ch.forbidsFlag && flags.has(ch.forbidsFlag)) return false;
    if (ch.requiresRelation && ch.requiresRelation !== mood) return false;
    return true;
  });
}

function reactionEmojiHtml(reaction, anim = false) {
  if (!reaction) return '';
  const emoji = reaction === 'coeur' ? '❤️' : reaction === 'enerve' ? '😠' : '';
  if (!emoji) return '';
  return `<span class="bubble-reaction ${reaction} ${anim ? 'anim-pop' : ''}" title="${reaction === 'coeur' ? 'Réaction positive' : 'Réaction négative'}">${emoji}</span>`;
}

function renderMessageItemHtml(m, prev, next, isLast, conv, animClass = '') {
  if (m.from === 'date') {
    return `<div class="chat-date-divider ${animClass}">${esc(m.text)}</div>`;
  }
  if (m.from === 'missed_call') {
    const gapTime = shouldShowTimestamp(prev, m);
    return `
      ${gapTime && m.time ? `<div class="chat-timestamp chat-time-gap ${animClass}">${esc(m.time)}</div>` : ''}
      <div class="chat-missed-call ${animClass}">
        <span class="cmc-ico">${svgIcon('phone', 15)}</span>
        <span class="cmc-info">
          <span class="cmc-title">${esc(m.text || 'Appel vocal manqué')}</span>
          ${m.time ? `<span class="cmc-time">${esc(m.time)}</span>` : ''}
        </span>
      </div>
    `;
  }
  const showGapHeader = shouldShowTimestamp(prev, m);
  const sameNext = next && next.from === m.from && !shouldShowTimestamp(m, next);
  const singleEmoji = isSingleEmoji(m.text);
  const receiptHtml =
    isLast && m.from === 'me' && m.receipt
      ? `<div class="chat-receipt" data-chat-receipt="true">${esc(m.receipt)}</div>`
      : '';
  const reactHtml = m.reaction ? reactionEmojiHtml(m.reaction, false) : '';
  const inlineTimeHtml = m.time ? `<span class="bub-inline-time">${esc(m.time)}</span>` : '';
  return `
    ${showGapHeader && m.time ? `<div class="chat-timestamp chat-time-gap ${animClass}">${esc(m.time)}</div>` : ''}
    <div class="bubble ${m.from} ${conv.isSms ? 'sms' : ''} ${sameNext ? 'same-sender-next' : ''} ${m.reaction ? 'has-reaction' : ''} ${singleEmoji ? 'single-emoji' : ''} ${animClass}" data-msg-id="${esc(m.id || '')}"><span class="bub-txt">${esc(m.text)}</span>${inlineTimeHtml}${reactHtml}</div>
    ${receiptHtml}
  `;
}

export function attachReactionDom(container, msgId, reaction) {
  if (!msgId || !reaction) return false;
  const bubble = container.querySelector(`[data-msg-id="${msgId}"]`);
  if (!bubble) return false;
  bubble.querySelectorAll('.bubble-reaction').forEach((r) => r.remove());
  bubble.classList.add('has-reaction');
  const temp = document.createElement('div');
  temp.innerHTML = reactionEmojiHtml(reaction, true);
  if (temp.firstChild) bubble.appendChild(temp.firstChild);
  const scrollBox = container.querySelector('#chat-messages');
  if (scrollBox) scrollBox.scrollTo({ top: scrollBox.scrollHeight, behavior: 'smooth' });
  return true;
}

function buildInChatDraftChoicesHtml(conv, ctx, animIn = false) {
  const isTyping = ctx.state.typingConvId === conv.id;
  const isWaitingReply = ctx.state.waitingConvId === conv.id;
  if (isTyping || isWaitingReply) return '';
  const choices = getAvailableChoices(conv, ctx);
  if (!choices.length) return '';
  const hasMajorChoice = choices.some((ch) => ch.major);
  return `
    <div class="chat-draft-choices ${animIn ? 'anim-in' : ''}" id="chat-draft-choices">
      <div class="${hasMajorChoice ? 'choice-major-header draft-hdr' : 'draft-choices-hint'}">
        ${hasMajorChoice ? 'Choix important • Conséquences' : 'Appuyez sur la bulle à envoyer'}
      </div>
      ${choices
        .map((ch) => {
          const singleEmoji = isSingleEmoji(ch.text);
          return `
            <button type="button" class="draft-bubble ${conv.isSms ? 'sms' : ''} ${ch.major ? 'choice-major' : ''} ${singleEmoji ? 'single-emoji' : ''}" data-choice-id="${ch.id}">
              <span class="draft-bub-txt">${esc(ch.text)}</span>
              <span class="draft-send-ico" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
              </span>
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}

function buildChatBottomBarHtml(conv, ctx) {
  const isTyping = ctx.state.typingConvId === conv.id;
  const isWaitingReply = ctx.state.waitingConvId === conv.id;
  const choices = getAvailableChoices(conv, ctx);
  const hasMajorChoice = Boolean(choices.length && choices.some((ch) => ch.major));

  if (isTyping) {
    if (ctx.setMajorChoiceFx) ctx.setMajorChoiceFx(false);
    return `<div class="chat-readonly-bar">${esc(conv.name)} est en train d’écrire…</div>`;
  }
  if (isWaitingReply) {
    if (ctx.setMajorChoiceFx) ctx.setMajorChoiceFx(false);
    return `<div class="chat-readonly-bar">Message envoyé…</div>`;
  }
  if (choices.length > 0) {
    if (ctx.setMajorChoiceFx) ctx.setMajorChoiceFx(hasMajorChoice);
    return `<div class="chat-readonly-bar ${hasMajorChoice ? 'major-hint-bar' : ''}">${hasMajorChoice ? 'Votre réponse aura des conséquences…' : 'Sélectionnez une bulle ci-dessus pour l’envoyer'}</div>`;
  }
  if (ctx.setMajorChoiceFx) ctx.setMajorChoiceFx(false);
  if (conv.ended) {
    return `<div class="chat-readonly-bar">Conversation terminée.</div>`;
  }
  if (conv.waitingHint) {
    return `<div class="chat-readonly-bar">${esc(conv.waitingHint)}</div>`;
  }
  return `<div class="chat-readonly-bar">Aucune nouvelle réponse disponible pour le moment.</div>`;
}

function wireDraftChoiceButtons(container, conv, ctx) {
  container.querySelectorAll('#chat-draft-choices [data-choice-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      const choiceId = btn.dataset.choiceId;
      const wrap = container.querySelector('#chat-draft-choices');
      if (wrap) {
        wrap.querySelectorAll('[data-choice-id]').forEach((other) => {
          other.disabled = true;
          if (other !== btn) other.classList.add('draft-dismiss');
          else other.classList.add('draft-picked');
        });
      }
      setTimeout(() => {
        if (wrap) wrap.remove();
        ctx.selectDialogueChoice(conv.id, choiceId);
      }, 170);
    });
  });
}

export function appendChatMessageDom(container, conv, msg, isAnim = true) {
  const scrollBox = container.querySelector('#chat-messages');
  if (!scrollBox) return false;
  scrollBox.querySelectorAll('[data-chat-receipt]').forEach((r) => r.remove());
  const typingEl = scrollBox.querySelector('#chat-typing-bubble');
  if (typingEl) typingEl.remove();
  const draftEl = scrollBox.querySelector('#chat-draft-choices');
  if (draftEl) draftEl.remove();

  const idx = conv.messages.length - 1;
  const prev = idx > 0 ? conv.messages[idx - 1] : null;
  const animClass = !isAnim
    ? ''
    : msg.from === 'me'
      ? 'anim-send'
      : msg.from === 'date'
        ? 'anim-fade'
        : 'anim-recv';
  const html = renderMessageItemHtml(msg, prev, null, true, conv, animClass);
  const temp = document.createElement('div');
  temp.innerHTML = html;
  while (temp.firstChild) scrollBox.appendChild(temp.firstChild);
  scrollBox.scrollTo({ top: scrollBox.scrollHeight, behavior: 'smooth' });
  return true;
}

export function updateChatReceiptDom(container, receiptText) {
  const el = container.querySelector('[data-chat-receipt]');
  if (el) {
    el.textContent = receiptText;
    el.classList.add('anim-fade');
    return true;
  }
  return false;
}

export function setChatTypingDom(container, conv, isTyping) {
  const scrollBox = container.querySelector('#chat-messages');
  if (!scrollBox) return false;
  const existing = scrollBox.querySelector('#chat-typing-bubble');
  if (isTyping) {
    if (!existing) {
      const bubble = document.createElement('div');
      bubble.id = 'chat-typing-bubble';
      bubble.className = 'typing-bubble anim-recv';
      bubble.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
      scrollBox.appendChild(bubble);
    }
    scrollBox.scrollTo({ top: scrollBox.scrollHeight, behavior: 'smooth' });
  } else if (existing) {
    existing.remove();
  }
  return true;
}

export function renderChatBottomBarDom(container, conv, ctx, animIn = true) {
  const scrollBox = container.querySelector('#chat-messages');
  if (scrollBox) {
    const oldDrafts = scrollBox.querySelector('#chat-draft-choices');
    if (oldDrafts) oldDrafts.remove();
    const draftHtml = buildInChatDraftChoicesHtml(conv, ctx, animIn);
    if (draftHtml) {
      const temp = document.createElement('div');
      temp.innerHTML = draftHtml;
      while (temp.firstChild) scrollBox.appendChild(temp.firstChild);
      wireDraftChoiceButtons(container, conv, ctx);
    }
    scrollBox.scrollTo({ top: scrollBox.scrollHeight, behavior: 'smooth' });
  }
  const slot = container.querySelector('#chat-bottom-slot');
  if (!slot) return false;
  slot.innerHTML = buildChatBottomBarHtml(conv, ctx);
  return true;
}

function renderMessagesApp(container, ctx) {
  const activeId = ctx.state.activeConversationId;
  if (!activeId) {
    if (ctx.setMajorChoiceFx) ctx.setMajorChoiceFx(false);
    const visibleConvs = ctx.state.conversations.filter((c) => !c.hidden);
    const items = visibleConvs.length
      ? visibleConvs
          .map((conv) => {
            const last = conv.messages[conv.messages.length - 1];
            const avail = getAvailableChoices(conv, ctx);
            const showChoiceBadge = Boolean(conv.hasNewChoice && avail.length > 0);
            return `
              <button class="msg-list-item" data-conv="${conv.id}">
                <span class="msg-unread-dot ${conv.unread > 0 || showChoiceBadge ? '' : 'read'}"></span>
                <div class="msg-avatar" style="background:${conv.avatarColor}">${esc(conv.avatarText)}</div>
                <div class="msg-meta">
                  <div class="msg-row-top">
                    <span class="msg-name">${esc(conv.name)}</span>
                    <span class="msg-time">${esc(conv.timeLabel)} ›</span>
                  </div>
                  <div class="msg-snip">${esc(last ? last.text : '')}</div>
                  ${showChoiceBadge ? `<span class="msg-choice-pill">Réponse disponible</span>` : ''}
                </div>
              </button>
            `;
          })
          .join('')
      : `<div style="padding:52px 24px;text-align:center;opacity:0.6;font-size:13.5px;">Aucune conversation pour le moment.<br/><span style="font-size:12px;opacity:0.75;">Créez vos discussions dans l’éditeur de scénario.</span></div>`;

    container.innerHTML = `
      <div class="ios-nav">
        <span style="width:52px"></span>
        <span class="ios-nav-title">Messages</span>
        <span style="width:52px"></span>
      </div>
      <h1 class="ios-large-title">Messages</h1>
      <div class="app-scroll">${items}</div>
    `;

    container.querySelectorAll('[data-conv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.playTap();
        const id = btn.dataset.conv;
        const conv = ctx.state.conversations.find((c) => c.id === id);
        if (conv) {
          conv.unread = 0;
          conv.hasNewChoice = false;
        }
        ctx.state.activeConversationId = id;
        ctx.updateBadges();
        renderMessagesApp(container, ctx);
      });
    });
    return;
  }

  const conv = ctx.state.conversations.find((c) => c.id === activeId);
  if (!conv) {
    ctx.state.activeConversationId = null;
    renderMessagesApp(container, ctx);
    return;
  }

  const isTyping = ctx.state.typingConvId === conv.id;
  const bubblesHtml = conv.messages
    .map((m, idx) => {
      const prev = idx > 0 ? conv.messages[idx - 1] : null;
      const next = idx < conv.messages.length - 1 ? conv.messages[idx + 1] : null;
      const isLast = idx === conv.messages.length - 1;
      return renderMessageItemHtml(m, prev, next, isLast, conv, '');
    })
    .join('');

  const draftChoicesHtml = buildInChatDraftChoicesHtml(conv, ctx, false);
  const bottomBarHtml = buildChatBottomBarHtml(conv, ctx);

  container.innerHTML = `
    <div class="ios-nav">
      <button class="ios-back-btn" id="msg-back">‹ Messages</button>
      <div style="text-align:center;">
        <div class="chat-contact-name" data-text="${esc(conv.name)}" style="font-size:14.5px;font-weight:700;">${esc(conv.name)}</div>
        <div style="font-size:10.5px;color:var(--ios-text-sec);">${conv.isSms ? 'SMS' : 'pMessage'}</div>
      </div>
      <button type="button" class="ios-back-btn" id="msg-call-quick" title="Appeler">${svgIcon('phone', 18)}</button>
    </div>
    <div class="chat-messages" id="chat-messages">
      ${bubblesHtml}
      ${
        isTyping
          ? `<div class="typing-bubble" id="chat-typing-bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`
          : ''
      }
      ${draftChoicesHtml}
    </div>
    <div id="chat-bottom-slot">${bottomBarHtml}</div>
  `;

  const scrollBox = container.querySelector('#chat-messages');
  if (scrollBox) scrollBox.scrollTop = scrollBox.scrollHeight;

  container.querySelector('#msg-back')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.activeConversationId = null;
    renderMessagesApp(container, ctx);
  });

  container.querySelector('#msg-call-quick')?.addEventListener('click', () => {
    const contact = CONTACTS.find((c) => c.id === conv.id);
    if (contact) ctx.startCall(contact);
  });

  wireDraftChoiceButtons(container, conv, ctx);
}

/* ==================== 2. PHONE (Favorites, Recents, Contacts, Dialpad, Voicemail) ==================== */
function renderPhoneApp(container, ctx) {
  const tab = ctx.state.phoneTab || 'recents';
  let bodyHtml = '';

  if (tab === 'favorites') {
    bodyHtml = `
      <h1 class="ios-large-title">Favoris</h1>
      <div class="app-scroll">
        ${CONTACTS.filter((c) => c.favorite)
          .map(
            (c) => `
          <button class="phone-row" data-call-contact="${c.id}">
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="msg-avatar" style="width:38px;height:38px;font-size:15px;background:${c.avatarColor}">${esc(c.avatarText)}</div>
              <div>
                <div class="pr-name">${esc(c.name)}</div>
                <div class="pr-sub">${esc(c.relation)}</div>
              </div>
            </div>
            <span style="color:#30d158;display:inline-flex;">${svgIcon('phone', 18)}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (tab === 'recents') {
    bodyHtml = `
      <h1 class="ios-large-title">Récents</h1>
      <div class="app-scroll">
        ${
          ctx.state.callRecents.length
            ? ctx.state.callRecents
                .map(
                  (r) => `
                <button class="phone-row ${r.type === 'missed' ? 'missed' : ''}" data-call-contact="${r.contactId}">
                  <div>
                    <div class="pr-name">${esc(r.name)}${r.count > 1 ? ` (${r.count})` : ''}</div>
                    <div class="pr-sub">${r.type === 'outgoing' ? '↗ ' : r.type === 'missed' ? '↙ Manqué • ' : '↙ '}${esc(r.sub)}</div>
                  </div>
                  <span class="pr-time">${esc(r.time)}</span>
                </button>
              `
                )
                .join('')
            : `<div style="padding:46px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucun appel récent.</div>`
        }
      </div>
    `;
  } else if (tab === 'contacts') {
    bodyHtml = `
      <h1 class="ios-large-title">Contacts</h1>
      <div class="app-scroll">
        <div class="settings-group" style="margin-top:4px;">
          <div class="settings-row">
            <div>
              <strong>Ma fiche</strong>
              <div style="font-size:12px;color:var(--ios-text-sec);">${esc(OWNER_PROFILE.firstName)} ${esc(OWNER_PROFILE.lastName)} • ${esc(OWNER_PROFILE.phone)}</div>
            </div>
          </div>
        </div>
        ${CONTACTS.filter((c) => c.id !== 'k')
          .map(
            (c) => `
          <div class="settings-group">
            <div class="settings-row">
              <div style="display:flex;align-items:center;gap:11px;">
                <div class="msg-avatar" style="width:40px;height:40px;font-size:16px;background:${c.avatarColor}">${esc(c.avatarText)}</div>
                <div>
                  <div class="pr-name">${esc(c.name)}</div>
                  <div class="pr-sub">${esc(c.phone)}</div>
                </div>
              </div>
              <button class="ios-back-btn" data-call-contact="${c.id}" style="font-size:14px;">Appeler</button>
            </div>
            <div class="settings-row" style="font-size:12.5px;color:var(--ios-text-sec);">
              <span>${esc(c.relation)} — ${esc(c.note)}</span>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  } else if (tab === 'keypad') {
    const keys = [
      ['1', ''], ['2', 'ABC'], ['3', 'DEF'],
      ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
      ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'],
      ['*', ''], ['0', '+'], ['#', ''],
    ];
    bodyHtml = `
      <div class="dialpad-wrap">
        <div class="dial-display" id="dial-display">${esc(ctx.state.dialNumber || '')}</div>
        <div class="dial-grid">
          ${keys
            .map(
              ([d, l]) =>
                `<button class="dial-key" data-dial="${d}"><span>${d}</span><small>${l || '&nbsp;'}</small></button>`
            )
            .join('')}
        </div>
        <div style="display:flex;align-items:center;gap:24px;">
          <div style="width:44px"></div>
          <button type="button" class="dial-call-btn" id="dial-call-btn" aria-label="Appeler">${svgIcon('phone', 26)}</button>
          <button type="button" class="ios-back-btn" id="dial-del-btn" style="width:44px;justify-content:center;color:inherit;" aria-label="Effacer">${svgIcon('backspace', 22)}</button>
        </div>
      </div>
    `;
  } else if (tab === 'voicemail') {
    const allVms = VOICEMAILS;
    bodyHtml = `
      <h1 class="ios-large-title">Messagerie</h1>
      <div class="app-scroll">
        ${
          allVms.length
            ? allVms
                .map(
                  (vm) => `
                <div class="memo-item">
                  <div class="memo-head">
                    <div>
                      <div class="memo-title">${esc(vm.from)}</div>
                      <div class="memo-sub">${esc(vm.time)}${vm.duration ? ` • ${esc(vm.duration)}` : ''}</div>
                    </div>
                    <button type="button" class="memo-play-btn" data-play-vm="${vm.id}" ${vm.audioSrc ? `data-vm-src="${esc(vm.audioSrc)}"` : ''} aria-label="Lire">${svgIcon('play', 16)}</button>
                  </div>
                  <div class="memo-transcript ${ctx.state.openedVoicemails.has(vm.id) ? '' : 'hidden'}" id="vm-tr-${vm.id}">
                    ${esc(vm.transcript)}
                  </div>
                </div>
              `
                )
                .join('')
            : `<div style="padding:46px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucun message vocal.</div>`
        }
      </div>
    `;
  }

  container.innerHTML = `
    ${bodyHtml}
    <nav class="ios-tabbar">
      <button type="button" class="ios-tab ${tab === 'favorites' ? 'active' : ''}" data-ptab="favorites"><span class="tab-ico">${svgIcon('star', 19)}</span>Favoris</button>
      <button type="button" class="ios-tab ${tab === 'recents' ? 'active' : ''}" data-ptab="recents"><span class="tab-ico">${svgIcon('clock', 19)}</span>Récents</button>
      <button type="button" class="ios-tab ${tab === 'contacts' ? 'active' : ''}" data-ptab="contacts"><span class="tab-ico">${svgIcon('user', 19)}</span>Contacts</button>
      <button type="button" class="ios-tab ${tab === 'keypad' ? 'active' : ''}" data-ptab="keypad"><span class="tab-ico">${svgIcon('keypad', 19)}</span>Clavier</button>
      <button type="button" class="ios-tab ${tab === 'voicemail' ? 'active' : ''}" data-ptab="voicemail"><span class="tab-ico">${svgIcon('voicemail', 19)}</span>Messagerie</button>
    </nav>
  `;

  container.querySelectorAll('[data-ptab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      ctx.state.phoneTab = btn.dataset.ptab;
      renderPhoneApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-call-contact]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const contact = CONTACTS.find((c) => c.id === btn.dataset.callContact);
      if (contact) ctx.startCall(contact);
    });
  });

  container.querySelectorAll('[data-dial]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = btn.dataset.dial;
      sound.playDtmf(d);
      if ((ctx.state.dialNumber || '').length < 14) {
        ctx.state.dialNumber = (ctx.state.dialNumber || '') + d;
        const disp = container.querySelector('#dial-display');
        if (disp) disp.textContent = ctx.state.dialNumber;
      }
    });
  });

  container.querySelector('#dial-del-btn')?.addEventListener('click', () => {
    sound.playTap(0.8);
    ctx.state.dialNumber = (ctx.state.dialNumber || '').slice(0, -1);
    const disp = container.querySelector('#dial-display');
    if (disp) disp.textContent = ctx.state.dialNumber;
  });

  container.querySelector('#dial-call-btn')?.addEventListener('click', () => {
    const raw = (ctx.state.dialNumber || '').replace(/\s+/g, '');
    if (!raw) return;
    const match = CONTACTS.find((c) => c.phone.replace(/\s+/g, '') === raw);
    if (match) {
      ctx.startCall(match);
    } else if (raw === '17' || raw === '112' || raw === '15') {
      ctx.startCall({
        id: 'police',
        name: `Urgences (${raw})`,
        phone: raw,
        avatarText: '🚨',
        avatarColor: 'linear-gradient(135deg, #ff3b30, #c81d25)',
        answerBehavior: 'voicemail',
        voicemailTranscript:
          "« Réseau saturé dans la zone du concert Le Hangar — veuillez patienter ou transmettre les preuves dès que possible… »",
      });
    } else {
      ctx.startCall({
        id: 'custom',
        name: raw,
        phone: raw,
        avatarText: '#',
        avatarColor: 'linear-gradient(135deg, #636366, #2c2c2e)',
        answerBehavior: 'no-answer',
        voicemailTranscript: "« Ce numéro n’est pas attribué ou ne répond pas. »",
      });
    }
  });

  container.querySelectorAll('[data-play-vm]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.playVm;
      const customSrc = btn.dataset.vmSrc;
      ctx.state.openedVoicemails.add(id);
      const box = container.querySelector(`#vm-tr-${id}`);
      if (box) box.classList.remove('hidden');
      if (customSrc) {
        sound.playCustomAudio(customSrc);
        return;
      }
      const vm = VOICEMAILS.find((v) => v.id === id);
      if (!vm) return;
      sound.playVoicemailBeep();
      if (vm.clueId) ctx.discoverClue(vm.clueId);
    });
  });
}

/* ==================== 3. PHOTOS (Locked with passcode 1234 + Gallery) ==================== */
function renderPhotosApp(container, ctx) {
  if (!ctx.state.photosUnlocked) {
    let entered = '';
    container.innerHTML = `
      <div class="photos-lock-screen">
        <div class="pl-icon">${svgIcon('lock', 26)}</div>
        <h3>Photos est verrouillée</h3>
        <p id="pl-subtitle">Saisissez le code à 4 chiffres pour ouvrir l’album</p>
        <div class="pc-dots" id="pl-dots">
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
        </div>
        <div class="pc-keypad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
            .map((n) => `<button type="button" class="pc-key" data-pdigit="${n}"><strong>${n}</strong></button>`)
            .join('')}
          <div class="pc-key-empty"></div>
          <button type="button" class="pc-key" data-pdigit="0"><strong>0</strong></button>
          <button type="button" class="pc-key" id="pl-del" style="background:transparent;" aria-label="Effacer">${svgIcon('backspace', 22)}</button>
        </div>
      </div>
    `;

    const dots = container.querySelectorAll('#pl-dots .pc-dot');
    const dotsWrap = container.querySelector('#pl-dots');
    const sub = container.querySelector('#pl-subtitle');

    const refreshDots = () => {
      dots.forEach((d, idx) => d.classList.toggle('filled', idx < entered.length));
    };

    const handleDigit = (d) => {
      if (entered.length >= 4) return;
      sound.playTap(1.1);
      entered += d;
      refreshDots();
      if (entered.length === 4) {
        if (entered === PASSCODE_PHOTOS) {
          sound.playUnlock();
          ctx.state.photosUnlocked = true;
          ctx.renderHomeGrid();
          setTimeout(() => renderPhotosApp(container, ctx), 180);
        } else {
          sound.playError();
          dotsWrap.classList.remove('shake');
          void dotsWrap.offsetWidth;
          dotsWrap.classList.add('shake');
          sub.textContent = 'Code incorrect. Réessayez.';
          sub.style.color = '#ff6961';
          setTimeout(() => {
            entered = '';
            refreshDots();
          }, 380);
        }
      }
    };

    container.querySelectorAll('[data-pdigit]').forEach((b) => {
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        b.classList.add('pressed');
        setTimeout(() => b.classList.remove('pressed'), 110);
        handleDigit(b.dataset.pdigit);
      });
    });
    container.querySelector('#pl-del')?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      sound.playTap(0.8);
      entered = entered.slice(0, -1);
      refreshDots();
    });
    return;
  }

  const allPhotos = PHOTOS_GALLERY;
  const albumNames = ['Toutes', ...Array.from(new Set(allPhotos.map((p) => p.album || 'Récents')))];
  const album = albumNames.includes(ctx.state.photosAlbum) ? ctx.state.photosAlbum : 'Toutes';
  const filtered =
    album === 'Toutes' ? allPhotos : allPhotos.filter((p) => (p.album || 'Récents') === album);

  if (ctx.state.activePhotoId) {
    const photoIdx = filtered.findIndex((p) => p.id === ctx.state.activePhotoId);
    const photo = photoIdx >= 0 ? filtered[photoIdx] : allPhotos.find((p) => p.id === ctx.state.activePhotoId);
    if (photo) {
      if (photo.clueId) ctx.discoverClue(photo.clueId);
      if (photo.consequences && photo.consequences.length && ctx.triggerActionConsequences) {
        ctx.triggerActionConsequences(`photo_${photo.id}`, photo.consequences);
      }
      const idx = photoIdx >= 0 ? photoIdx : 0;
      const list = photoIdx >= 0 ? filtered : allPhotos;
      const slideClass = ctx.state.photoSlideDir ? `slide-${ctx.state.photoSlideDir}` : '';
      const infoOpen = !!ctx.state.photoInfoOpen;
      const isVideo = photo.mediaType === 'video';

      container.innerHTML = `
        <div class="photo-viewer">
          <div class="ios-nav">
            <button type="button" class="ios-back-btn" id="photo-back">${svgIcon('chevronLeft', 18)} Photothèque</button>
            <div style="text-align:center;">
              <div style="font-size:13.5px;font-weight:700;">${esc(photo.date)}</div>
              <div style="font-size:11px;opacity:0.65;">${idx + 1} / ${list.length}</div>
            </div>
            <span style="width:52px"></span>
          </div>

          <div class="photo-viewer-stage" id="photo-stage">
            <button type="button" class="photo-nav-arrow prev" id="photo-prev" ${idx <= 0 ? 'disabled' : ''} aria-label="Photo précédente">${svgIcon('chevronLeft', 20)}</button>
            ${
              isVideo
                ? `<video class="photo-viewer-video ${slideClass}" id="photo-img" src="${photo.src}" controls playsinline></video>`
                : `<img class="photo-viewer-img ${slideClass}" id="photo-img" src="${photo.src}" alt="${esc(photo.title)}" />`
            }
            <button type="button" class="photo-nav-arrow next" id="photo-next" ${idx >= list.length - 1 ? 'disabled' : ''} aria-label="Photo suivante">${svgIcon('chevronRight', 20)}</button>
          </div>

          <div class="photo-info-sheet ${infoOpen ? 'open' : ''}" id="photo-info-sheet">
            <div class="photo-info-handle"></div>
            <strong>${esc(photo.title)}</strong>
            <small style="display:inline-flex;align-items:center;gap:4px;">${svgIcon('pin', 12)} ${esc(photo.location)} • ${esc(photo.date)}</small>
            <p>${esc(photo.caption)}</p>
            <div class="photo-exif-row">
              <span class="photo-exif-pill">pPhone 16 Pro</span>
              <span class="photo-exif-pill">${isVideo ? '4K • 60 fps • MP4' : '24 mm • f/1.8'}</span>
              <span class="photo-exif-pill">${isVideo ? 'Vidéo' : '12 MP • HEIC'}</span>
            </div>
          </div>

          <div class="photo-bottom-bar">
            <span style="font-size:12px;opacity:0.7;min-width:36px;">${idx + 1}/${list.length}</span>
            <div class="photo-dots">
              ${list
                .map(
                  (p, i) => `<span class="photo-dot ${i === idx ? 'active' : ''}"></span>`
                )
                .join('')}
            </div>
            <button type="button" class="photo-bar-btn ${infoOpen ? 'active' : ''}" id="photo-info-btn" title="Informations" aria-label="Informations">${svgIcon('info', 18)}</button>
          </div>
        </div>
      `;

      const goDelta = (delta) => {
        const nextIdx = idx + delta;
        if (nextIdx < 0 || nextIdx >= list.length) return;
        sound.playTap(1.05);
        ctx.state.photoSlideDir = delta > 0 ? 'left' : 'right';
        ctx.state.photoInfoOpen = false;
        ctx.state.activePhotoId = list[nextIdx].id;
        renderPhotosApp(container, ctx);
      };

      container.querySelector('#photo-back')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.activePhotoId = null;
        ctx.state.photoInfoOpen = false;
        ctx.state.photoSlideDir = null;
        renderPhotosApp(container, ctx);
      });

      container.querySelector('#photo-prev')?.addEventListener('click', () => goDelta(-1));
      container.querySelector('#photo-next')?.addEventListener('click', () => goDelta(1));

      container.querySelector('#photo-info-btn')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.photoInfoOpen = !ctx.state.photoInfoOpen;
        container.querySelector('#photo-info-sheet')?.classList.toggle('open', ctx.state.photoInfoOpen);
        container.querySelector('#photo-info-btn')?.classList.toggle('active', ctx.state.photoInfoOpen);
      });

      // Swipe left/right support on photo stage
      const stage = container.querySelector('#photo-stage');
      const imgEl = container.querySelector('#photo-img');
      let startX = null;
      let dragDx = 0;

      stage?.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        startX = e.clientX;
        dragDx = 0;
        if (imgEl) imgEl.style.transition = 'none';
      });
      stage?.addEventListener('pointermove', (e) => {
        if (startX === null) return;
        dragDx = e.clientX - startX;
        if (imgEl) imgEl.style.transform = `translateX(${dragDx * 0.65}px)`;
      });
      const finishSwipe = () => {
        if (startX === null) return;
        if (imgEl) {
          imgEl.style.transition = '';
          imgEl.style.transform = '';
        }
        const dx = dragDx;
        startX = null;
        dragDx = 0;
        if (dx < -45 && idx < list.length - 1) {
          goDelta(1);
        } else if (dx > 45 && idx > 0) {
          goDelta(-1);
        } else if (Math.abs(dx) < 8 && ctx.state.photoInfoOpen) {
          ctx.state.photoInfoOpen = false;
          container.querySelector('#photo-info-sheet')?.classList.remove('open');
          container.querySelector('#photo-info-btn')?.classList.remove('active');
        }
      };
      stage?.addEventListener('pointerup', finishSwipe);
      stage?.addEventListener('pointercancel', finishSwipe);

      const onKey = (e) => {
        if (e.key === 'ArrowRight') goDelta(1);
        if (e.key === 'ArrowLeft') goDelta(-1);
      };
      window.addEventListener('keydown', onKey);
      ctx.setAppCleanup(() => window.removeEventListener('keydown', onKey));
      return;
    }
  }

  // Gallery Grid
  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Photothèque</span>
      <button type="button" class="ios-back-btn" id="photos-relock" style="font-size:13px;">${svgIcon('lock', 14)} Verrouiller</button>
    </div>
    <div class="safari-tabs-bar">
      ${albumNames
        .map(
          (a) =>
            `<button class="safari-tab-pill ${album === a ? 'active' : ''}" data-album="${esc(a)}">${esc(a)}</button>`
        )
        .join('')}
    </div>
    <div class="app-scroll">
      ${
        filtered.length
          ? `<div class="photos-grid">
              ${filtered
                .map(
                  (p) => `
                <button type="button" class="photo-thumb" data-photo="${p.id}">
                  ${
                    p.mediaType === 'video'
                      ? `<video src="${p.src}" muted playsinline preload="metadata"></video><span class="photo-video-badge">${svgIcon('play', 10)} VID</span>`
                      : `<img src="${p.src}" alt="${esc(p.title)}" />`
                  }
                  ${p.eerie ? '<span class="photo-eerie-dot" title="Photo récente"></span>' : ''}
                </button>
              `
                )
                .join('')}
            </div>`
          : `<div style="padding:48px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucune photo ou vidéo dans cet album.</div>`
      }
      <div style="text-align:center;padding:16px;font-size:12px;color:var(--ios-text-sec);">
        ${filtered.length} média${filtered.length > 1 ? 's' : ''} • pCloud
      </div>
    </div>
  `;

  container.querySelectorAll('[data-album]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      ctx.state.photosAlbum = btn.dataset.album;
      renderPhotosApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-photo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      ctx.state.photoSlideDir = null;
      ctx.state.photoInfoOpen = false;
      ctx.state.activePhotoId = btn.dataset.photo;
      renderPhotosApp(container, ctx);
    });
  });

  container.querySelector('#photos-relock')?.addEventListener('click', () => {
    sound.playLock();
    ctx.state.photosUnlocked = false;
    ctx.renderHomeGrid();
    renderPhotosApp(container, ctx);
  });
}

/* ==================== 4. NOTES (Locked with passcode 1234 + Clues + Bank Creds) ==================== */
function renderNotesApp(container, ctx) {
  if (!ctx.state.notesUnlocked) {
    let entered = '';
    container.innerHTML = `
      <div class="photos-lock-screen">
        <div class="pl-icon" style="background:rgba(255,214,10,0.16);color:#ffd60a;">${svgIcon('note', 26)}</div>
        <h3>Notes est verrouillée</h3>
        <p id="nl-subtitle">Saisissez le code à 4 chiffres pour ouvrir les notes</p>
        <div class="pc-dots" id="nl-dots">
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
          <span class="pc-dot"></span>
        </div>
        <div class="pc-keypad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
            .map((n) => `<button type="button" class="pc-key" data-ndigit="${n}"><strong>${n}</strong></button>`)
            .join('')}
          <div class="pc-key-empty"></div>
          <button type="button" class="pc-key" data-ndigit="0"><strong>0</strong></button>
          <button type="button" class="pc-key" id="nl-del" style="background:transparent;" aria-label="Effacer">${svgIcon('backspace', 22)}</button>
        </div>
      </div>
    `;

    const dots = container.querySelectorAll('#nl-dots .pc-dot');
    const dotsWrap = container.querySelector('#nl-dots');
    const sub = container.querySelector('#nl-subtitle');

    const refreshDots = () => {
      dots.forEach((d, idx) => d.classList.toggle('filled', idx < entered.length));
    };

    const handleDigit = (d) => {
      if (entered.length >= 4) return;
      sound.playTap(1.1);
      entered += d;
      refreshDots();
      if (entered.length === 4) {
        if (entered === PASSCODE_NOTES) {
          sound.playUnlock();
          ctx.state.notesUnlocked = true;
          ctx.renderHomeGrid();
          setTimeout(() => renderNotesApp(container, ctx), 180);
        } else {
          sound.playError();
          dotsWrap.classList.remove('shake');
          void dotsWrap.offsetWidth;
          dotsWrap.classList.add('shake');
          sub.textContent = 'Code incorrect. Réessayez.';
          sub.style.color = '#ff6961';
          setTimeout(() => {
            entered = '';
            refreshDots();
          }, 380);
        }
      }
    };

    container.querySelectorAll('[data-ndigit]').forEach((b) => {
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        b.classList.add('pressed');
        setTimeout(() => b.classList.remove('pressed'), 110);
        handleDigit(b.dataset.ndigit);
      });
    });
    container.querySelector('#nl-del')?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      sound.playTap(0.8);
      entered = entered.slice(0, -1);
      refreshDots();
    });
    return;
  }

  if (ctx.state.activeNoteId) {
    const note = NOTES_DATA.find((n) => n.id === ctx.state.activeNoteId);
    if (note) {
      if (note.clueId) ctx.discoverClue(note.clueId);
      if (note.consequences && note.consequences.length && ctx.triggerActionConsequences) {
        ctx.triggerActionConsequences(`note_${note.id}`, note.consequences);
      }
      container.innerHTML = `
        <div class="ios-nav">
          <button class="ios-back-btn" id="note-back" style="color:#ffd60a;">‹ Notes</button>
          <span style="font-size:12px;color:var(--ios-text-sec);">${esc(note.date)}</span>
          <span style="width:46px"></span>
        </div>
        <div class="app-scroll">
          <h2 style="padding:14px 18px 2px;margin:0;font-size:22px;">${esc(note.title)}</h2>
          <div class="note-reader">${esc(note.body)}</div>
        </div>
      `;
      container.querySelector('#note-back')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.activeNoteId = null;
        renderNotesApp(container, ctx);
      });
      return;
    }
  }

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#ffd60a;">Notes</span>
      <button type="button" class="ios-back-btn" id="notes-relock" style="font-size:12.5px;color:#ffd60a;">${svgIcon('lock', 14)} Verrouiller</button>
    </div>
    <h1 class="ios-large-title">Toutes les notes</h1>
    <div class="app-scroll">
      ${
        NOTES_DATA.length
          ? NOTES_DATA.map(
              (n) => `
              <button type="button" class="note-card" data-note="${n.id}">
                <div class="note-card-title">${n.pinned ? `<span style="color:#ffd60a;">${svgIcon('pin', 14)}</span>` : ''}${esc(n.title)}</div>
                <div class="note-card-sub"><strong>${esc(n.date)}</strong>${n.date ? ' — ' : ''}${esc(n.preview)}</div>
              </button>
            `
            ).join('')
          : `<div style="padding:48px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucune note pour le moment.</div>`
      }
    </div>
  `;

  container.querySelectorAll('[data-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playTap();
      ctx.state.activeNoteId = btn.dataset.note;
      renderNotesApp(container, ctx);
    });
  });

  container.querySelector('#notes-relock')?.addEventListener('click', () => {
    sound.playLock();
    ctx.state.notesUnlocked = false;
    ctx.renderHomeGrid();
    renderNotesApp(container, ctx);
  });
}

/* ==================== 4B. FICHIERS (Cours de fac, PDF, Fiches & Documents) ==================== */
function renderFilesApp(container, ctx) {
  const allFiles = FILES_DATA;
  const folderNames = ['Tous', ...Array.from(new Set(allFiles.map((f) => f.folder || 'Cours Fac')))];
  const curFolder = folderNames.includes(ctx.state.filesFolder) ? ctx.state.filesFolder : 'Tous';
  const filtered = curFolder === 'Tous' ? allFiles : allFiles.filter((f) => (f.folder || 'Cours Fac') === curFolder);

  if (ctx.state.activeFileId) {
    const file = allFiles.find((f) => f.id === ctx.state.activeFileId);
    if (file) {
      if (file.clueId) ctx.discoverClue(file.clueId);
      if (file.consequences && file.consequences.length && ctx.triggerActionConsequences) {
        ctx.triggerActionConsequences(`file_${file.id}`, file.consequences);
      }
      const isImg = file.type === 'image' && file.src;
      const isRealPdf = file.src && /\.pdf$/i.test(file.fileName || file.src);
      const paragraphs = String(file.content || '')
        .split('\n')
        .map((line) => line.trimEnd());

      container.innerHTML = `
        <div class="ios-nav">
          <button type="button" class="ios-back-btn" id="file-back">${svgIcon('chevronLeft', 18)} Fichiers</button>
          <span class="ios-nav-title" style="max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(file.title)}</span>
          <span style="width:52px"></span>
        </div>
        <div class="app-scroll" style="padding:12px;">
          ${
            isImg
              ? `<div style="text-align:center;"><img src="${file.src}" alt="${esc(file.title)}" style="max-width:100%;border-radius:14px;" /></div>`
              : isRealPdf && !file.content
                ? `<iframe src="${file.src}" style="width:100%;height:72vh;border:none;border-radius:14px;background:#fff;" title="${esc(file.title)}"></iframe>`
                : `
                  <article class="doc-paper">
                    <div class="doc-paper-top">
                      <span class="file-type-badge type-${esc(file.type || 'pdf')}">${esc((file.type || 'pdf').toUpperCase())}</span>
                      <span class="doc-paper-meta">${esc(file.folder || 'Cours Fac')}${file.date ? ` • ${esc(file.date)}` : ''}</span>
                    </div>
                    <h2 class="doc-paper-title">${esc(file.title)}</h2>
                    <div class="doc-paper-body">
                      ${
                        file.content
                          ? paragraphs.map((p) => (p ? `<p>${esc(p)}</p>` : `<div style="height:8px;"></div>`)).join('')
                          : `<p style="opacity:0.6;">Document joint : ${esc(file.fileName || file.title)}</p>`
                      }
                    </div>
                    ${
                      isRealPdf
                        ? `<div style="margin-top:14px;"><iframe src="${file.src}" style="width:100%;height:420px;border:1px solid rgba(0,0,0,0.12);border-radius:10px;background:#fff;" title="${esc(file.title)}"></iframe></div>`
                        : ''
                    }
                  </article>
                `
          }
        </div>
      `;
      container.querySelector('#file-back')?.addEventListener('click', () => {
        sound.playTap();
        ctx.state.activeFileId = null;
        renderFilesApp(container, ctx);
      });
      return;
    }
  }

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#38bdf8;">Fichiers</span>
      <span style="font-size:12px;color:var(--ios-text-sec);">${filtered.length} doc${filtered.length > 1 ? 's' : ''}</span>
    </div>
    <h1 class="ios-large-title">Fichiers</h1>
    ${
      folderNames.length > 1
        ? `
          <div class="safari-tabs-bar">
            ${folderNames
              .map(
                (fn) =>
                  `<button type="button" class="safari-tab-pill ${curFolder === fn ? 'active' : ''}" data-ffolder="${esc(fn)}">${esc(fn)}</button>`
              )
              .join('')}
          </div>
        `
        : ''
    }
    <div class="app-scroll">
      ${
        filtered.length
          ? filtered
              .map(
                (f) => `
              <button type="button" class="file-row" data-open-file="${esc(f.id)}">
                <div class="file-ico-box type-${esc(f.type || 'pdf')}">
                  ${svgIcon('fileDoc', 20)}
                  <span>${esc((f.type || 'pdf').toUpperCase().slice(0, 3))}</span>
                </div>
                <div class="file-meta">
                  <div class="file-title">${esc(f.title)}</div>
                  <div class="file-sub">${esc(f.folder || 'Cours Fac')}${f.date ? ` • ${esc(f.date)}` : ''}${f.size ? ` • ${esc(f.size)}` : ''}</div>
                </div>
                <span style="opacity:0.45;">${svgIcon('chevronRight', 16)}</span>
              </button>
            `
              )
              .join('')
          : `<div style="padding:52px 24px;text-align:center;opacity:0.6;font-size:13.5px;">Aucun fichier dans ce dossier.<br/><span style="font-size:12px;opacity:0.75;">Ajoutez des cours et documents depuis l’éditeur.</span></div>`
      }
    </div>
  `;

  container.querySelectorAll('[data-ffolder]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.filesFolder = b.dataset.ffolder;
      renderFilesApp(container, ctx);
    });
  });
  container.querySelectorAll('[data-open-file]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.activeFileId = b.dataset.openFile;
      renderFilesApp(container, ctx);
    });
  });
}

/* ==================== 5. VOICE MEMOS (Dictaphone + media/enregistrements/) ==================== */
function renderVoiceMemosApp(container, ctx) {
  let playingId = null;
  let timer = null;
  let elapsed = 0;

  const allMemos = VOICE_MEMOS;

  const stopPlayback = () => {
    if (timer) clearInterval(timer);
    timer = null;
    playingId = null;
    sound.stopMemoAudio();
    sound.stopCustomAudio();
  };

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Dictaphone</span>
      <span style="font-size:12px;color:#ff453a;">${allMemos.length} mémos</span>
    </div>
    <h1 class="ios-large-title">Enregistrements</h1>
    <div class="app-scroll">
      ${
        allMemos.length
          ? allMemos.map((m) => {
        const bars = Array.from({ length: 28 }, (_, i) => {
          const h = 8 + ((i * 19 + (m.isClue ? 7 : 3)) % 26);
          return `<div class="memo-bar" style="height:${h}px" data-bar-idx="${i}"></div>`;
        }).join('');
        return `
          <div class="memo-item" data-memo-card="${m.id}">
            <div class="memo-head">
              <div>
                <div class="memo-title">${esc(m.title)}</div>
                <div class="memo-sub">${esc(m.date)}${m.location ? ` • ${esc(m.location)}` : ''}</div>
              </div>
              <span class="memo-sub" id="memo-time-${m.id}">0:00 / ${esc(m.durationLabel)}</span>
            </div>
            <div class="memo-wave" id="memo-wave-${m.id}">${bars}</div>
            <div class="memo-controls">
              <button type="button" class="memo-play-btn" data-memo-play="${m.id}" aria-label="Lire">${svgIcon('play', 16)}</button>
              <span style="font-size:12.5px;opacity:0.7;">
                ${m.audioSrc ? 'Audio & transcription' : 'Transcription disponible'}
              </span>
            </div>
            <div class="memo-transcript hidden" id="memo-tr-${m.id}">
              ${m.transcriptSteps
                .map(
                  (s, i) =>
                    `<div class="memo-line ${m.isClue && i >= 2 ? 'clue-highlight' : ''}" data-step-at="${s.at}">${esc(s.text)}</div>`
                )
                .join('')}
            </div>
          </div>
        `;
      }).join('')
          : `<div style="padding:48px 22px;text-align:center;opacity:0.6;font-size:13.5px;">Aucun enregistrement audio.</div>`
      }
    </div>
  `;

  container.querySelectorAll('[data-memo-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.memoPlay;
      const memo = allMemos.find((m) => m.id === id);
      if (!memo) return;

      if (playingId === id) {
        stopPlayback();
        btn.innerHTML = svgIcon('play', 16);
        return;
      }

      stopPlayback();
      container.querySelectorAll('[data-memo-play]').forEach((b) => (b.innerHTML = svgIcon('play', 16)));
      playingId = id;
      elapsed = 0;
      btn.innerHTML = svgIcon('pause', 16);

      const trBox = container.querySelector(`#memo-tr-${id}`);
      const waveBars = container.querySelectorAll(`#memo-wave-${id} .memo-bar`);
      const timeLbl = container.querySelector(`#memo-time-${id}`);
      if (trBox) trBox.classList.remove('hidden');
      if (memo.consequences && memo.consequences.length && ctx.triggerActionConsequences) {
        ctx.triggerActionConsequences(`memo_${memo.id}`, memo.consequences);
      }

      if (memo.audioSrc) {
        sound.playCustomAudio(memo.audioSrc, () => {
          stopPlayback();
          btn.innerHTML = svgIcon('play', 16);
        });
      } else if (memo.isClue) {
        sound.playMemoClue(memo.durationSec);
      } else {
        sound.playTap();
      }

      const tick = () => {
        elapsed += 0.25;
        const pct = Math.min(1, elapsed / memo.durationSec);
        const playedBars = Math.floor(pct * waveBars.length);
        waveBars.forEach((b, idx) => b.classList.toggle('played', idx <= playedBars));
        if (timeLbl) {
          const s = Math.min(memo.durationSec, Math.floor(elapsed));
          timeLbl.textContent = `0:${String(s).padStart(2, '0')} / ${memo.durationLabel}`;
        }
        if (trBox) {
          trBox.querySelectorAll('.memo-line').forEach((line) => {
            const at = parseFloat(line.dataset.stepAt);
            if (elapsed >= at) line.classList.add('active');
          });
        }
        if (memo.clueId && elapsed >= 6.5) {
          ctx.discoverClue(memo.clueId);
        }
        if (!memo.audioSrc && elapsed >= memo.durationSec) {
          stopPlayback();
          btn.innerHTML = svgIcon('play', 16);
        }
      };
      tick();
      timer = setInterval(tick, 250);
    });
  });

  ctx.setAppCleanup(stopPlayback);
}

/* ==================== 6. SURFARI (Googol Search Tabs + Clickable Websites) ==================== */
function renderSafariApp(container, ctx) {
  if (!GOOGOL_TABS.length) {
    container.innerHTML = `
      <div class="ios-nav">
        <span class="ios-nav-title">Surfari</span>
        <span style="font-size:12px;color:var(--ios-text-sec);">0 onglet</span>
      </div>
      <div class="app-scroll" style="padding:48px 22px;text-align:center;">
        <div class="googol-logo" style="margin-bottom:14px;">
          <span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">o</span><span style="color:#ea4335">l</span>
        </div>
        <div style="opacity:0.6;font-size:13.5px;">Aucun onglet ouvert dans l’historique.</div>
      </div>
    `;
    return;
  }
  const activeTabId = ctx.state.safariTabId || GOOGOL_TABS[0].id;
  const tab = GOOGOL_TABS.find((t) => t.id === activeTabId) || GOOGOL_TABS[0];
  const openPageId = ctx.state.safariOpenPageId;
  const openRes = openPageId ? tab.results.find((r) => r.id === openPageId) : null;

  if (openRes) {
    if (openRes.clueId) ctx.discoverClue(openRes.clueId);
    if (openRes.consequences && openRes.consequences.length && ctx.triggerActionConsequences) {
      ctx.triggerActionConsequences(`surfari_page_${openRes.id}`, openRes.consequences);
    }
    const accent =
      openRes.pageTheme === 'news'
        ? '#f59e0b'
        : openRes.pageTheme === 'ticket'
        ? '#8b5cf6'
        : openRes.pageTheme === 'forum'
        ? '#38bdf8'
        : '#10b981';

    container.innerHTML = `
      <div class="ios-nav">
        <button class="ios-back-btn" id="surf-back">‹ Googol</button>
        <span class="ios-nav-title">Surfari</span>
        <span style="width:52px"></span>
      </div>
      <div class="safari-url-bar">${svgIcon('lock', 12)} ${esc(openRes.site.split(' ')[0])}</div>
      <div class="app-scroll">
        <div class="safari-page">
          <div style="font-size:11px;font-weight:800;letter-spacing:0.8px;color:${accent};margin-bottom:6px;">
            ${esc(openRes.pageBrand)}
          </div>
          <h2 style="margin:0 0 6px;font-size:19px;line-height:1.28;">${esc(openRes.pageHeading)}</h2>
          <div style="font-size:11.5px;color:var(--ios-text-sec);padding-bottom:10px;margin-bottom:12px;border-bottom:0.5px solid var(--ios-sep-dark);">
            ${esc(openRes.pageMeta)}
          </div>
          ${openRes.pageBody
            .map(
              (para) =>
                `<p style="font-size:13.8px;line-height:1.55;color:rgba(255,255,255,0.9);margin:0 0 12px;">${esc(para)}</p>`
            )
            .join('')}
        </div>
      </div>
    `;

    container.querySelector('#surf-back')?.addEventListener('click', () => {
      sound.playTap();
      ctx.state.safariOpenPageId = null;
      renderSafariApp(container, ctx);
    });
    return;
  }

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Surfari</span>
      <span style="font-size:12px;color:var(--ios-text-sec);">${GOOGOL_TABS.length} onglets</span>
    </div>
    <div class="safari-tabs-bar">
      ${GOOGOL_TABS.map(
        (t, idx) =>
          `<button class="safari-tab-pill ${t.id === tab.id ? 'active' : ''}" data-stab="${t.id}">${idx + 1}. ${esc(t.shortTitle)}</button>`
      ).join('')}
    </div>
    <div class="safari-url-bar">${svgIcon('lock', 12)} googol.fr/search?q=${encodeURIComponent(tab.query).slice(0, 26)}…</div>
    <div class="app-scroll" style="padding:8px 12px 16px;">
      <div class="googol-logo">
        <span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">o</span><span style="color:#ea4335">l</span>
      </div>
      <div class="googol-searchbox">
        <span>${svgIcon('search', 14)}</span>
        <span>${esc(tab.query)}</span>
      </div>
      <div style="display:flex;gap:14px;font-size:12px;color:#9aa0a6;padding:0 6px 10px;border-bottom:0.5px solid rgba(255,255,255,0.1);margin-bottom:10px;">
        <span style="color:#8ab4f8;font-weight:700;">Tous</span>
        <span>Actualités</span>
        <span>Images</span>
        <span>Cartes</span>
      </div>
      ${tab.results
        .map(
          (r) => `
        <button type="button" class="googol-result" data-open-res="${r.id}">
          <div class="gr-site">${svgIcon('globe', 12)} ${esc(r.site)}</div>
          <div class="gr-title">${esc(r.title)}</div>
          <div class="gr-snip">${esc(r.snippet)}</div>
        </button>
      `
        )
        .join('')}
    </div>
  `;

  container.querySelectorAll('[data-stab]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.safariTabId = b.dataset.stab;
      ctx.state.safariOpenPageId = null;
      renderSafariApp(container, ctx);
    });
  });

  container.querySelectorAll('[data-open-res]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap(1.05);
      ctx.state.safariOpenPageId = b.dataset.openRes;
      renderSafariApp(container, ctx);
    });
  });
}

/* ==================== 7. MAPS (Plans) ==================== */
function renderMapsApp(container, ctx) {
  if (!MAP_PLACES.length) {
    container.innerHTML = `
      <div class="ios-nav">
        <span class="ios-nav-title">Plans</span>
        <span style="font-size:12px;color:#0a84ff;">Historique GPS</span>
      </div>
      <div class="app-scroll" style="padding:48px 22px;text-align:center;opacity:0.6;font-size:13.5px;">
        Aucun lieu enregistré dans l’historique GPS.
      </div>
    `;
    return;
  }
  const selectedId = ctx.state.mapPlaceId || MAP_PLACES[0].id;
  const place = MAP_PLACES.find((p) => p.id === selectedId) || MAP_PLACES[0];
  if (place.clueId) ctx.discoverClue(place.clueId);

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Plans</span>
      <span style="font-size:12px;color:#0a84ff;">Historique GPS</span>
    </div>
    <div class="app-scroll">
      <div class="map-canvas">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;opacity:0.4;">
          <path d="M0 45 L100 42" stroke="#4f6d9a" stroke-width="2.2" fill="none"/>
          <path d="M46 0 L48 100" stroke="#4f6d9a" stroke-width="2.5" fill="none"/>
          <path d="M46 44 L64 32 L74 62" stroke="#ff453a" stroke-width="1.4" stroke-dasharray="2.5 2" fill="none"/>
        </svg>
        ${MAP_PLACES.map(
          (p) => `
          <button class="map-pin" data-place="${p.id}" style="left:${p.x}%;top:${p.y}%;">
            <span class="map-pin-label">${esc(p.name)}</span>
            <span class="map-pin-dot" style="background:${p.color};${p.id === place.id ? 'transform:scale(1.22);' : ''}"></span>
          </button>
        `
        ).join('')}
      </div>
      <div class="map-sheet">
        <div style="font-size:11px;font-weight:700;color:${place.color};text-transform:uppercase;">${esc(place.subtitle)}</div>
        <h3 style="margin:4px 0 6px;font-size:18px;">${esc(place.name)}</h3>
        <p style="margin:0;font-size:13.5px;line-height:1.45;color:rgba(255,255,255,0.82);">${esc(place.desc)}</p>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-place]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.mapPlaceId = b.dataset.place;
      renderMapsApp(container, ctx);
    });
  });
}

/* ==================== 8. CALENDAR ==================== */
function renderCalendarApp(container, ctx) {
  const eventsByDay = {};
  const selectedDay = ctx.state.calDay || 27;
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const evts = eventsByDay[selectedDay] || [];

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#ff453a;">Mai 2026</span>
      <span style="font-size:12px;color:var(--ios-text-sec);">Calendrier</span>
    </div>
    <div class="app-scroll" style="padding:12px 14px;">
      <div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:11px;color:var(--ios-text-sec);margin-bottom:8px;">
        <span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;text-align:center;">
        <span></span><span></span><span></span><span></span>
        ${days
          .map((d) => {
            const has = !!eventsByDay[d];
            const sel = d === selectedDay;
            return `
              <button data-cday="${d}" style="height:36px;border-radius:50%;border:none;cursor:pointer;background:${
                sel ? '#ff453a' : 'transparent'
              };color:#fff;font-size:14px;font-weight:${sel || has ? '700' : '400'};position:relative;">
                ${d}
                ${has ? `<span style="position:absolute;bottom:3px;left:50%;transform:translateX(-50%);width:4px;height:4px;border-radius:50%;background:${sel ? '#fff' : '#0a84ff'};"></span>` : ''}
              </button>
            `;
          })
          .join('')}
      </div>
      <div style="margin-top:18px;">
        <div style="font-size:12px;color:var(--ios-text-sec);margin-bottom:8px;font-weight:700;">ÉVÉNEMENTS DU ${selectedDay} MAI</div>
        ${
          evts.length
            ? evts
                .map(
                  (e) => `
              <div style="background:#1c1c1e;border-left:4px solid ${e.color};border-radius:12px;padding:12px;margin-bottom:8px;">
                <div style="font-size:15px;font-weight:700;">${esc(e.title)}</div>
                <div style="font-size:12.5px;color:var(--ios-text-sec);margin-top:3px;">${esc(e.sub)}</div>
              </div>
            `
                )
                .join('')
            : `<div style="color:var(--ios-text-sec);font-size:13.5px;">Aucun événement prévu ce jour-là.</div>`
        }
      </div>
    </div>
  `;

  container.querySelectorAll('[data-cday]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      ctx.state.calDay = parseInt(b.dataset.cday, 10);
      renderCalendarApp(container, ctx);
    });
  });
}

/* ==================== 9. MUSIC (+ media/musique/) ==================== */
function renderMusicApp(container, ctx) {
  const tracks = MUSIC_TRACKS;
  if (!tracks.length) {
    container.innerHTML = `
      <div class="ios-nav">
        <span class="ios-nav-title" style="color:#fa233b;">Musique</span>
        <span style="font-size:12px;opacity:0.68;">Bibliothèque</span>
      </div>
      <div class="app-scroll" style="padding:52px 22px;text-align:center;opacity:0.6;font-size:13.5px;">
        Aucune musique dans la bibliothèque.
      </div>
    `;
    return;
  }
  const idx = (ctx.state.musicIndex || 0) % tracks.length;
  const track = tracks[idx];
  const playing = ctx.state.musicPlaying;

  const playTrack = (t) => {
    sound.stopMusic();
    sound.stopCustomAudio();
    if (t.audioSrc) {
      sound.playCustomAudio(t.audioSrc, () => {
        ctx.state.musicPlaying = false;
        if (ctx.state.activeApp === 'music') renderMusicApp(container, ctx);
      });
    } else {
      sound.startMusic();
    }
  };

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title" style="color:#fa233b;">Musique</span>
      <span style="font-size:12px;opacity:0.68;">Bibliothèque</span>
    </div>
    <div class="app-scroll" style="padding:14px;">
      <div style="background:${track.color};color:#fff;border-radius:20px;padding:24px 18px;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,0.45);margin-bottom:16px;">
        <div style="margin-bottom:8px;">${svgIcon('music', 42)}</div>
        <div style="font-size:19px;font-weight:800;">${esc(track.title)}</div>
        <div style="font-size:13.5px;opacity:0.85;margin-top:2px;">${esc(track.artist)} — ${esc(track.album)}</div>
        <div style="display:flex;justify-content:center;gap:22px;margin-top:16px;align-items:center;">
          <button type="button" id="mus-prev" style="background:none;border:none;color:#fff;cursor:pointer;" aria-label="Précédent">${svgIcon('prev', 22)}</button>
          <button type="button" id="mus-play" style="width:52px;height:52px;border-radius:50%;border:none;background:#fff;color:#000;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" aria-label="Lecture / Pause">${svgIcon(playing ? 'pause' : 'play', 22)}</button>
          <button type="button" id="mus-next" style="background:none;border:none;color:#fff;cursor:pointer;" aria-label="Suivant">${svgIcon('next', 22)}</button>
        </div>
      </div>
      <div style="font-size:12px;font-weight:700;opacity:0.65;margin-bottom:8px;">À SUIVRE</div>
      ${tracks
        .map(
          (t, i) => `
        <button type="button" class="phone-row" data-track-idx="${i}" style="border-radius:12px;">
          <div>
            <div class="pr-name" style="${i === idx ? 'color:#fa233b;' : ''}">${esc(t.title)}</div>
            <div class="pr-sub">${esc(t.artist)}</div>
          </div>
          <span class="pr-time">${esc(t.duration)}</span>
        </button>
      `
        )
        .join('')}
    </div>
  `;

  container.querySelector('#mus-play')?.addEventListener('click', () => {
    ctx.state.musicPlaying = !ctx.state.musicPlaying;
    if (ctx.state.musicPlaying) playTrack(track);
    else {
      sound.stopMusic();
      sound.stopCustomAudio();
    }
    ctx.syncControlCenterUi();
    renderMusicApp(container, ctx);
  });
  container.querySelector('#mus-prev')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.musicIndex = (idx - 1 + tracks.length) % tracks.length;
    if (ctx.state.musicPlaying) playTrack(tracks[ctx.state.musicIndex]);
    ctx.syncControlCenterUi();
    renderMusicApp(container, ctx);
  });
  container.querySelector('#mus-next')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.musicIndex = (idx + 1) % tracks.length;
    if (ctx.state.musicPlaying) playTrack(tracks[ctx.state.musicIndex]);
    ctx.syncControlCenterUi();
    renderMusicApp(container, ctx);
  });
  container.querySelectorAll('[data-track-idx]').forEach((b) => {
    b.addEventListener('click', () => {
      ctx.state.musicIndex = parseInt(b.dataset.trackIdx, 10);
      ctx.state.musicPlaying = true;
      playTrack(tracks[ctx.state.musicIndex]);
      ctx.syncControlCenterUi();
      renderMusicApp(container, ctx);
    });
  });
}

/* ==================== 10. CLOCK ==================== */
function renderClockApp(container, ctx) {
  const alarms = ctx.state.alarms;
  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Horloge</span>
      <span style="font-size:12px;color:#ff9f0a;">Alarmes</span>
    </div>
    <h1 class="ios-large-title">Alarmes</h1>
    <div class="app-scroll">
      ${alarms
        .map(
          (a, idx) => `
        <div class="settings-row" style="padding:14px 18px;">
          <div>
            <div style="font-size:34px;font-weight:300;line-height:1;">${esc(a.time)}</div>
            <div style="font-size:13px;color:var(--ios-text-sec);margin-top:3px;">${esc(a.label)}</div>
          </div>
          <button class="ios-switch ${a.on ? 'on' : ''}" data-alarm="${idx}"></button>
        </div>
      `
        )
        .join('')}
    </div>
  `;

  container.querySelectorAll('[data-alarm]').forEach((b) => {
    b.addEventListener('click', () => {
      sound.playTap();
      const i = parseInt(b.dataset.alarm, 10);
      alarms[i].on = !alarms[i].on;
      renderClockApp(container, ctx);
    });
  });
}

/* ==================== 11. CALCULATOR (Modern Indigo/Cyan/Emerald — Original Design) ==================== */
function renderCalculatorApp(container) {
  let display = '0';
  let exprText = '';
  let prev = null;
  let op = null;
  let fresh = false;

  const opSymbol = { '+': '+', '-': '−', '*': '×', '/': '÷' };

  const update = () => {
    const el = container.querySelector('#calc-display');
    const ex = container.querySelector('#calc-expr');
    if (el) el.textContent = display.replace('.', ',');
    if (ex) ex.textContent = exprText;
  };

  container.innerHTML = `
    <div class="calc-wrap">
      <div class="calc-expr" id="calc-expr"></div>
      <div class="calc-display" id="calc-display">0</div>
      <div class="calc-grid">
        <button type="button" class="calc-btn fn" data-c="AC">AC</button>
        <button type="button" class="calc-btn fn" data-c="+/-">±</button>
        <button type="button" class="calc-btn fn" data-c="%">%</button>
        <button type="button" class="calc-btn op" data-c="/">÷</button>
        <button type="button" class="calc-btn" data-c="7">7</button>
        <button type="button" class="calc-btn" data-c="8">8</button>
        <button type="button" class="calc-btn" data-c="9">9</button>
        <button type="button" class="calc-btn op" data-c="*">×</button>
        <button type="button" class="calc-btn" data-c="4">4</button>
        <button type="button" class="calc-btn" data-c="5">5</button>
        <button type="button" class="calc-btn" data-c="6">6</button>
        <button type="button" class="calc-btn op" data-c="-">−</button>
        <button type="button" class="calc-btn" data-c="1">1</button>
        <button type="button" class="calc-btn" data-c="2">2</button>
        <button type="button" class="calc-btn" data-c="3">3</button>
        <button type="button" class="calc-btn op" data-c="+">+</button>
        <button type="button" class="calc-btn zero" data-c="0">0</button>
        <button type="button" class="calc-btn" data-c=".">,</button>
        <button type="button" class="calc-btn eq" data-c="=">=</button>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-c]').forEach((b) => {
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      sound.playTap(1.05);
      const val = b.dataset.c;
      if (!isNaN(val) || val === '.') {
        if (fresh || (display === '0' && val !== '.')) {
          display = val === '.' ? '0.' : val;
          fresh = false;
        } else if (!(val === '.' && display.includes('.'))) {
          display += val;
        }
      } else if (val === 'AC') {
        display = '0'; exprText = ''; prev = null; op = null; fresh = false;
      } else if (val === '+/-') {
        display = String(-parseFloat(display));
      } else if (val === '%') {
        display = String(parseFloat(display) / 100);
      } else if (['+', '-', '*', '/'].includes(val)) {
        prev = parseFloat(display);
        op = val;
        exprText = `${display.replace('.', ',')} ${opSymbol[val]}`;
        fresh = true;
      } else if (val === '=' && op && prev !== null) {
        const cur = parseFloat(display);
        exprText = `${String(prev).replace('.', ',')} ${opSymbol[op]} ${display.replace('.', ',')} =`;
        let res = cur;
        if (op === '+') res = prev + cur;
        if (op === '-') res = prev - cur;
        if (op === '*') res = prev * cur;
        if (op === '/') res = cur === 0 ? 'Erreur' : prev / cur;
        display = typeof res === 'number' ? String(Number(res.toFixed(6))) : res;
        prev = null; op = null; fresh = true;
      }
      update();
    });
  });
}

/* ==================== 12. WEATHER (100% SVG) ==================== */
function renderWeatherApp(container) {
  container.innerHTML = `
    <div class="app-scroll" style="background:linear-gradient(180deg,#121c33 0%,#1f3354 60%,#121929 100%);color:#fff;padding:24px 18px;text-align:center;">
      <div style="font-size:24px;font-weight:500;">Quartier du Hangar</div>
      <div style="font-size:74px;font-weight:200;line-height:1.05;margin:4px 0;">11°</div>
      <div style="font-size:16px;color:rgba(255,255,255,0.85);">Pluie fine nocturne</div>
      <div style="font-size:14px;color:rgba(255,255,255,0.68);margin-bottom:22px;">Max. 15°  •  Min. 9°</div>
      <div class="liquid-glass" style="border-radius:18px;padding:14px;text-align:left;margin-bottom:14px;">
        <div style="font-size:11px;font-weight:700;opacity:0.7;margin-bottom:10px;">PRÉVISIONS DE LA NUIT</div>
        <div style="display:flex;justify-content:space-between;text-align:center;font-size:13px;">
          <div><div>Maint.</div><div style="margin:6px 0;">${svgIcon('cloudRain', 20)}</div><strong>11°</strong></div>
          <div><div>01h</div><div style="margin:6px 0;">${svgIcon('cloudRain', 20)}</div><strong>10°</strong></div>
          <div><div>02h</div><div style="margin:6px 0;">${svgIcon('cloud', 20)}</div><strong>10°</strong></div>
          <div><div>03h</div><div style="margin:6px 0;">${svgIcon('cloud', 20)}</div><strong>9°</strong></div>
          <div><div>04h</div><div style="margin:6px 0;">${svgIcon('moon', 20)}</div><strong>9°</strong></div>
        </div>
      </div>
      <div class="liquid-glass" style="border-radius:18px;padding:14px;text-align:left;font-size:13px;line-height:1.5;color:rgba(255,255,255,0.88);">
        <strong>Visibilité réduite :</strong> Brouillard léger près des parkings souterrains et des quais. Chaussée glissante.
      </div>
    </div>
  `;
}

/* ==================== 13. CAMERA ==================== */
function renderCameraApp(container) {
  container.innerHTML = `
    <div style="flex:1;display:flex;flex-direction:column;background:#000;position:relative;">
      <div style="flex:1;position:relative;overflow:hidden;background:radial-gradient(circle at 50% 45%,#1a202c,#050608);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;padding:20px;text-align:center;">
        <div style="width:76px;height:76px;border:1.5px solid rgba(255,214,10,0.65);border-radius:8px;"></div>
        <div style="font-size:12px;color:rgba(255,255,255,0.45);">Vue nocturne — Ruelle près du Hangar</div>
        <div id="cam-flash" style="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity 0.12s ease;"></div>
      </div>
      <div style="padding:18px 20px 14px;background:#000;display:flex;flex-direction:column;align-items:center;gap:14px;">
        <div style="display:flex;gap:18px;font-size:12px;font-weight:700;letter-spacing:0.6px;">
          <span style="opacity:0.45;">VIDÉO</span>
          <span style="color:#ffd60a;">PHOTO</span>
          <span style="opacity:0.45;">PORTRAIT</span>
        </div>
        <button id="cam-shutter" style="width:66px;height:66px;border-radius:50%;border:4px solid #fff;background:#fff;box-shadow:inset 0 0 0 3px #000;cursor:pointer;"></button>
      </div>
    </div>
  `;
  container.querySelector('#cam-shutter')?.addEventListener('click', () => {
    sound.playShutter();
    const fl = container.querySelector('#cam-flash');
    if (fl) {
      fl.style.opacity = '0.9';
      setTimeout(() => (fl.style.opacity = '0'), 110);
    }
  });
}

/* ==================== 14. FLAPPY PATATE (Mini-jeu) ==================== */
function renderFlappyPatateApp(container, ctx) {
  const best = ctx.state.flappyBest ?? 14;
  container.innerHTML = `
    <div class="fp-wrap" id="fp-wrap">
      <canvas class="fp-canvas" id="fp-canvas"></canvas>
      <div class="fp-hud">
        <div class="fp-score" id="fp-score">0</div>
        <div class="fp-best-pill" id="fp-best">Record : ${best}</div>
      </div>
      <div class="fp-overlay" id="fp-overlay">
        <div class="fp-card">
          <div style="font-size:38px;line-height:1;margin-bottom:6px;">🥔🔪</div>
          <h2 id="fp-title">Flappy Patate</h2>
          <p id="fp-desc">Touche l’écran pour faire voler la patate entre les couteaux de cuisine !</p>
          <div class="fp-stats-box">
            <div><small>Score</small><strong id="fp-final-score">0</strong></div>
            <div><small>Record</small><strong id="fp-final-best">${best}</strong></div>
          </div>
          <button class="fp-play-btn" id="fp-play-btn">Jouer</button>
        </div>
      </div>
    </div>
  `;

  const wrap = container.querySelector('#fp-wrap');
  const canvas = container.querySelector('#fp-canvas');
  const c = canvas.getContext('2d');
  const scoreEl = container.querySelector('#fp-score');
  const bestEl = container.querySelector('#fp-best');
  const overlay = container.querySelector('#fp-overlay');
  const titleEl = container.querySelector('#fp-title');
  const descEl = container.querySelector('#fp-desc');
  const finalScoreEl = container.querySelector('#fp-final-score');
  const finalBestEl = container.querySelector('#fp-final-best');
  const playBtn = container.querySelector('#fp-play-btn');

  let W = 360;
  let H = 640;
  const GROUND_H = 74;

  const resize = () => {
    const rect = wrap.getBoundingClientRect();
    W = Math.max(280, Math.floor(rect.width));
    H = Math.max(420, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  let phase = 'ready'; // 'ready' | 'playing' | 'over'
  let rafId = null;
  let score = 0;
  let frame = 0;
  let groundX = 0;

  const potato = { x: 0, y: 0, vy: 0, r: 16 };
  let knives = [];

  const resetRound = () => {
    potato.x = Math.round(W * 0.28);
    potato.y = Math.round((H - GROUND_H) * 0.45);
    potato.vy = 0;
    knives = [];
    score = 0;
    frame = 0;
    scoreEl.textContent = '0';
  };
  resetRound();

  const spawnKnifePair = () => {
    const gap = Math.max(132, Math.min(156, (H - GROUND_H) * 0.26));
    const minTop = 76;
    const maxTop = Math.max(minTop + 40, H - GROUND_H - gap - 76);
    const topH = minTop + Math.random() * (maxTop - minTop);
    knives.push({
      x: W + 44,
      w: 50,
      topH,
      gap,
      passed: false,
    });
  };

  const flap = () => {
    if (phase === 'playing') {
      potato.vy = -6.7;
      sound.playFlap();
    }
  };

  const startGame = () => {
    resetRound();
    phase = 'playing';
    overlay.classList.add('hidden');
    flap();
  };

  const gameOver = () => {
    phase = 'over';
    sound.playSlice();
    if (score > (ctx.state.flappyBest ?? 14)) {
      ctx.state.flappyBest = score;
    }
    const curBest = ctx.state.flappyBest ?? 14;
    bestEl.textContent = `Record : ${curBest}`;
    titleEl.textContent = 'Coupée en frites !';
    descEl.textContent = score >= curBest && score > 0
      ? 'Nouveau record ! Tu as battu le score de Lucas !'
      : 'La patate n’a pas survécu aux couteaux…';
    finalScoreEl.textContent = String(score);
    finalBestEl.textContent = String(curBest);
    playBtn.textContent = 'Rejouer';
    overlay.classList.remove('hidden');
  };

  const drawKnife = (x, y, w, h, pointingDown) => {
    const handleH = Math.min(34, Math.max(18, h * 0.26));
    const bladeH = Math.max(10, h - handleH);

    c.save();
    if (pointingDown) {
      // Dark chef handle at top
      c.fillStyle = '#2b211b';
      c.fillRect(x + w * 0.22, y, w * 0.56, handleH);
      c.fillStyle = '#d4af37';
      c.beginPath();
      c.arc(x + w * 0.5, y + handleH * 0.35, 3, 0, Math.PI * 2);
      c.arc(x + w * 0.5, y + handleH * 0.72, 3, 0, Math.PI * 2);
      c.fill();
      // Bolster
      c.fillStyle = '#94a3b8';
      c.fillRect(x + w * 0.14, y + handleH - 3, w * 0.72, 6);
      // Shiny tapered steel blade pointing down
      const grad = c.createLinearGradient(x, 0, x + w, 0);
      grad.addColorStop(0, '#cbd5e1');
      grad.addColorStop(0.45, '#f8fafc');
      grad.addColorStop(1, '#94a3b8');
      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(x + 4, y + handleH + 3);
      c.lineTo(x + w - 4, y + handleH + 3);
      c.lineTo(x + w - 6, y + handleH + bladeH - 18);
      c.quadraticCurveTo(x + w * 0.65, y + h, x + w * 0.2, y + h);
      c.lineTo(x + 4, y + handleH + bladeH - 4);
      c.closePath();
      c.fill();
      c.strokeStyle = '#475569';
      c.lineWidth = 2;
      c.stroke();
      // Edge gleam
      c.strokeStyle = 'rgba(255,255,255,0.85)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + 11, y + handleH + 8);
      c.lineTo(x + 11, y + h - 10);
      c.stroke();
    } else {
      // Shiny steel blade pointing up
      const bladeTop = y;
      const handleTop = y + bladeH;
      const grad = c.createLinearGradient(x, 0, x + w, 0);
      grad.addColorStop(0, '#cbd5e1');
      grad.addColorStop(0.45, '#f8fafc');
      grad.addColorStop(1, '#94a3b8');
      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(x + w * 0.2, bladeTop);
      c.quadraticCurveTo(x + w * 0.65, bladeTop, x + w - 6, bladeTop + 18);
      c.lineTo(x + w - 4, handleTop - 3);
      c.lineTo(x + 4, handleTop - 3);
      c.lineTo(x + 4, bladeTop + 4);
      c.closePath();
      c.fill();
      c.strokeStyle = '#475569';
      c.lineWidth = 2;
      c.stroke();
      // Edge gleam
      c.strokeStyle = 'rgba(255,255,255,0.85)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + 11, bladeTop + 10);
      c.lineTo(x + 11, handleTop - 8);
      c.stroke();
      // Bolster & dark handle at bottom
      c.fillStyle = '#94a3b8';
      c.fillRect(x + w * 0.14, handleTop - 3, w * 0.72, 6);
      c.fillStyle = '#2b211b';
      c.fillRect(x + w * 0.22, handleTop + 3, w * 0.56, handleH);
      c.fillStyle = '#d4af37';
      c.beginPath();
      c.arc(x + w * 0.5, handleTop + handleH * 0.38, 3, 0, Math.PI * 2);
      c.arc(x + w * 0.5, handleTop + handleH * 0.74, 3, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  };

  const drawPotato = () => {
    const angle = Math.max(-0.5, Math.min(1.05, potato.vy * 0.085));
    c.save();
    c.translate(potato.x, potato.y);
    c.rotate(angle);

    // Potato body
    c.fillStyle = '#c98e4b';
    c.strokeStyle = '#6b4218';
    c.lineWidth = 2.6;
    c.beginPath();
    c.ellipse(0, 0, 21, 16, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Potato speckles
    c.fillStyle = '#9b642a';
    c.beginPath();
    c.arc(-10, -4, 2, 0, Math.PI * 2);
    c.arc(-6, 7, 1.8, 0, Math.PI * 2);
    c.arc(3, 9, 1.5, 0, Math.PI * 2);
    c.fill();

    // Little flapping wing
    const wingY = Math.sin(frame * 0.35) * 3;
    c.fillStyle = '#e7bb7c';
    c.strokeStyle = '#6b4218';
    c.lineWidth = 1.8;
    c.beginPath();
    c.ellipse(-8, 2 + wingY, 7, 4.2, -0.35, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Big expressive eyes
    c.fillStyle = '#fff';
    c.strokeStyle = '#1c1c1e';
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(6, -5, 5, 0, Math.PI * 2);
    c.arc(13.5, -5.5, 4.5, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    c.fillStyle = '#111';
    c.beginPath();
    c.arc(7.5, -5, 2, 0, Math.PI * 2);
    c.arc(15, -5.5, 1.9, 0, Math.PI * 2);
    c.fill();

    // Worried open mouth
    c.fillStyle = '#5a2412';
    c.beginPath();
    c.ellipse(10, 4.5, 3.6, 2.6, 0, 0, Math.PI * 2);
    c.fill();

    c.restore();
  };

  const loop = () => {
    frame += 1;
    // Kitchen sky background
    const sky = c.createLinearGradient(0, 0, 0, H - GROUND_H);
    sky.addColorStop(0, '#3db8c9');
    sky.addColorStop(1, '#a9edf2');
    c.fillStyle = sky;
    c.fillRect(0, 0, W, H - GROUND_H);

    // Subtle drifting clouds
    c.fillStyle = 'rgba(255,255,255,0.45)';
    for (let i = 0; i < 3; i++) {
      const cx = ((i * 150 - frame * 0.35) % (W + 120) + W + 120) % (W + 120) - 60;
      const cy = 70 + i * 55;
      c.beginPath();
      c.arc(cx, cy, 24, 0, Math.PI * 2);
      c.arc(cx + 22, cy - 6, 20, 0, Math.PI * 2);
      c.arc(cx + 42, cy, 18, 0, Math.PI * 2);
      c.fill();
    }

    if (phase === 'playing') {
      potato.vy += 0.34;
      potato.y += potato.vy;
      groundX = (groundX - 2.7) % 36;

      if (frame % 92 === 1) spawnKnifePair();

      for (let i = knives.length - 1; i >= 0; i--) {
        const k = knives[i];
        k.x -= 2.7;

        if (!k.passed && k.x + k.w < potato.x) {
          k.passed = true;
          score += 1;
          scoreEl.textContent = String(score);
          sound.playScore();
        }

        // Collision check (slightly forgiving radius)
        const hitR = 13;
        const inX = potato.x + hitR > k.x + 6 && potato.x - hitR < k.x + k.w - 6;
        if (inX && (potato.y - hitR < k.topH || potato.y + hitR > k.topH + k.gap)) {
          gameOver();
        }

        if (k.x + k.w < -20) knives.splice(i, 1);
      }

      if (potato.y + 14 >= H - GROUND_H || potato.y - 14 <= 0) {
        potato.y = Math.min(H - GROUND_H - 14, Math.max(14, potato.y));
        gameOver();
      }
    } else if (phase === 'ready') {
      potato.y = (H - GROUND_H) * 0.46 + Math.sin(frame * 0.08) * 7;
      groundX = (groundX - 1.4) % 36;
    }

    // Draw knife pairs
    knives.forEach((k) => {
      drawKnife(k.x, 0, k.w, k.topH, true);
      const bottomY = k.topH + k.gap;
      drawKnife(k.x, bottomY, k.w, H - GROUND_H - bottomY, false);
    });

    // Draw wooden cutting-board counter ground
    c.fillStyle = '#c89b62';
    c.fillRect(0, H - GROUND_H, W, GROUND_H);
    c.fillStyle = '#9c6e3b';
    c.fillRect(0, H - GROUND_H, W, 8);
    c.fillStyle = 'rgba(92,56,22,0.22)';
    for (let gx = groundX; gx < W + 36; gx += 36) {
      c.fillRect(gx, H - GROUND_H + 14, 18, 5);
      c.fillRect(gx + 10, H - GROUND_H + 34, 22, 5);
    }

    drawPotato();
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  const onPointerDown = (e) => {
    if (e.target.closest('button')) return;
    flap();
  };
  const onKeyDown = (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
      e.preventDefault();
      if (phase === 'playing') flap();
      else startGame();
    }
  };

  wrap.addEventListener('pointerdown', onPointerDown);
  playBtn.addEventListener('click', startGame);
  window.addEventListener('keydown', onKeyDown);

  ctx.setAppCleanup(() => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
  });
}

/* ==================== 15. PATATE BOCAL (TikTok Potato Merge + Voices) ==================== */
const PATATE_TIERS = [
  { name: 'La Patate Pas Douce', r: 15, pts: 2, color: '#e8a245', stroke: '#87490a' },
  { name: 'La Patate Artiner', r: 20, pts: 4, color: '#f3a435', stroke: '#8f4d06' },
  { name: 'La Super Patate', r: 25, pts: 8, color: '#f2b13c', stroke: '#8e4e08' },
  { name: 'La Patate de Monsieur Patate', r: 31, pts: 16, color: '#d48d46', stroke: '#7c4412' },
  { name: 'La Pas Patate', r: 37, pts: 32, color: '#ef3340', stroke: '#8b1019' },
  { name: 'La Patate Dans Ta Gueule', r: 44, pts: 64, color: '#e88b2e', stroke: '#7a250a' },
  { name: 'La Patate qui en réalité était une frite depuis le début', r: 51, pts: 128, color: '#f6c343', stroke: '#9a6006' },
  { name: 'LA GIGA PATATE ENORMISSIIIIIME', r: 60, pts: 256, color: '#ffd24c', stroke: '#b86b00' },
];

function drawBocalPotato(c, tier, r, animT = 0) {
  const def = PATATE_TIERS[tier] || PATATE_TIERS[0];
  c.save();

  // Flowing red superhero cape behind Tier 2 (La Super Patate)
  if (tier === 2) {
    c.fillStyle = '#dc2626';
    c.beginPath();
    c.moveTo(-r * 0.72, -r * 0.2);
    c.quadraticCurveTo(-r * 1.25, r * 0.25, -r * 0.92, r * 0.95);
    c.lineTo(r * 0.85, r * 0.95);
    c.quadraticCurveTo(r * 1.15, r * 0.25, r * 0.72, -r * 0.2);
    c.closePath();
    c.fill();
  }

  // Pink side ears behind Tier 3 (La Patate de Monsieur Patate)
  if (tier === 3) {
    c.fillStyle = '#f9a8d4';
    c.strokeStyle = '#be185d';
    c.lineWidth = 1.6;
    c.beginPath();
    c.ellipse(-r * 0.96, 0, r * 0.22, r * 0.28, -0.2, 0, Math.PI * 2);
    c.ellipse(r * 0.96, 0, r * 0.22, r * 0.28, 0.2, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  }

  // Cosmic golden glow for final tier (LA GIGA PATATE ENORMISSIIIIIME)
  if (tier === 7) {
    c.shadowColor = '#ffe066';
    c.shadowBlur = 22;
  }

  // Body shape: Tier 4 ("La Pas Patate") is a shiny round RED TOMATO pretending to be a potato!
  const grad = c.createRadialGradient(-r * 0.28, -r * 0.28, r * 0.15, 0, 0, r * 1.12);
  if (tier === 4) {
    grad.addColorStop(0, '#ff8086');
    grad.addColorStop(0.55, '#ef233c');
    grad.addColorStop(1, '#990f1d');
  } else {
    grad.addColorStop(0, tier === 7 ? '#fff5ad' : '#ffd278');
    grad.addColorStop(0.55, def.color);
    grad.addColorStop(1, def.stroke);
  }

  c.fillStyle = grad;
  c.strokeStyle = def.stroke;
  c.lineWidth = Math.max(1.5, r * 0.065);
  c.beginPath();
  if (tier === 4) {
    c.ellipse(0, r * 0.04, r * 0.98, r * 0.9, 0, 0, Math.PI * 2);
  } else {
    const bumps = 14;
    for (let i = 0; i <= bumps; i++) {
      const a = (i / bumps) * Math.PI * 2;
      const wobble = 1 + 0.065 * Math.sin(a * 3 + tier * 1.7) + 0.045 * Math.cos(a * 2 - tier);
      const px = Math.cos(a) * r * wobble;
      const py = Math.sin(a) * r * (0.94 * wobble);
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
  }
  c.closePath();
  c.fill();
  c.shadowBlur = 0;
  c.stroke();

  // Potato speckles (not on the tomato impostor!)
  if (tier !== 4) {
    c.fillStyle = 'rgba(128, 62, 10, 0.32)';
    [
      [-0.52, 0.28, 0.11],
      [0.54, 0.34, 0.09],
      [-0.44, -0.42, 0.08],
      [0.48, -0.35, 0.09],
    ].forEach(([sx, sy, sr]) => {
      c.beginPath();
      c.arc(sx * r, sy * r, sr * r, 0, Math.PI * 2);
      c.fill();
    });
  }

  const eyeY = -r * 0.08;
  const eyeDX = r * 0.27;

  if (tier === 0) {
    // 0: La Patate Pas Douce (tiny grumpy frowning potato with furrowed brows!)
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-eyeDX, eyeY + r * 0.04, r * 0.17, 0, Math.PI * 2);
    c.arc(eyeDX, eyeY + r * 0.04, r * 0.17, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#18181b';
    c.beginPath();
    c.arc(-eyeDX + r * 0.03, eyeY + r * 0.04, r * 0.09, 0, Math.PI * 2);
    c.arc(eyeDX - r * 0.03, eyeY + r * 0.04, r * 0.09, 0, Math.PI * 2);
    c.fill();
    // Grumpy V eyebrows
    c.strokeStyle = '#3b1905';
    c.lineWidth = Math.max(1.8, r * 0.11);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-eyeDX - r * 0.16, eyeY - r * 0.18);
    c.lineTo(-r * 0.04, eyeY - r * 0.04);
    c.moveTo(eyeDX + r * 0.16, eyeY - r * 0.18);
    c.lineTo(r * 0.04, eyeY - r * 0.04);
    c.stroke();
    // Grumpy frown
    c.beginPath();
    c.arc(0, r * 0.42, r * 0.18, 1.15 * Math.PI, 1.85 * Math.PI);
    c.stroke();
  } else if (tier === 1) {
    // 1: La Patate Artiner (goofy tongue + melting butter pat on head!)
    c.fillStyle = '#fff59d';
    c.strokeStyle = '#c9a227';
    c.lineWidth = 1.2;
    c.fillRect(-r * 0.24, -r * 0.96, r * 0.48, r * 0.34);
    c.strokeRect(-r * 0.24, -r * 0.96, r * 0.48, r * 0.34);

    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-eyeDX, eyeY, r * 0.18, 0, Math.PI * 2);
    c.arc(eyeDX, eyeY, r * 0.18, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX + r * 0.04, eyeY, r * 0.09, 0, Math.PI * 2);
    c.arc(eyeDX - r * 0.04, eyeY, r * 0.09, 0, Math.PI * 2);
    c.fill();
    // Sticking-out red tongue
    c.fillStyle = '#ff3b5c';
    c.beginPath();
    c.ellipse(r * 0.08, r * 0.34, r * 0.16, r * 0.22, 0.18, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#5a1a10';
    c.lineWidth = Math.max(1.4, r * 0.07);
    c.beginPath();
    c.moveTo(-r * 0.26, r * 0.2);
    c.quadraticCurveTo(0, r * 0.3, r * 0.26, r * 0.18);
    c.stroke();
  } else if (tier === 2) {
    // 2: La Super Patate (blue superhero domino mask + heroic smile + golden badge!)
    c.fillStyle = '#1d4ed8';
    c.beginPath();
    c.roundRect(-r * 0.72, eyeY - r * 0.2, r * 1.44, r * 0.38, r * 0.16);
    c.fill();

    c.fillStyle = '#fff';
    c.beginPath();
    c.ellipse(-eyeDX, eyeY, r * 0.18, r * 0.13, -0.12, 0, Math.PI * 2);
    c.ellipse(eyeDX, eyeY, r * 0.18, r * 0.13, 0.12, 0, Math.PI * 2);
    c.fill();

    // Heroic bright white smile
    c.fillStyle = '#fff';
    c.strokeStyle = '#4a1d06';
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(0, r * 0.22, r * 0.26, 0.08 * Math.PI, 0.92 * Math.PI);
    c.closePath();
    c.fill();
    c.stroke();

    // Mini diamond "P" crest on belly
    c.fillStyle = '#facc15';
    c.strokeStyle = '#dc2626';
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(0, r * 0.54);
    c.lineTo(r * 0.2, r * 0.7);
    c.lineTo(0, r * 0.86);
    c.lineTo(-r * 0.2, r * 0.7);
    c.closePath();
    c.fill();
    c.stroke();
  } else if (tier === 3) {
    // 3: La Patate de Monsieur Patate (black bowler hat, big pink nose, huge brown mustache!)
    // Bowler hat
    c.fillStyle = '#18181b';
    c.beginPath();
    c.arc(0, -r * 0.62, r * 0.52, Math.PI, 0);
    c.fill();
    c.fillRect(-r * 0.76, -r * 0.68, r * 1.52, r * 0.16);
    c.fillStyle = '#ef4444';
    c.fillRect(-r * 0.5, -r * 0.74, r * 1.0, r * 0.08);

    // Classic Mr. Potato eyes
    c.fillStyle = '#fff';
    c.strokeStyle = '#111';
    c.lineWidth = 1.4;
    c.beginPath();
    c.ellipse(-eyeDX * 0.9, eyeY - r * 0.04, r * 0.18, r * 0.22, 0, 0, Math.PI * 2);
    c.ellipse(eyeDX * 0.9, eyeY - r * 0.04, r * 0.18, r * 0.22, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX * 0.9, eyeY - r * 0.02, r * 0.08, 0, Math.PI * 2);
    c.arc(eyeDX * 0.9, eyeY - r * 0.02, r * 0.08, 0, Math.PI * 2);
    c.fill();

    // Huge brown bushy mustache
    c.fillStyle = '#4a2511';
    c.beginPath();
    c.ellipse(-r * 0.24, r * 0.34, r * 0.3, r * 0.16, -0.25, 0, Math.PI * 2);
    c.ellipse(r * 0.24, r * 0.34, r * 0.3, r * 0.16, 0.25, 0, Math.PI * 2);
    c.fill();

    // Iconic big bulbous pink-red nose on top of mustache
    c.fillStyle = '#fb7185';
    c.strokeStyle = '#9f1239';
    c.lineWidth = 1.5;
    c.beginPath();
    c.ellipse(0, r * 0.16, r * 0.24, r * 0.18, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  } else if (tier === 4) {
    // 4: La Pas Patate (a bright RED TOMATO with green leafy stem & guilty sideways eyes!)
    c.fillStyle = '#22c55e';
    c.strokeStyle = '#14532d';
    c.lineWidth = 1.4;
    for (let i = -2; i <= 2; i++) {
      c.save();
      c.translate(0, -r * 0.78);
      c.rotate(i * 0.45);
      c.beginPath();
      c.ellipse(0, -r * 0.14, r * 0.1, r * 0.28, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.restore();
    }
    // Guilty side-eye pupils + nervous sweat drop
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-eyeDX, eyeY, r * 0.2, 0, Math.PI * 2);
    c.arc(eyeDX, eyeY, r * 0.2, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX + r * 0.08, eyeY, r * 0.09, 0, Math.PI * 2);
    c.arc(eyeDX + r * 0.08, eyeY, r * 0.09, 0, Math.PI * 2);
    c.fill();
    // Sweat drop
    c.fillStyle = '#38bdf8';
    c.beginPath();
    c.moveTo(r * 0.58, -r * 0.38);
    c.quadraticCurveTo(r * 0.72, -r * 0.1, r * 0.58, -r * 0.08);
    c.quadraticCurveTo(r * 0.44, -r * 0.1, r * 0.58, -r * 0.38);
    c.fill();
    // Awkward straight nervous mouth
    c.strokeStyle = '#450a0a';
    c.lineWidth = Math.max(2, r * 0.065);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-r * 0.22, r * 0.32);
    c.lineTo(r * 0.22, r * 0.28);
    c.stroke();
  } else if (tier === 5) {
    // 5: La Patate Dans Ta Gueule (red martial headband + furious eyebrows + gritted teeth!)
    c.fillStyle = '#dc2626';
    c.fillRect(-r * 0.88, -r * 0.56, r * 1.76, r * 0.24);
    c.beginPath();
    c.moveTo(r * 0.82, -r * 0.44);
    c.lineTo(r * 1.15, -r * 0.62);
    c.lineTo(r * 1.05, -r * 0.28);
    c.closePath();
    c.fill();

    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-eyeDX, eyeY + r * 0.05, r * 0.17, 0, Math.PI * 2);
    c.arc(eyeDX, eyeY + r * 0.05, r * 0.17, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX + r * 0.03, eyeY + r * 0.05, r * 0.08, 0, Math.PI * 2);
    c.arc(eyeDX - r * 0.03, eyeY + r * 0.05, r * 0.08, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = '#1c1917';
    c.lineWidth = Math.max(2.6, r * 0.09);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-eyeDX - r * 0.2, eyeY - r * 0.18);
    c.lineTo(-r * 0.05, eyeY - r * 0.02);
    c.moveTo(eyeDX + r * 0.2, eyeY - r * 0.18);
    c.lineTo(r * 0.05, eyeY - r * 0.02);
    c.stroke();

    c.fillStyle = '#fff';
    c.strokeStyle = '#29150c';
    c.lineWidth = 1.6;
    c.beginPath();
    c.roundRect(-r * 0.3, r * 0.22, r * 0.6, r * 0.22, 4);
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(-r * 0.1, r * 0.22); c.lineTo(-r * 0.1, r * 0.44);
    c.moveTo(r * 0.1, r * 0.22); c.lineTo(r * 0.1, r * 0.44);
    c.stroke();
  } else if (tier === 6) {
    // 6: La Patate qui en réalité était une frite depuis le début!
    // Golden crispy French fries bursting out of a ripped red fry-carton top!
    const fries = [
      [-0.42, -1.06, -0.18],
      [-0.14, -1.16, -0.05],
      [0.14, -1.14, 0.08],
      [0.42, -1.02, 0.22],
    ];
    fries.forEach(([fx, fy, rot]) => {
      c.save();
      c.translate(fx * r, -r * 0.38);
      c.rotate(rot);
      c.fillStyle = '#fde047';
      c.strokeStyle = '#ca8a04';
      c.lineWidth = 1.5;
      c.beginPath();
      c.roundRect(-r * 0.11, fy * r + r * 0.38, r * 0.22, r * 0.66, 3);
      c.fill();
      c.stroke();
      c.restore();
    });

    // Red Mc-style fry carton collar wrapping the upper potato disguise
    c.fillStyle = '#dc2626';
    c.strokeStyle = '#7f1d1d';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-r * 0.72, -r * 0.56);
    c.quadraticCurveTo(0, -r * 0.32, r * 0.72, -r * 0.56);
    c.lineTo(r * 0.6, -r * 0.18);
    c.quadraticCurveTo(0, -r * 0.02, -r * 0.6, -r * 0.18);
    c.closePath();
    c.fill();
    c.stroke();

    // Shocked plot-twist O_O eyes + open gasp mouth
    c.fillStyle = '#fff';
    c.strokeStyle = '#111';
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(-eyeDX, r * 0.08, r * 0.2, 0, Math.PI * 2);
    c.arc(eyeDX, r * 0.08, r * 0.2, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.fillStyle = '#111';
    c.beginPath();
    c.arc(-eyeDX, r * 0.08, r * 0.07, 0, Math.PI * 2);
    c.arc(eyeDX, r * 0.08, r * 0.07, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#5a1a10';
    c.beginPath();
    c.ellipse(0, r * 0.44, r * 0.16, r * 0.2, 0, 0, Math.PI * 2);
    c.fill();
  } else {
    // 7: LA GIGA PATATE ENORMISSIIIIIME (giant golden king crown + cool shades + rainbow energy!)
    c.fillStyle = '#ffd700';
    c.strokeStyle = '#a16207';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-r * 0.54, -r * 0.64);
    c.lineTo(-r * 0.64, -r * 1.18);
    c.lineTo(-r * 0.22, -r * 0.88);
    c.lineTo(0, -r * 1.28);
    c.lineTo(r * 0.22, -r * 0.88);
    c.lineTo(r * 0.64, -r * 1.18);
    c.lineTo(r * 0.54, -r * 0.64);
    c.closePath();
    c.fill();
    c.stroke();

    // Cool sunglasses
    c.fillStyle = '#09090b';
    c.fillRect(-r * 0.62, eyeY - r * 0.15, r * 0.52, r * 0.3);
    c.fillRect(r * 0.1, eyeY - r * 0.15, r * 0.52, r * 0.3);
    c.fillRect(-r * 0.12, eyeY - r * 0.08, r * 0.24, r * 0.08);
    c.strokeStyle = 'rgba(255,255,255,0.65)';
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-r * 0.52, eyeY + r * 0.07); c.lineTo(-r * 0.32, eyeY - r * 0.08);
    c.moveTo(r * 0.2, eyeY + r * 0.07); c.lineTo(r * 0.4, eyeY - r * 0.08);
    c.stroke();

    // Confident mega grin
    c.fillStyle = '#fff';
    c.strokeStyle = '#4a1d06';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(0, r * 0.18, r * 0.34, 0.1 * Math.PI, 0.9 * Math.PI);
    c.closePath();
    c.fill();
    c.stroke();

    // Orbiting twin golden stars
    for (let k = 0; k < 2; k++) {
      const sa = animT * 0.055 + k * Math.PI;
      c.fillStyle = k === 0 ? '#fff59d' : '#00f0ff';
      c.beginPath();
      c.arc(Math.cos(sa) * r * 1.06, Math.sin(sa) * r * 1.06, 4.2, 0, Math.PI * 2);
      c.fill();
    }
  }

  c.restore();
}

function renderPatateBocalApp(container, ctx) {
  const best = ctx.state.patateBocalBest ?? 124;

  container.innerHTML = `
    <div class="pb-wrap" id="pb-wrap">
      <div class="pb-topbar">
        <span class="pb-pill" id="pb-best-pill">Record : ${best}</span>
        <button class="pb-reset-btn" id="pb-reset-btn" title="Recommencer">↺</button>
      </div>
      <div class="pb-announce" id="pb-announce"></div>
      <div class="pb-canvas-wrap" id="pb-canvas-wrap">
        <canvas class="pb-canvas" id="pb-canvas"></canvas>
      </div>
      <div class="pb-bottom">
        <div class="pb-score-line">SCORE: <span id="pb-score">0</span></div>
        <div class="pb-evo-bar" id="pb-evo-bar"></div>
      </div>
      <div class="pb-gameover hidden" id="pb-gameover">
        <div class="pb-gameover-card">
          <h2>Bocal débordé ! 🥔</h2>
          <p id="pb-go-text">Score final : 0</p>
          <button class="fp-play-btn" id="pb-retry-btn">Rejouer</button>
        </div>
      </div>
    </div>
  `;

  const wrap = container.querySelector('#pb-wrap');
  const canvasWrap = container.querySelector('#pb-canvas-wrap');
  const canvas = container.querySelector('#pb-canvas');
  const c = canvas.getContext('2d');
  const scoreEl = container.querySelector('#pb-score');
  const bestPill = container.querySelector('#pb-best-pill');
  const announceEl = container.querySelector('#pb-announce');
  const evoBar = container.querySelector('#pb-evo-bar');
  const goOverlay = container.querySelector('#pb-gameover');
  const goText = container.querySelector('#pb-go-text');
  const retryBtn = container.querySelector('#pb-retry-btn');
  const resetBtn = container.querySelector('#pb-reset-btn');

  let W = 360;
  let H = 560;
  let cx = 180;
  let cy = 360;
  let jarR = 148;
  let neckHalfW = 54;
  let neckBottomY = 222;
  let neckTopY = 24;
  let dangerY = 120;

  const resize = () => {
    const rect = canvasWrap.getBoundingClientRect();
    W = Math.max(280, Math.floor(rect.width));
    H = Math.max(380, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    cx = W / 2;
    jarR = Math.min(W * 0.43, H * 0.34);
    cy = H - jarR - 14;
    neckHalfW = jarR * 0.37;
    neckBottomY = cy - Math.sqrt(Math.max(1, jarR * jarR - neckHalfW * neckHalfW));
    neckTopY = 8;
    dangerY = neckBottomY - 34;
  };
  resize();

  let bodies = [];
  let particles = [];
  let rings = [];
  let unlocked = new Set([0]);
  let score = 0;
  let aimX = cx;
  let nextTier = 0;
  let dropCooldown = 0;
  let frame = 0;
  let shakeMag = 0;
  let dangerFrames = 0;
  let isOver = false;
  let announceTimer = null;
  let firstDropDone = false;
  let rafId = null;

  const showAnnouncement = (text, isNew = false) => {
    clearTimeout(announceTimer);
    announceEl.textContent = isNew ? `NOUVEAU : ${text}` : text;
    announceEl.classList.remove('show');
    void announceEl.offsetWidth;
    announceEl.classList.add('show');
    announceTimer = setTimeout(() => {
      announceEl.classList.remove('show');
    }, 2200);
  };

  const renderEvoBar = () => {
    evoBar.innerHTML = '';
    PATATE_TIERS.forEach((t, idx) => {
      const slot = document.createElement('div');
      slot.className = `pb-evo-slot ${unlocked.has(idx) ? 'unlocked' : ''}`;
      slot.title = unlocked.has(idx) ? `${t.name} (cliquer pour écouter la voix)` : 'Patate mystère';
      if (unlocked.has(idx)) {
        slot.style.cursor = 'pointer';
        const mini = document.createElement('canvas');
        mini.width = 60;
        mini.height = 60;
        const mc = mini.getContext('2d');
        mc.translate(30, 32);
        drawBocalPotato(mc, idx, 21, 0);
        slot.appendChild(mini);
        slot.addEventListener('click', (e) => {
          e.stopPropagation();
          sound.playPatateVoice(idx, true);
          showAnnouncement(t.name, false);
        });
      } else {
        slot.textContent = '?';
      }
      evoBar.appendChild(slot);
    });
  };

  const resetGame = () => {
    bodies = [];
    particles = [];
    rings = [];
    unlocked = new Set([0]);
    score = 0;
    nextTier = 0;
    aimX = cx;
    dropCooldown = 0;
    dangerFrames = 0;
    shakeMag = 0;
    isOver = false;
    firstDropDone = false;
    scoreEl.textContent = '0';
    goOverlay.classList.add('hidden');
    announceEl.classList.remove('show');
    renderEvoBar();
  };
  resetGame();

  const pickNextTier = () => {
    const maxDrop = unlocked.size >= 4 ? 3 : unlocked.size >= 2 ? 2 : 1;
    const r = Math.random();
    if (maxDrop === 1) return r < 0.72 ? 0 : 1;
    if (maxDrop === 2) return r < 0.5 ? 0 : r < 0.85 ? 1 : 2;
    return r < 0.42 ? 0 : r < 0.72 ? 1 : r < 0.92 ? 2 : 3;
  };

  const spawnBurst = (x, y, color, count = 16) => {
    rings.push({ x, y, r: 8, maxR: 58, alpha: 0.9, color });
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 1.8 + Math.random() * 3.8;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 1.2,
        r: 2.5 + Math.random() * 3.5,
        life: 1,
        color: ['#00f0ff', '#39ff14', '#ffe600', '#ff2a85', color][i % 5],
      });
    }
  };

  const clampAimX = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    const localX = clientX - rect.left;
    const pr = PATATE_TIERS[nextTier].r;
    const minX = cx - neckHalfW + pr + 4;
    const maxX = cx + neckHalfW - pr - 4;
    aimX = Math.max(minX, Math.min(maxX, localX));
  };

  const dropPotato = () => {
    if (isOver || dropCooldown > 0) return;
    sound.ensureContext();
    const tier = nextTier;
    const pr = PATATE_TIERS[tier].r;
    const minX = cx - neckHalfW + pr + 4;
    const maxX = cx + neckHalfW - pr - 4;
    const spawnX = Math.max(minX, Math.min(maxX, aimX)) + (Math.random() - 0.5) * 1.5;

    bodies.push({
      id: Date.now() + Math.random(),
      tier,
      r: pr,
      x: spawnX,
      y: Math.max(neckTopY + pr + 10, neckBottomY - 62),
      vx: (Math.random() - 0.5) * 0.4,
      vy: 1.2,
      angle: (Math.random() - 0.5) * 0.3,
      omega: (Math.random() - 0.5) * 0.04,
      age: 0,
      scale: 1,
    });

    sound.playPatateDrop();
    if (!firstDropDone) {
      firstDropDone = true;
      sound.playPatateVoice(0);
      showAnnouncement(PATATE_TIERS[0].name, true);
    }

    dropCooldown = 24;
    nextTier = pickNextTier();
  };

  const stepPhysics = () => {
    const substeps = 5;
    const gravity = 0.42 / substeps;
    const lipLeftX = cx - neckHalfW;
    const lipRightX = cx + neckHalfW;
    const lipY = neckBottomY;
    const maxBounceSpeed = 8.6;
    const minWallBounce = 3.8;

    for (let s = 0; s < substeps; s++) {
      // Integrate motion (zero damping so potatoes bounce infinitely around the jar!)
      for (const b of bodies) {
        b.vy += gravity * 0.45;
        b.x += b.vx / substeps;
        b.y += b.vy / substeps;
        b.angle += b.omega / substeps;
        // Mark potato as inside circular jar once it drops past the neck lip
        if (!b.enteredJar && b.y > lipY + b.r * 0.65) {
          b.enteredJar = true;
          if (Math.abs(b.vx) < 1.2) {
            b.vx += (Math.random() < 0.5 ? -1 : 1) * (1.8 + Math.random() * 1.6);
          }
        }
        // Keep velocity bounded so infinite bouncing stays lively & readable
        const spd = Math.hypot(b.vx, b.vy);
        if (spd > maxBounceSpeed) {
          b.vx = (b.vx / spd) * maxBounceSpeed;
          b.vy = (b.vy / spd) * maxBounceSpeed;
        }
      }

      // Jar & Neck boundary collisions — INFINITE ELASTIC BOUNCE OFF EVERY WALL!
      for (const b of bodies) {
        if (!b.enteredJar && b.y < lipY) {
          // Inside neck: elastic bounce off vertical white walls
          if (b.x - b.r < lipLeftX) {
            b.x = lipLeftX + b.r;
            if (b.vx < 0) b.vx = Math.max(-b.vx, 2.2);
          }
          if (b.x + b.r > lipRightX) {
            b.x = lipRightX - b.r;
            if (b.vx > 0) b.vx = -Math.max(b.vx, 2.2);
          }
        } else {
          // Inside round rainbow jar: once inside, bounce off ALL 360° of the jar wall infinitely!
          const dx = b.x - cx;
          const dy = b.y - cy;
          const dist = Math.hypot(dx, dy);
          const maxDist = jarR - b.r - 2;
          if (dist > maxDist && dist > 0.001) {
            const inOpening = !b.enteredJar && b.y < cy && Math.abs(dx) < neckHalfW - b.r * 0.35;
            if (!inOpening) {
              const nx = dx / dist;
              const ny = dy / dist;
              b.x = cx + nx * maxDist;
              b.y = cy + ny * maxDist;
              const vn = b.vx * nx + b.vy * ny;
              if (vn > 0) {
                if (vn > 3.6 && s === 0 && Math.random() < 0.35) sound.playPatateBounce(vn);
                const bounceVn = Math.max(vn, minWallBounce);
                b.vx -= (vn + bounceVn) * nx;
                b.vy -= (vn + bounceVn) * ny;
                // Keep a little tangential energy so it never bounces straight up-down forever in one spot
                const tx = -ny;
                const ty = nx;
                const vt = b.vx * tx + b.vy * ty;
                if (Math.abs(vt) < 1.1) {
                  const kick = (Math.random() < 0.5 ? -1 : 1) * 1.4;
                  b.vx += tx * kick;
                  b.vy += ty * kick;
                }
                b.omega = Math.max(-0.18, Math.min(0.18, b.omega + (b.vx * ny - b.vy * nx) * 0.005));
              }
            }
          }
        }

        // Smooth elastic collision with the 2 lip corners while entering
        if (!b.enteredJar) {
          [lipLeftX, lipRightX].forEach((lx) => {
            const dx = b.x - lx;
            const dy = b.y - lipY;
            const dist = Math.hypot(dx, dy);
            if (dist < b.r + 2 && dist > 0.001) {
              const nx = dx / dist;
              const ny = dy / dist;
              b.x = lx + nx * (b.r + 2);
              b.y = lipY + ny * (b.r + 2);
              const vn = b.vx * nx + b.vy * ny;
              if (vn < 0) {
                b.vx -= 1.85 * vn * nx;
                b.vy -= 1.85 * vn * ny;
              }
            }
          });
        }
      }

      // Circle-circle collisions & merges
      const toRemove = new Set();
      const toAdd = [];

      for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i];
        if (toRemove.has(a.id)) continue;
        for (let j = i + 1; j < bodies.length; j++) {
          const b = bodies[j];
          if (toRemove.has(b.id)) continue;

          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          const minDist = a.r + b.r;

          if (dist < minDist) {
            // Merge if same tier and below max tier!
            if (a.tier === b.tier && a.tier < PATATE_TIERS.length - 1) {
              toRemove.add(a.id);
              toRemove.add(b.id);
              const newTier = a.tier + 1;
              const def = PATATE_TIERS[newTier];
              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2;
              toAdd.push({
                id: Date.now() + Math.random(),
                tier: newTier,
                r: def.r,
                x: mx,
                y: my,
                vx: (a.vx + b.vx) * 0.55 + (Math.random() - 0.5) * 3.5,
                vy: Math.min((a.vy + b.vy) * 0.55, -3.6),
                angle: 0,
                omega: (Math.random() - 0.5) * 0.1,
                age: 0,
                scale: 0.45,
                enteredJar: true,
              });

              score += def.pts;
              scoreEl.textContent = String(score);
              if (score > (ctx.state.patateBocalBest ?? 124)) {
                ctx.state.patateBocalBest = score;
                bestPill.textContent = `Record : ${score}`;
              }

              const isNew = !unlocked.has(newTier);
              if (isNew) {
                unlocked.add(newTier);
                renderEvoBar();
              }

              shakeMag = Math.min(10, 3 + newTier * 1.1);
              spawnBurst(mx, my, def.color, 12 + newTier * 3);
              sound.playPatateMerge(newTier);
              const voicePlayed = sound.playPatateVoice(newTier, false);
              if (voicePlayed || isNew) {
                showAnnouncement(def.name, isNew);
              }
              break;
            }

            // Solid elastic collision
            const safeDist = dist || 0.01;
            const nx = dx / safeDist;
            const ny = dy / safeDist;
            const overlap = minDist - safeDist;
            const totalMass = a.r * a.r + b.r * b.r;
            const ratioA = (b.r * b.r) / totalMass;
            const ratioB = (a.r * a.r) / totalMass;

            a.x -= nx * overlap * ratioA;
            a.y -= ny * overlap * ratioA;
            b.x += nx * overlap * ratioB;
            b.y += ny * overlap * ratioB;

            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const vn = rvx * nx + rvy * ny;
            if (vn < 0) {
              if (-vn > 3.5 && s === 0 && Math.random() < 0.4) sound.playPatateBounce(-vn);
              const restitution = 0.96;
              const imp = -(1 + restitution) * vn;
              a.vx -= imp * ratioA * nx;
              a.vy -= imp * ratioA * ny;
              b.vx += imp * ratioB * nx;
              b.vy += imp * ratioB * ny;
              a.omega += (rvx * ny - rvy * nx) * 0.003;
              b.omega -= (rvx * ny - rvy * nx) * 0.003;
            }
          }
        }
      }

      if (toRemove.size > 0) {
        bodies = bodies.filter((b) => !toRemove.has(b.id));
        bodies.push(...toAdd);
      }
    }

    // Age & pop-in scale animation + overflow check
    let anyDanger = false;
    for (const b of bodies) {
      b.age += 1;
      if (b.scale < 1) b.scale = Math.min(1, b.scale + 0.12);
      if (b.age > 55 && b.y - b.r < dangerY) {
        anyDanger = true;
      }
    }

    if (anyDanger) {
      dangerFrames += 1;
      if (dangerFrames > 140) {
        isOver = true;
        sound.playPatateGameOver();
        const maxTier = Math.max(...Array.from(unlocked));
        goText.textContent = `Score : ${score} • Meilleure patate : ${PATATE_TIERS[maxTier].name}`;
        goOverlay.classList.remove('hidden');
      }
    } else {
      dangerFrames = Math.max(0, dangerFrames - 3);
    }
  };

  const drawNeonFlask = () => {
    const openAngle = Math.asin(Math.min(0.95, neckHalfW / jarR));
    const startA = -Math.PI / 2 + openAngle;
    const endA = Math.PI * 1.5 - openAngle;

    // Draw rainbow neon circular body in smooth colored segments
    const segs = 72;
    c.save();
    c.lineWidth = 5;
    c.lineCap = 'round';
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs;
      const t1 = (i + 1.15) / segs;
      const a0 = startA + (endA - startA) * t0;
      const a1 = startA + (endA - startA) * Math.min(1, t1);
      // Purple right -> magenta -> yellow bottom -> lime green left -> cyan top-left (like screenshot!)
      const hue = (275 - t0 * 260 + 360) % 360;
      const col = `hsl(${hue}, 100%, 56%)`;
      c.strokeStyle = col;
      c.shadowColor = col;
      c.shadowBlur = 12;
      c.beginPath();
      c.arc(cx, cy, jarR, a0, a1);
      c.stroke();
    }

    // Crisp glowing white vertical neck lines
    c.strokeStyle = '#ffffff';
    c.shadowColor = 'rgba(255, 255, 255, 0.75)';
    c.shadowBlur = 10;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(cx - neckHalfW, neckTopY);
    c.lineTo(cx - neckHalfW, neckBottomY + 2);
    c.moveTo(cx + neckHalfW, neckTopY);
    c.lineTo(cx + neckHalfW, neckBottomY + 2);
    c.stroke();
    c.restore();

    // Pulsing red overflow warning line when potatoes get close
    if (dangerFrames > 15) {
      c.save();
      c.strokeStyle = `rgba(255, 59, 48, ${0.35 + 0.45 * Math.sin(frame * 0.25)})`;
      c.setLineDash([6, 6]);
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(cx - neckHalfW + 4, dangerY);
      c.lineTo(cx + neckHalfW - 4, dangerY);
      c.stroke();
      c.restore();
    }
  };

  const loop = () => {
    frame += 1;
    if (dropCooldown > 0) dropCooldown -= 1;
    if (!isOver) stepPhysics();

    c.fillStyle = '#000000';
    c.fillRect(0, 0, W, H);

    c.save();
    if (shakeMag > 0.2) {
      c.translate((Math.random() - 0.5) * shakeMag, (Math.random() - 0.5) * shakeMag);
      shakeMag *= 0.84;
    }

    // Drop preview potato & vertical guide inside neck
    if (!isOver && dropCooldown <= 4) {
      const pr = PATATE_TIERS[nextTier].r;
      const clampedX = Math.max(cx - neckHalfW + pr + 4, Math.min(cx + neckHalfW - pr - 4, aimX));
      const previewY = Math.max(neckTopY + pr + 10, neckBottomY - 62);
      c.save();
      c.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      c.setLineDash([4, 6]);
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(clampedX, previewY + pr);
      c.lineTo(clampedX, cy + jarR - 10);
      c.stroke();
      c.restore();

      c.save();
      c.translate(clampedX, previewY);
      drawBocalPotato(c, nextTier, pr, frame);
      c.restore();
    }

    // Draw physics potatoes
    for (const b of bodies) {
      c.save();
      c.translate(b.x, b.y);
      c.rotate(b.angle);
      c.scale(b.scale, b.scale);
      drawBocalPotato(c, b.tier, b.r, frame);
      c.restore();
    }

    // Draw neon jar walls on top for crisp glass rim
    drawNeonFlask();

    // Draw shockwave rings & particles
    for (let i = rings.length - 1; i >= 0; i--) {
      const rg = rings[i];
      rg.r += 3.2;
      rg.alpha *= 0.88;
      if (rg.alpha < 0.04) {
        rings.splice(i, 1);
        continue;
      }
      c.save();
      c.strokeStyle = rg.color;
      c.globalAlpha = rg.alpha;
      c.lineWidth = 3;
      c.beginPath();
      c.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.1;
      p.life -= 0.032;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      c.save();
      c.globalAlpha = p.life;
      c.fillStyle = p.color;
      c.beginPath();
      c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    c.restore();
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  let pointerActive = false;
  canvasWrap.addEventListener('pointerdown', (e) => {
    pointerActive = true;
    clampAimX(e.clientX);
  });
  canvasWrap.addEventListener('pointermove', (e) => {
    if (pointerActive || e.pointerType === 'mouse') {
      clampAimX(e.clientX);
    }
  });
  canvasWrap.addEventListener('pointerup', (e) => {
    if (!pointerActive) return;
    pointerActive = false;
    clampAimX(e.clientX);
    dropPotato();
  });

  resetBtn.addEventListener('click', () => {
    sound.playTap();
    resetGame();
  });
  retryBtn.addEventListener('click', () => {
    sound.playTap();
    resetGame();
  });

  ctx.setAppCleanup(() => {
    if (rafId) cancelAnimationFrame(rafId);
    clearTimeout(announceTimer);
    sound.stopPatateVoice();
  });
}

/* ==================== 16. SETTINGS (pOS Recovery inside + Game Settings Sub-screen!) ==================== */
function renderSettingsApp(container, ctx) {
  const gs = ctx.getGameSettings ? ctx.getGameSettings() : { volume: sound.volume, sfx: sound.enabled, tensionMelody: true, vibrations: true, glitchLevel: 'high', msgSpeed: 'normal' };

  // Sub-screen: Réglages du jeu (real video-game settings!)
  if (ctx.state.settingsView === 'game') {
    container.innerHTML = `
      <div class="ios-nav">
        <button type="button" class="ios-back-btn" id="gs-back">‹ Réglages</button>
        <span class="ios-nav-title">Réglages du jeu</span>
        <span style="width:52px"></span>
      </div>
      <div class="app-scroll">
        <div style="padding:14px 16px 6px;font-size:11.5px;font-weight:700;opacity:0.6;letter-spacing:0.6px;">AUDIO & IMMERSION</div>
        <div class="settings-group">
          <div class="settings-row" style="flex-direction:column;align-items:stretch;gap:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('speaker', 17)} Volume général</span>
              <span class="settings-val" id="gs-vol-val">${Math.round((gs.volume ?? 0.85) * 100)}%</span>
            </div>
            <input type="range" id="gs-vol-slider" min="0" max="100" value="${Math.round((gs.volume ?? 0.85) * 100)}" style="width:100%;accent-color:#0a84ff;cursor:pointer;" />
          </div>
          <div class="settings-row">
            <span>Sons & bruitages</span>
            <button type="button" class="ios-switch ${gs.sfx ? 'on' : ''}" id="gs-sfx-sw" aria-label="Sons"></button>
          </div>
          <div class="settings-row">
            <span>Mélodie de tension (choix majeurs)</span>
            <button type="button" class="ios-switch ${gs.tensionMelody ? 'on' : ''}" id="gs-tension-sw" aria-label="Mélodie de tension"></button>
          </div>
          <div class="settings-row">
            <span>Vibrations</span>
            <button type="button" class="ios-switch ${gs.vibrations ? 'on' : ''}" id="gs-vib-sw" aria-label="Vibrations"></button>
          </div>
        </div>

        <div style="padding:12px 16px 6px;font-size:11.5px;font-weight:700;opacity:0.6;letter-spacing:0.6px;">CONFORT & EFFETS</div>
        <div class="settings-group">
          <div class="settings-row" style="flex-direction:column;align-items:stretch;gap:8px;">
            <span>Effets visuels de bug (glitchs)</span>
            <div class="gs-seg-row">
              <button type="button" class="gs-seg-btn ${gs.glitchLevel === 'high' ? 'active' : ''}" data-gs-glitch="high">Intense</button>
              <button type="button" class="gs-seg-btn ${gs.glitchLevel === 'medium' ? 'active' : ''}" data-gs-glitch="medium">Modéré</button>
              <button type="button" class="gs-seg-btn ${gs.glitchLevel === 'off' ? 'active' : ''}" data-gs-glitch="off">Désactivé</button>
            </div>
          </div>
          <div class="settings-row" style="flex-direction:column;align-items:stretch;gap:8px;">
            <span>Vitesse des réponses SMS</span>
            <div class="gs-seg-row">
              <button type="button" class="gs-seg-btn ${gs.msgSpeed === 'normal' ? 'active' : ''}" data-gs-speed="normal">Normale</button>
              <button type="button" class="gs-seg-btn ${gs.msgSpeed === 'fast' ? 'active' : ''}" data-gs-speed="fast">Rapide</button>
              <button type="button" class="gs-seg-btn ${gs.msgSpeed === 'instant' ? 'active' : ''}" data-gs-speed="instant">Instantanée</button>
            </div>
          </div>
        </div>

        <div style="padding:12px 16px 6px;font-size:11.5px;font-weight:700;opacity:0.6;letter-spacing:0.6px;">PARTIE — EVERY THORN</div>
        <div class="settings-group">
          <div class="settings-row">
            <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('gamepad', 17)} Retour au menu principal</span>
            <button type="button" class="ios-back-btn" id="gs-main-menu-btn" style="font-size:14px;">Menu</button>
          </div>
          <div class="settings-row">
            <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('refresh', 17)} Recommencer la partie</span>
            <button type="button" class="ios-back-btn" id="gs-reset-btn" style="font-size:14px;color:#ff453a;">Réinitialiser</button>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#gs-back')?.addEventListener('click', () => {
      sound.playTap();
      ctx.state.settingsView = 'main';
      renderSettingsApp(container, ctx);
    });
    container.querySelector('#gs-vol-slider')?.addEventListener('input', (e) => {
      const v = parseInt(e.target.value, 10) / 100;
      const lbl = container.querySelector('#gs-vol-val');
      if (lbl) lbl.textContent = `${Math.round(v * 100)}%`;
      ctx.updateGameSettings({ volume: v, sfx: v > 0.02 });
    });
    container.querySelector('#gs-sfx-sw')?.addEventListener('click', () => {
      ctx.updateGameSettings({ sfx: !gs.sfx });
      renderSettingsApp(container, ctx);
    });
    container.querySelector('#gs-tension-sw')?.addEventListener('click', () => {
      sound.playTap();
      ctx.updateGameSettings({ tensionMelody: !gs.tensionMelody });
      renderSettingsApp(container, ctx);
    });
    container.querySelector('#gs-vib-sw')?.addEventListener('click', () => {
      sound.playTap();
      ctx.updateGameSettings({ vibrations: !gs.vibrations });
      renderSettingsApp(container, ctx);
    });
    container.querySelectorAll('[data-gs-glitch]').forEach((b) => {
      b.addEventListener('click', () => {
        sound.playTap();
        ctx.updateGameSettings({ glitchLevel: b.dataset.gsGlitch });
        renderSettingsApp(container, ctx);
      });
    });
    container.querySelectorAll('[data-gs-speed]').forEach((b) => {
      b.addEventListener('click', () => {
        sound.playTap();
        ctx.updateGameSettings({ msgSpeed: b.dataset.gsSpeed });
        renderSettingsApp(container, ctx);
      });
    });
    container.querySelector('#gs-main-menu-btn')?.addEventListener('click', () => {
      sound.playMenuBack();
      if (ctx.openConsoleMenu) ctx.openConsoleMenu(true);
    });
    container.querySelector('#gs-reset-btn')?.addEventListener('click', () => ctx.resetGame());
    return;
  }

  const bat = batteryMonitor.getSnapshot();
  const isLight = ctx.state.theme === 'light';
  const initials = `${String(OWNER_PROFILE.firstName || 'R')[0] || ''}${String(OWNER_PROFILE.lastName || 'M')[0] || ''}`.toUpperCase();
  const recPct = Math.min(100, Math.round(ctx.state.recoveryPercent || 18));
  const recCount = ctx.state.recoveredMilestones ? ctx.state.recoveredMilestones.size : 0;

  container.innerHTML = `
    <div class="ios-nav">
      <span class="ios-nav-title">Réglages</span>
      <span style="width:40px"></span>
    </div>
    <h1 class="ios-large-title">Réglages</h1>
    <div class="app-scroll">
      <div class="settings-group">
        <div class="settings-row">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="msg-avatar" style="background:linear-gradient(135deg,#f472b6,#9333ea);color:#fff;">${esc(initials)}</div>
            <div>
              <div style="font-size:16px;font-weight:600;">${esc(OWNER_PROFILE.firstName)} ${esc(OWNER_PROFILE.lastName)}</div>
              <div style="font-size:12px;opacity:0.65;">${esc(OWNER_PROFILE.email)}</div>
            </div>
          </div>
        </div>
      </div>

      <div style="padding:6px 16px 2px;font-size:11.5px;font-weight:700;opacity:0.6;letter-spacing:0.6px;">SYSTÈME & RÉCUPÉRATION</div>
      <div class="settings-group" style="padding:12px 14px;" id="set-recovery-card">
        <div class="rw-top" style="margin-bottom:8px;">
          <span class="rw-tag"><span class="rw-dot"></span> pOS Recovery • Suppression interrompue</span>
          <span class="rw-pct">${recPct}%</span>
        </div>
        <div class="rw-bar" style="margin-bottom:7px;"><div class="rw-fill" style="width:${recPct}%;"></div></div>
        <div class="rw-sub" style="opacity:0.75;">
          ${
            recPct >= 100
              ? 'Récupération terminée — Tous les fragments accessibles ont été restaurés.'
              : `Système endommagé — Fichiers récupérés au fil de votre avancée (${recCount} restaurés).`
          }
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-row">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon(isLight ? 'sun' : 'moon', 17)} Apparence (${isLight ? 'Mode Clair' : 'Mode Sombre'})</span>
          <button type="button" class="ios-switch ${isLight ? 'on' : ''}" id="set-theme-switch" aria-label="Changer mode sombre/clair"></button>
        </div>
        <div class="settings-row">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('wifi', 17)} Wi-Fi</span>
          <span class="settings-val">${ctx.state.ccWifi ? 'Campus_WiFi' : 'Désactivé'}</span>
        </div>
        <div class="settings-row">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('signal', 17)} Réseau cellulaire</span>
          <span class="settings-val">${ctx.state.ccAirplane ? 'Mode Avion' : ctx.state.ccCellular ? '5G' : 'Coupé'}</span>
        </div>
        <div class="settings-row">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('battery', 17)} Batterie</span>
          <span class="settings-val" style="color:${bat.charging ? '#10b981' : 'inherit'};">
            ${bat.percent}% ${bat.charging ? 'En charge' : ''}
          </span>
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-row">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon('lock', 17)} Verrouiller le pPhone</span>
          <button type="button" class="ios-back-btn" id="set-lock-btn" style="font-size:14px;">Verrouiller</button>
        </div>
      </div>

      <div class="settings-group" style="margin-top:16px;margin-bottom:24px;">
        <button type="button" class="settings-row settings-game-btn" id="set-game-settings-btn">
          <span style="display:inline-flex;align-items:center;gap:9px;font-weight:700;">
            ${svgIcon('gamepad', 18)} Réglages du jeu
          </span>
          <span style="opacity:0.65;display:inline-flex;align-items:center;gap:4px;">Every Thorn ${svgIcon('chevronRight', 15)}</span>
        </button>
      </div>
    </div>
  `;

  container.querySelector('#set-theme-switch')?.addEventListener('click', () => {
    ctx.toggleTheme();
    renderSettingsApp(container, ctx);
  });
  container.querySelector('#set-lock-btn')?.addEventListener('click', () => ctx.lockPhone());
  container.querySelector('#set-game-settings-btn')?.addEventListener('click', () => {
    sound.playTap();
    ctx.state.settingsView = 'game';
    renderSettingsApp(container, ctx);
  });
}
