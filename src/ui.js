const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
}

export function toast(message) {
  document.querySelectorAll('.toast').forEach((t) => t.remove());
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2700);
}

let closeOpenModal = null;

// Returns true when a sheet was open (and is now closed).
export function closeModal() {
  if (!closeOpenModal) return false;
  closeOpenModal(null);
  return true;
}

/**
 * Bottom sheet dialog. Resolves with { value, sheet } for the pressed action,
 * or null when dismissed.
 *   actions: [{ label, value, cls }]
 */
export function modal({ title, text = '', body = '', actions = [], accent }) {
  closeModal();
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.innerHTML = `
      <div class="sheet box" tabindex="-1" role="dialog" aria-modal="true" aria-label="${esc(title)}"
        ${accent ? `style="--accent:${esc(accent)}"` : ''}>
        <h2>${esc(title)}</h2>
        ${text ? `<p>${esc(text)}</p>` : ''}
        ${body}
        <div class="actions">
          ${actions
            .map((a, i) => `<button class="btn ${a.cls || ''}" data-i="${i}" type="button">${esc(a.label)}</button>`)
            .join('')}
        </div>
      </div>`;

    const sheet = overlay.querySelector('.sheet');
    const done = (result) => {
      closeOpenModal = null;
      document.removeEventListener('keydown', onKey);
      overlay.remove();
      resolve(result);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') done(null);
    };

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) return done(null);
      const btn = e.target.closest('[data-i]');
      if (btn) done({ value: actions[Number(btn.dataset.i)].value, sheet });
    });
    document.addEventListener('keydown', onKey);
    closeOpenModal = done;
    document.body.appendChild(overlay);
    sheet.focus({ preventScroll: true });
  });
}

export async function confirm(title, text, { yes = 'Yes', no = 'Cancel', danger = false } = {}) {
  const res = await modal({
    title,
    text,
    actions: [
      { label: no, value: false, cls: 'ghost' },
      { label: yes, value: true, cls: danger ? 'danger' : 'primary' },
    ],
  });
  return !!(res && res.value);
}

