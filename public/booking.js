(function () {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes bs-float {
      0%, 100% { transform: translateY(0px) rotateX(0deg); }
      50% { transform: translateY(-5px) rotateX(4deg); }
    }
    @keyframes bs-modal-in {
      0% { opacity: 0; transform: perspective(1000px) rotateX(-16deg) scale(0.92) translateY(24px); }
      100% { opacity: 1; transform: perspective(1000px) rotateX(0deg) scale(1) translateY(0); }
    }
    #bs-book-fab {
      position: fixed; left: 22px; bottom: 24px; z-index: 9990;
      background: linear-gradient(135deg, #0f172a 0%, #0d9488 100%);
      color: #fff; border: none; border-radius: 999px;
      padding: 14px 22px; font-weight: 700; font-size: 0.95rem; cursor: pointer;
      box-shadow: 0 12px 28px rgba(13,148,136,0.35), inset 0 1px 0 rgba(255,255,255,0.25);
      animation: bs-float 3.6s ease-in-out infinite;
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
    }
    #bs-book-fab:hover {
      transform: translateY(-4px) scale(1.06);
      box-shadow: 0 18px 34px rgba(13,148,136,0.45);
      animation-play-state: paused;
    }
    #bs-book-overlay {
      position: fixed; inset: 0; z-index: 10000;
      background: rgba(15,23,42,0.58); backdrop-filter: blur(6px);
      display: none; align-items: center; justify-content: center; padding: 16px;
    }
    #bs-book-modal {
      background: rgba(255,255,255,0.97); border-radius: 24px; width: 100%; max-width: 450px;
      padding: 24px; max-height: 92vh; overflow-y: auto;
      box-shadow: 0 30px 70px rgba(15,23,42,0.32), 0 0 0 1px rgba(13,148,136,0.12);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      animation: bs-modal-in 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      transform-style: preserve-3d;
    }
    .bs-modal-head {
      display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;
    }
    .bs-modal-head h2 { margin: 0; color: #0f172a; font-size: 1.35rem; }
    .bs-x-btn {
      background: #f1f5f9; border: none; color: #334155; width: 32px; height: 32px;
      border-radius: 50%; font-size: 16px; font-weight: 700; cursor: pointer; flex-shrink: 0;
    }
    .bs-x-btn:hover { background: #e2e8f0; }
    .bs-tabs {
      display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px;
    }
    .bs-tab {
      padding: 9px 10px; border-radius: 10px; border: 1px solid #cbd5e1;
      background: #f8fafc; color: #334155; font-weight: 700; font-size: 0.85rem; cursor: pointer;
    }
    .bs-tab.active {
      background: linear-gradient(135deg, #0d9488, #0f766e); color: #fff; border-color: #0f766e;
    }
    #bs-book-modal p.sub { margin: 0 0 12px; color: #475569; font-size: 0.86rem; }
    #bs-book-modal label {
      display: block; font-size: 0.78rem; font-weight: 700; color: #334155;
      margin: 10px 0 4px; text-transform: uppercase; letter-spacing: 0.03em;
    }
    #bs-book-modal input, #bs-book-modal select, #bs-book-modal textarea {
      width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 12px;
      font-size: 0.92rem; box-sizing: border-box; transition: border-color 0.2s, box-shadow 0.2s;
    }
    #bs-book-modal input:focus, #bs-book-modal select:focus, #bs-book-modal textarea:focus {
      outline: none; border-color: #0d9488; box-shadow: 0 0 0 3px rgba(13,148,136,0.15);
    }
    .bs-slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 6px; }
    .bs-slot-btn {
      padding: 9px 4px; border-radius: 10px; border: 1px solid #99f6e4;
      background: #f0fdfa; color: #0f766e; font-weight: 700; font-size: 0.8rem; cursor: pointer;
      transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
    }
    .bs-slot-btn:hover:not(:disabled) {
      transform: translateY(-2px); box-shadow: 0 6px 14px rgba(13,148,136,0.2);
    }
    .bs-slot-btn.selected {
      background: linear-gradient(135deg, #0d9488, #0f766e); color: #fff; border-color: #0f766e;
      transform: scale(1.04); box-shadow: 0 8px 18px rgba(13,148,136,0.3);
    }
    .bs-slot-btn:disabled {
      background: #f1f5f9; color: #94a3b8; border-color: #e2e8f0; text-decoration: line-through; cursor: not-allowed;
    }
    .bs-actions {
      display: flex; align-items: center; justify-content: space-between;
      gap: 12px; margin-top: 20px; width: 100%;
    }
    .bs-close {
      flex: 0 0 auto; min-width: 92px;
      background: #f1f5f9; color: #334155; border: 1px solid #cbd5e1;
      border-radius: 12px; padding: 12px 16px; font-weight: 700; font-size: 0.92rem; cursor: pointer;
    }
    .bs-submit {
      flex: 1 1 auto; min-width: 140px;
      background: linear-gradient(135deg, #0d9488, #0f766e); color: #fff;
      border: none; border-radius: 12px; padding: 12px 16px; font-weight: 700; font-size: 0.92rem; cursor: pointer;
      box-shadow: 0 8px 20px rgba(13,148,136,0.3); transition: transform 0.2s;
    }
    .bs-submit:hover { transform: translateY(-2px); }
    .bs-cancel-btn {
      width: 100%; background: #dc2626; color: #fff; border: none;
      border-radius: 12px; padding: 12px; font-weight: 700; font-size: 0.95rem;
      cursor: pointer; margin-top: 14px;
    }
    .bs-cancel-btn:hover { background: #b91c1c; }
    .bs-msg-box {
      margin-top: 14px; padding: 12px 14px; border-radius: 12px;
      font-size: 0.88rem; font-weight: 600; display: none; line-height: 1.5;
    }
    .bs-msg-box.ok { display: block; background: #dcfce7; color: #166534; border: 1px solid #86efac; }
    .bs-msg-box.err { display: block; background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; }
  `;
  document.head.appendChild(style);

  const fab = document.createElement('button');
  fab.id = 'bs-book-fab';
  fab.textContent = '📅 Book Slot';
  document.body.appendChild(fab);

  const overlay = document.createElement('div');
  overlay.id = 'bs-book-overlay';
  overlay.innerHTML = `
    <div id="bs-book-modal">
      <div class="bs-modal-head">
        <h2>📅 Appointments</h2>
        <button type="button" class="bs-x-btn" id="bs-x-close" aria-label="Close">✕</button>
      </div>

      <div class="bs-tabs">
        <button type="button" class="bs-tab active" id="bs-tab-book">Book New Slot</button>
        <button type="button" class="bs-tab" id="bs-tab-cancel">Cancel by ID</button>
      </div>

      <!-- BOOK PANEL -->
      <div id="bs-panel-book">
        <p class="sub">Pick a live available slot — instant confirmation.</p>
        <label>Full Name</label>
        <input id="bs-name" placeholder="Your name" autocomplete="off" />
        <label>Phone / WhatsApp</label>
        <input id="bs-phone" placeholder="+91 98765 43210" autocomplete="off" />
        <label>Service</label>
        <select id="bs-service"><option value="Routine Checkup & Cleaning">Routine Checkup &amp; Cleaning</option></select>
        <label>Date</label>
        <input id="bs-date" type="date" />
        <label>Available Time Slots</label>
        <div class="bs-slots" id="bs-slots"><small style="color:#64748b;grid-column:span 3;">Loading live slots...</small></div>
        <label>Notes (Optional)</label>
        <textarea id="bs-notes" rows="2" placeholder="Any pain, preference, or questions?"></textarea>

        <div class="bs-actions">
          <button type="button" class="bs-close" id="bs-close-btn">Close</button>
          <button type="button" class="bs-submit" id="bs-submit-btn">Confirm Booking</button>
        </div>
        <div class="bs-msg-box" id="bs-book-msg"></div>
      </div>

      <!-- CANCEL PANEL -->
      <div id="bs-panel-cancel" style="display:none;">
        <p class="sub">Enter your Booking Reference ID (shown when you booked) to cancel and free up the slot.</p>
        <label>Booking Reference ID</label>
        <input id="bs-cancel-ref" placeholder="e.g. BS-A1B2C" autocomplete="off" style="text-transform:uppercase;" />
        <button type="button" class="bs-cancel-btn" id="bs-cancel-submit">Cancel Appointment</button>
        <div class="bs-msg-box" id="bs-cancel-msg"></div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  let selectedSlot = '';
  const dateInput = document.getElementById('bs-date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;

  function resetModal() {
    selectedSlot = '';
    document.getElementById('bs-name').value = '';
    document.getElementById('bs-phone').value = '';
    document.getElementById('bs-notes').value = '';
    document.getElementById('bs-cancel-ref').value = '';
    dateInput.value = today;

    const bookMsg = document.getElementById('bs-book-msg');
    bookMsg.className = 'bs-msg-box';
    bookMsg.innerHTML = '';

    const cancelMsg = document.getElementById('bs-cancel-msg');
    cancelMsg.className = 'bs-msg-box';
    cancelMsg.innerHTML = '';

    switchTab('book');
  }

  function switchTab(tab) {
    const isBook = tab === 'book';
    document.getElementById('bs-tab-book').classList.toggle('active', isBook);
    document.getElementById('bs-tab-cancel').classList.toggle('active', !isBook);
    document.getElementById('bs-panel-book').style.display = isBook ? 'block' : 'none';
    document.getElementById('bs-panel-cancel').style.display = isBook ? 'none' : 'block';
  }

  document.getElementById('bs-tab-book').addEventListener('click', () => switchTab('book'));
  document.getElementById('bs-tab-cancel').addEventListener('click', () => switchTab('cancel'));

  async function loadServices(preselect) {
    try {
      const res = await fetch('/api/services');
      const data = await res.json();
      if (data.services && data.services.length) {
        const sel = document.getElementById('bs-service');
        sel.innerHTML = data.services
          .map(s => `<option value="${s.name || s.service}">${s.name || s.service}${s.price ? ` (${s.price})` : ''}</option>`)
          .join('');
        if (preselect) sel.value = preselect;
      }
    } catch {}
  }

  async function loadSlots() {
    selectedSlot = '';
    const box = document.getElementById('bs-slots');
    box.innerHTML = '<small style="color:#64748b;grid-column:span 3;">Loading live slots...</small>';
    try {
      const res = await fetch(`/api/slots?date=${dateInput.value}`);
      const data = await res.json();
      box.innerHTML = (data.slots || []).map(s => `
        <button type="button" class="bs-slot-btn" ${s.available ? '' : 'disabled'} data-slot="${s.time}">${s.time}</button>
      `).join('');
      box.querySelectorAll('.bs-slot-btn:not(:disabled)').forEach(btn => {
        btn.addEventListener('click', () => {
          box.querySelectorAll('.bs-slot-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          selectedSlot = btn.dataset.slot;
        });
      });
    } catch {
      box.innerHTML = '<small style="color:#b91c1c;grid-column:span 3;">Could not load slots.</small>';
    }
  }

  // Global hook so Toothy chat widget can open booking automatically
  window.openBookingModal = function (preselectService) {
    resetModal();
    overlay.style.display = 'flex';
    loadServices(preselectService);
    loadSlots();
  };

  function closeModal() {
    overlay.style.display = 'none';
  }

  fab.addEventListener('click', () => window.openBookingModal());
  document.getElementById('bs-close-btn').addEventListener('click', closeModal);
  document.getElementById('bs-x-close').addEventListener('click', closeModal);
  dateInput.addEventListener('change', loadSlots);

  document.getElementById('bs-submit-btn').addEventListener('click', async () => {
    const msg = document.getElementById('bs-book-msg');
    const payload = {
      patientName: document.getElementById('bs-name').value.trim(),
      phone: document.getElementById('bs-phone').value.trim(),
      service: document.getElementById('bs-service').value,
      date: dateInput.value,
      slot: selectedSlot,
      notes: document.getElementById('bs-notes').value.trim()
    };
    if (!payload.patientName || !payload.phone || !payload.slot) {
      msg.className = 'bs-msg-box err';
      msg.textContent = 'Please enter your name, phone, and select a time slot.';
      return;
    }
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        msg.className = 'bs-msg-box err';
        msg.textContent = data.error || 'Could not complete booking.';
        loadSlots();
        return;
      }
      const ref = data.appointment.bookingRef;
      msg.className = 'bs-msg-box ok';
      msg.innerHTML = `✅ <strong>Booking Confirmed!</strong><br>Your Booking ID: <strong style="font-size:1.08rem;letter-spacing:0.05em;">${ref}</strong><br>${payload.date} at ${payload.slot}<br><small>Save this ID if you ever need to cancel in the "Cancel by ID" tab.</small>`;
      loadSlots();
    } catch {
      msg.className = 'bs-msg-box err';
      msg.textContent = 'Connection error. Please try again.';
    }
  });

  document.getElementById('bs-cancel-submit').addEventListener('click', async () => {
    const msg = document.getElementById('bs-cancel-msg');
    const ref = document.getElementById('bs-cancel-ref').value.trim().toUpperCase();
    if (!ref) {
      msg.className = 'bs-msg-box err';
      msg.textContent = 'Please enter your Booking Reference ID (e.g. BS-XXXXX).';
      return;
    }
    try {
      const res = await fetch('/api/appointments/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingRef: ref })
      });
      const data = await res.json();
      if (!res.ok) {
        msg.className = 'bs-msg-box err';
        msg.textContent = data.error || 'Could not cancel booking.';
        return;
      }
      msg.className = 'bs-msg-box ok';
      msg.innerHTML = `✅ Booking <strong>${ref}</strong> (${data.appointment.date} at ${data.appointment.slot}) has been cancelled. That slot is now free again.`;
      document.getElementById('bs-cancel-ref').value = '';
      loadSlots();
    } catch {
      msg.className = 'bs-msg-box err';
      msg.textContent = 'Connection error. Please try again.';
    }
  });
})();