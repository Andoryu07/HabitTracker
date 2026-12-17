import { getState, updateSettings, updateHabit, moveHabit, importData, wipeAll } from '../store.js';
import { icon } from '../icons.js';
import { esc, modal, confirm, toast } from '../ui.js';
import { saveBackupFile, copyBackupCode, readFile } from '../backup.js';
import { isNative } from '../native.js';

async function restore(text) {
  const ok = await confirm('Restore backup?', 'Everything currently on this device will be replaced by the backup.', {
    yes: 'Restore',
    danger: true,
  });
  if (!ok) return;
  try {
    const n = importData(text);
    toast(`Restored ${n} habit${n === 1 ? '' : 's'}`);
  } catch (err) {
    toast(err.message.includes('Good HQ') ? err.message : 'That backup could not be read');
  }
}

export function settingsView(root) {
  const { settings, habits } = getState();
  const active = habits.filter((h) => !h.archived);
  const archived = habits.filter((h) => h.archived);

  const seg = (name, value, options) => `
    <div class="seg" data-seg="${name}">
      ${options
        .map(([v, l]) => `<button type="button" data-v="${v}" class="${String(value) === String(v) ? 'on' : ''}">${l}</button>`)
        .join('')}
    </div>`;

  const row = (h, i, list) => `
    <div class="order-row ${h.archived ? 'archived' : ''}" style="--accent:${esc(h.color)}">
      <span class="badge">${icon(h.icon, { size: 18 })}</span>
      <b>${esc(h.name)}</b>
      ${
        h.archived
          ? `<button type="button" data-unarchive="${esc(h.id)}" aria-label="Bring back ${esc(h.name)}">${icon('unarchive', { size: 18 })}</button>
             <a class="order-open" href="#/habit/${esc(h.id)}" aria-label="Open ${esc(h.name)}">${icon('next', { size: 18 })}</a>`
          : `<button type="button" data-move="-1" data-id="${esc(h.id)}" aria-label="Move up" ${i === 0 ? 'disabled' : ''}>${icon('up', { size: 18 })}</button>
             <button type="button" data-move="1" data-id="${esc(h.id)}" aria-label="Move down" ${i === list.length - 1 ? 'disabled' : ''}>${icon('down', { size: 18 })}</button>`
      }
    </div>`;

  root.innerHTML = `
    <header class="page-head">
      <span class="label">Back office</span>
      <h1>Setup</h1>
    </header>

    <section class="panel box">
      <h2>${icon('moon', { size: 22 })} Lights</h2>
      <p>Day shift, night shift, or follow the phone.</p>
      ${seg('theme', settings.theme, [
        ['auto', 'Auto'],
        ['light', 'Day'],
        ['dark', 'Night'],
      ])}
    </section>

    <section class="panel box">
      <h2>${icon('calendar', { size: 22 })} Week starts on</h2>
      <p>Used by the week strip, the calendars and weekly stats.</p>
      ${seg('weekStart', settings.weekStart, [
        [1, 'Monday'],
        [0, 'Sunday'],
      ])}
    </section>

    ${
      active.length > 1
        ? `
    <section class="panel box">
      <h2>${icon('sort', { size: 22 })} Order</h2>
      <p>The order habits appear in on the Today screen.</p>
      <div class="order-list">${active.map((h, i) => row(h, i, active)).join('')}</div>
    </section>`
        : ''
    }

    ${
      archived.length
        ? `
    <section class="panel box">
      <h2>${icon('archive', { size: 22 })} Archive</h2>
      <p>Paused habits. They keep their history but are not counted. Bring one back any time.</p>
      <div class="order-list">${archived.map((h, i) => row(h, i, archived)).join('')}</div>
    </section>`
        : ''
    }

    <section class="panel box">
      <h2>${icon('download', { size: 22 })} Your data</h2>
      <p>Your ${habits.length} habit${habits.length === 1 ? '' : 's'} and every tick live only on this device and work with no connection. Nothing is uploaded. Make a backup to move to another phone, or between the app and the web version.</p>
      <div class="panel-actions">
        <button class="btn" data-save>${icon('download', { size: 20 })} ${isNative ? 'Share backup file' : 'Save backup file'}</button>
        <button class="btn" data-copy>${icon('copy', { size: 20 })} Copy backup code</button>
        <label class="btn">${icon('upload', { size: 20 })} Restore from file
          <input type="file" accept="application/json,.json,text/plain" class="visually-hidden" data-file />
        </label>
        <button class="btn" data-paste>${icon('edit', { size: 20 })} Paste backup code</button>
      </div>
    </section>

    <section class="panel box danger-zone">
      <h2>${icon('skull', { size: 22 })} Clear the board</h2>
      <p>Delete every habit, tick and setting from this device.</p>
      <button class="btn danger wide" data-wipe>${icon('trash', { size: 20 })} Wipe everything</button>
    </section>

    <footer class="about">
      <div class="about-logo"><span>GOOD</span><span>HQ</span></div>
      <p class="label">Version ${__APP_VERSION__} · Works offline · No account · No tracking</p>
    </footer>`;

  root.querySelectorAll('[data-seg]').forEach((s) => {
    s.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        const v = s.dataset.seg === 'weekStart' ? Number(b.dataset.v) : b.dataset.v;
        updateSettings({ [s.dataset.seg]: v });
      };
    });
  });

  root.querySelectorAll('[data-move]').forEach((b) => {
    b.onclick = () => moveHabit(b.dataset.id, Number(b.dataset.move));
  });

  root.querySelectorAll('[data-unarchive]').forEach((b) => {
    b.onclick = () => {
      updateHabit(b.dataset.unarchive, { archived: false });
      toast('Back on the board');
    };
  });

  root.querySelector('[data-save]').onclick = async () => {
    try {
      toast(await saveBackupFile());
    } catch {
      toast('Could not save the file. Try "Copy backup code".');
    }
  };

  root.querySelector('[data-copy]').onclick = async () => toast(await copyBackupCode());

  root.querySelector('[data-file]').onchange = async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (file) restore(await readFile(file));
  };

  root.querySelector('[data-paste]').onclick = async () => {
    const res = await modal({
      title: 'Paste backup',
      text: 'Paste the backup code you copied earlier.',
      body: '<textarea class="input mono backup-paste" name="code" placeholder="{ ... }"></textarea>',
      actions: [
        { label: 'Cancel', value: false, cls: 'ghost' },
        { label: 'Restore', value: true, cls: 'primary' },
      ],
    });
    if (!res || !res.value) return;
    const code = res.sheet.querySelector('[name=code]').value.trim();
    if (code) restore(code);
  };

  root.querySelector('[data-wipe]').onclick = async () => {
    const ok = await confirm('Wipe everything?', 'All habits, ticks and settings will be deleted from this device. This cannot be undone.', {
      yes: 'Wipe',
      danger: true,
    });
    if (ok) {
      wipeAll();
      toast('Board cleared');
    }
  };
}
