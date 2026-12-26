(function () {
  const WHATSAPP_NUM = '96569627971'; // Update per client (no + sign)
  const STORAGE_KEY = 'brightsmile_chat_history';
  const VISITOR_KEY = 'brightsmile_visitor_id';

  // Unique visitor ID for returning-customer memory
  let visitorId = localStorage.getItem(VISITOR_KEY);
  if (!visitorId) {
    visitorId = 'v_' + Math.random().toString(36).slice(2, 10);
    localStorage.setItem(VISITOR_KEY, visitorId);
  }

  let history = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

  // Funny, smiling tooth mascot SVG
  const toothMascotSVG = `
    <svg viewBox="0 0 64 64" width="32" height="32" aria-hidden="true">
      <path d="M18 14c-7 0-12 6-11 15 1 11 6 25 11 25 4 0 5-12 14-12s10 12 14 12c5 0 10-14 11-25 1-9-4-15-11-15-5 0-9 3-14 3s-9-3-14-3z" fill="#ffffff" stroke="#0d9488" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="24" cy="29" r="3" fill="#0f172a"/>
      <circle cx="40" cy="29" r="3" fill="#0f172a"/>
      <circle cx="25" cy="28" r="1" fill="#ffffff"/>
      <circle cx="41" cy="28" r="1" fill="#ffffff"/>
      <ellipse cx="19" cy="34" rx="3" ry="1.8" fill="#fda4af" opacity="0.8"/>
      <ellipse cx="45" cy="34" rx="3" ry="1.8" fill="#fda4af" opacity="0.8"/>
      <path d="M23 36c3 5 15 5 18 0" fill="none" stroke="#0d9488" stroke-width="3" stroke-linecap="round"/>
      <path d="M51 12l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#fbbf24"/>
    </svg>
  `;

  // Inject widget styles
  const style = document.createElement('style');
  style.textContent = `
    @keyframes toothWiggle {
      0%, 100% { transform: rotate(0deg) scale(1); }
      25% { transform: rotate(-8deg) scale(1.05); }
      75% { transform: rotate(8deg) scale(1.05); }
    }
    .bs-fab-wrap {
      position: fixed;
      bottom: 24px;
      right: 20px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
    }
    .bs-fab-label {
      position: relative;
      background: #0f172a;
      color: #ffffff;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 0.78rem;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 10px;
      box-shadow: 0 8px 20px rgba(15, 23, 42, 0.25);
      cursor: pointer;
      white-space: nowrap;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .bs-fab-label::after {
      content: "";
      position: absolute;
      bottom: -5px;
      right: 24px;
      width: 10px;
      height: 10px;
      background: #0f172a;
      transform: rotate(45deg);
    }
    .bs-fab {
      position: relative;
      width: 62px;
      height: 62px;
      border-radius: 50%;
      background: #0d9488;
      border: 3px solid #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 10px 26px rgba(13, 148, 136, 0.42);
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .bs-fab:hover {
      transform: translateY(-3px) scale(1.06);
      box-shadow: 0 14px 30px rgba(13, 148, 136, 0.5);
    }
    .bs-fab:hover .bs-mascot {
      animation: toothWiggle 0.6s ease-in-out;
    }
    .bs-mascot {
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f0fdfa;
      border-radius: 50%;
      width: 46px;
      height: 46px;
    }
    .bs-online-dot {
      position: absolute;
      top: 2px;
      right: 2px;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #22c55e;
      border: 2px solid #ffffff;
    }
    .bs-panel {
      position: fixed;
      bottom: 98px;
      right: 20px;
      z-index: 9999;
      width: min(370px, calc(100vw - 24px));
      height: min(560px, calc(100vh - 126px));
      background: #ffffff;
      border-radius: 20px;
      box-shadow: 0 16px 40px rgba(15, 23, 42, 0.18);
      display: none;
      flex-direction: column;
      overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .bs-panel.open { display: flex; }
    .bs-header {
      background: #0d9488;
      color: #fff;
      padding: 14px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .bs-header-left { display: flex; align-items: center; gap: 10px; }
    .bs-header-title { font-weight: 700; font-size: 0.98rem; }
    .bs-header-sub { font-size: 0.78rem; opacity: 0.9; }
    .bs-close {
      background: rgba(255,255,255,0.2);
      border: none;
      color: #fff;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 1rem;
    }
    .bs-privacy {
      background: #f4f9f9;
      color: #475569;
      font-size: 0.72rem;
      padding: 6px 12px;
      text-align: center;
      border-bottom: 1px solid #e2e8f0;
    }
    .bs-messages {
      flex: 1;
      padding: 14px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: #f8fafc;
    }
    .bs-msg {
      max-width: 84%;
      padding: 10px 14px;
      border-radius: 16px;
      font-size: 0.9rem;
      line-height: 1.45;
      white-space: pre-wrap;
    }
    .bs-msg.bot {
      background: #fff;
      color: #0f172a;
      align-self: flex-start;
      box-shadow: 0 2px 8px rgba(15,23,42,0.06);
    }
    .bs-msg.user {
      background: #0d9488;
      color: #fff;
      align-self: flex-end;
    }
    .bs-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 8px 12px;
      background: #fff;
      border-top: 1px solid #f1f5f9;
    }
    .bs-chip {
      background: #f0fdfa;
      color: #0d9488;
      border: 1px solid #99f6e4;
      border-radius: 999px;
      padding: 6px 11px;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
    }
    .bs-chip:hover { background: #ccfbf1; }
    .bs-wa {
      display: block;
      text-align: center;
      background: #dcfce7;
      color: #166534;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.82rem;
      padding: 8px;
      border-top: 1px solid #bbf7d0;
    }
    .bs-form {
      display: flex;
      gap: 8px;
      padding: 10px 12px;
      background: #fff;
      border-top: 1px solid #e2e8f0;
    }
    .bs-input {
      flex: 1;
      border: 1px solid #cbd5e1;
      border-radius: 999px;
      padding: 9px 14px;
      font-size: 0.9rem;
      outline: none;
    }
    .bs-send {
      background: #0d9488;
      color: #fff;
      border: none;
      border-radius: 999px;
      padding: 0 16px;
      font-weight: 600;
      cursor: pointer;
    }
     .bs-close {
      background: rgba(255,255,255,0.2);
      border: none;
      color: #fff;
      width: 30px;
      height: 30px;
      min-width: 30px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 1rem;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
    }
  `;
  document.head.appendChild(style);

  // Build widget HTML
  const container = document.createElement('div');
  container.innerHTML = `
    <div class="bs-fab-wrap" id="bsFabWrap">
      <div class="bs-fab-label" id="bsFabLabel">Need help? Ask Toothy</div>
      <button class="bs-fab" id="bsFab" title="Hi! I'm Toothy — Ask me anything" aria-label="Open Clinic Assistant">
        <span class="bs-online-dot"></span>
        <span class="bs-mascot">${toothMascotSVG}</span>
      </button>
    </div>

    <div class="bs-panel" id="bsPanel">
      <div class="bs-header">
        <div class="bs-header-left">
          <span class="bs-mascot">${toothMascotSVG}</span>
          <div>
            <div class="bs-header-title">Toothy • Clinic Assistant</div>
            <div class="bs-header-sub">● Online • Happy to help you smile</div>
          </div>
        </div>
        <button class="bs-close" id="bsClose">✕</button>
      </div>
      <div class="bs-privacy">🔒 Your chat is private & used only to assist your visit. No medical diagnosis.</div>
      <div class="bs-messages" id="bsMessages"></div>
      <div class="bs-chips">
        <button class="bs-chip" data-msg="I have sudden tooth pain or an emergency">🦷 Sudden Pain</button>
        <button class="bs-chip" data-msg="Tell me about teeth whitening and cosmetic prices">✨ Whitening</button>
        <button class="bs-chip" data-msg="I want to book an appointment">📅 Book Slot</button>
        <button class="bs-chip" data-msg="What are your clinic timings and location?">📍 Timings</button>
      </div>
      <a class="bs-wa" id="bsWaLink" href="https://wa.me/${WHATSAPP_NUM}" target="_blank" rel="noopener">💬 Book / Talk to Reception on WhatsApp</a>
      <form class="bs-form" id="bsForm">
        <input class="bs-input" id="bsInput" placeholder="Ask in any language..." autocomplete="off" />
        <button class="bs-send" type="submit">Send</button>
      </form>
    </div>
  `;
  document.body.appendChild(container);

  const panel = document.getElementById('bsPanel');
  const fabLabel = document.getElementById('bsFabLabel');
  const messagesEl = document.getElementById('bsMessages');
  const form = document.getElementById('bsForm');
  const input = document.getElementById('bsInput');

  const isRTL = (text) => /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(text);

  function addMessage(role, text, save = true) {
    const div = document.createElement('div');
    div.className = `bs-msg ${role}`;
    div.textContent = text;
    if (isRTL(text)) div.dir = 'rtl';
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    if (save) {
      history.push({ role, text });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-20)));
    }
  }

  // Load saved history or greet warmly
  if (history.length > 0) {
    history.forEach((m) => addMessage(m.role, m.text, false));
  } else {
    addMessage('bot', "Hey there! 😁 I'm Toothy, your BrightSmile assistant. Ask me about treatments, prices, timings—or pick a quick option below!", false);
  }

  function togglePanel(forceOpen) {
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !panel.classList.contains('open');
    panel.classList.toggle('open', isOpen);
    fabLabel.style.display = isOpen ? 'none' : 'block';
  }

  document.getElementById('bsFab').addEventListener('click', () => togglePanel());
  document.getElementById('bsFabLabel').addEventListener('click', () => togglePanel());
  document.getElementById('bsClose').addEventListener('click', () => togglePanel(false));
  document.getElementById('openChatHeader')?.addEventListener('click', () => togglePanel(true));
  document.getElementById('openChatHero')?.addEventListener('click', () => togglePanel(true));

  // Track WhatsApp clicks
  document.getElementById('bsWaLink')?.addEventListener('click', () => {
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'whatsapp_click' })
    }).catch(() => {});
  });

  async function sendMessage(text) {
    addMessage('user', text);
    const typing = document.createElement('div');
    typing.className = 'bs-msg bot';
    typing.textContent = 'Toothy is typing...';
    messagesEl.appendChild(typing);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: history.slice(-6), visitorId })
      });
      const data = await res.json();
      let replyText = data.reply || 'Sorry, please try again.';

      // Sync with 3D booking modal automatically
      if (replyText.includes('[OPEN_BOOKING]')) {
        replyText = replyText.replace(/\[OPEN_BOOKING\]/g, '').trim();
        setTimeout(() => {
          if (typeof window.openBookingModal === 'function') {
            window.openBookingModal();
          }
        }, 650);
      }

      typing.remove();
      addMessage('bot', replyText);
    } catch (e) {
      typing.remove();
      addMessage('bot', 'Oops! Connection hiccup. Please tap WhatsApp below to reach our reception team.');
    }
  }

  document.querySelectorAll('.bs-chip').forEach((chip) => {
    chip.addEventListener('click', () => sendMessage(chip.dataset.msg));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    sendMessage(text);
  });
})();