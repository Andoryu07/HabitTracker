import { getState, getHabit, addHabit, updateHabit, ALL_DAYS } from '../store.js';
import { templates, getTemplate, paletteList } from '../catalog.js';
import { icon, pickableIcons } from '../icons.js';
import { esc, toast } from '../ui.js';
import { go, back } from '../router.js';
import { todayKey, addDays, startOfWeek, weekOrder, dayName, isKey } from '../dates.js';
import { scheduleText } from '../schedule.js';
import { remindersSupported, askReminderPermission } from '../reminders.js';

const topbar = (title, sub) => `
  <div class="topbar">
    <button class="icon-btn" data-back aria-label="Back">${icon('back')}</button>
    <div class="title"><span class="label">${esc(sub)}</span><b>${esc(title)}</b></div>
    <span class="spacer"></span>
  </div>`;

// ---------- Step 1: start from a template ----------
function pickerView(root, onPick) {
  const { weekStart } = getState().settings;
  root.innerHTML = `
    ${topbar('New habit', 'Step 1 of 2')}
    <p class="intro">What do you want to do more often? Pick one to start from, or a blank one.</p>
    <div class="cat-grid">
      ${templates
        .map(
          (t, i) => `
        <button class="cat box accent-shadow" data-tpl="${t.id}" style="--accent:${t.color};--i:${i}">
          <span class="badge">${icon(t.icon, { size: 28 })}</span>
          <span class="cat-name">${esc(t.name)}</span>
          <span class="cat-days label">${esc(t.id === 'custom' ? 'Your rules' : scheduleText(t.days, weekStart))}</span>
        </button>`,
        )
        .join('')}
    </div>`;
  root.querySelector('[data-back]').onclick = () => back('/');
  root.querySelectorAll('[data-tpl]').forEach((b) => {
    b.onclick = () => onPick(b.dataset.tpl);
  });
}

// ---------- Step 2: the details ----------
function formView(root, { habit, templateId, onChangeTemplate }) {
  const { weekStart } = getState().settings;
  const isEdit = !!habit;
  const tpl = getTemplate(habit ? habit.template : templateId);
  const today = todayKey();
  const draft = habit
    ? { ...habit, days: [...habit.days] }
    : {
        template: tpl.id,
        name: tpl.id === 'custom' ? '' : tpl.name,
        icon: tpl.icon,
        color: tpl.color,
        days: [...tpl.days],
        start: today,
        reminder: '',
        note: '',
      };
  const canRemind = remindersSupported();

  root.innerHTML = `
    ${topbar(isEdit ? 'Edit habit' : 'New habit', isEdit ? 'Habit file' : 'Step 2 of 2')}
    <form class="habit-form" novalidate style="--accent:${esc(draft.color)}">
      <div class="preview box accent-shadow hatch">
        <span class="badge" data-preview-icon>${icon(draft.icon, { size: 34 })}</span>
        <div class="preview-text">
          <span class="label" data-preview-days>${esc(scheduleText(draft.days, weekStart))}</span>
          <b data-preview-name>${esc(draft.name || 'Name it')}</b>
        </div>
        ${isEdit ? '' : `<button type="button" class="swap" data-swap aria-label="Pick another template">${icon('sort', { size: 20 })}</button>`}
      </div>

      <label class="field">
        <span class="label">What's the habit?</span>
        <input class="input" name="name" maxlength="60" autocomplete="off" placeholder="e.g. Go to the gym" value="${esc(draft.name)}" />
      </label>

      <div class="q-head"><span class="q-num mono">Q1</span><span>Which days does it count on?</span></div>
      <div class="daypick" role="group" aria-label="Days of the week">
        ${weekOrder(weekStart)
          .map(
            (d) =>
              `<button type="button" data-wd="${d}" class="${draft.days.includes(d) ? 'on' : ''}" aria-pressed="${draft.days.includes(d)}">
                ${esc(dayName(d, 'short').slice(0, 3))}<small>${draft.days.includes(d) ? 'ON' : 'OFF'}</small>
              </button>`,
          )
          .join('')}
      </div>
      <div class="quick" style="margin-top:12px">
        <button type="button" data-days="0,1,2,3,4,5,6">Every day</button>
        <button type="button" data-days="1,2,3,4,5">Weekdays</button>
        <button type="button" data-days="0,6">Weekends</button>
        <button type="button" data-days="1,3,5">Mon · Wed · Fri</button>
        <button type="button" data-days="2,4">Tue · Thu</button>
      </div>

      <div class="sched-note box" data-sched-note></div>

      <div class="q-head"><span class="q-num mono">Q2</span><span>When do you start counting?</span></div>
      <input class="input mono" name="start" type="date" value="${esc(draft.start)}" max="${today}" />
      <div class="quick" style="margin-top:12px">
        <button type="button" data-start="${today}">Today</button>
        <button type="button" data-start="${addDays(today, -1)}">Yesterday</button>
        <button type="button" data-start="${startOfWeek(today, weekStart)}">Start of this week</button>
      </div>
      ${isEdit ? '<p class="field-note">Days before the start date are never counted.</p>' : ''}

      <div class="q-head"><span class="q-num mono">Q3</span><span>Want a reminder?</span></div>
      ${
        canRemind
          ? `<div class="reminder-row">
              <input class="input" name="reminder" type="time" value="${esc(draft.reminder)}" />
              <button type="button" class="btn ghost small" data-no-reminder>No reminder</button>
            </div>
            <p class="field-note">Sent only on the days the habit counts on, and not once it's ticked.</p>`
          : `<p class="field-note">${icon('bell', { size: 16 })} Reminders work in the Android app. The web version can't send them.</p>
             <input type="hidden" name="reminder" value="${esc(draft.reminder)}" />`
      }

      <label class="field" style="margin-top:26px">
        <span class="label">Why does it matter? (optional)</span>
        <textarea class="input" name="note" maxlength="300" placeholder="Write it to your future self...">${esc(draft.note)}</textarea>
      </label>

      <div class="field">
        <span class="label">Icon</span>
        <div class="icon-pick">
          ${pickableIcons
            .map(
              (n) =>
                `<button type="button" data-icon="${n}" class="${n === draft.icon ? 'on' : ''}" aria-label="${n}">${icon(n, { size: 24 })}</button>`,
            )
            .join('')}
        </div>
      </div>

      <div class="field">
        <span class="label">Colour</span>
        <div class="swatches">
          ${paletteList
            .map(
              (c) =>
                `<button type="button" data-color="${c}" class="${c.toLowerCase() === draft.color.toLowerCase() ? 'on' : ''}" style="background:${c}" aria-label="Colour ${c}"></button>`,
            )
            .join('')}
        </div>
      </div>

      <button class="btn primary wide big-submit" type="submit">${icon('check', { size: 22 })}${isEdit ? 'Save changes' : 'Add habit'}</button>
    </form>`;

  const form = root.querySelector('form');
  const f = form.elements;

  const updatePreview = () => {
    const days = draft.days;
    root.querySelector('[data-preview-name]').textContent = f.name.value.trim() || 'Name it';
    root.querySelector('[data-preview-days]').textContent = scheduleText(days, weekStart);
    root.querySelectorAll('[data-wd]').forEach((b) => {
      const on = days.includes(Number(b.dataset.wd));
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
      b.querySelector('small').textContent = on ? 'ON' : 'OFF';
    });
    const offDays = weekOrder(weekStart).filter((d) => !days.includes(d));
    root.querySelector('[data-sched-note]').innerHTML =
      offDays.length === 0
        ? `<span class="label">Schedule</span><p>Counts <b>every day</b>. Tick it daily to keep the streak.</p>`
        : `<span class="label">Schedule</span><p>Counts on <b>${esc(scheduleText(days, weekStart, 'long'))}</b> (${days.length}× a week).
           ${esc(offDays.map((d) => dayName(d)).join(', '))} ${offDays.length === 1 ? "is an off day: it isn't tracked and never breaks" : "are off days: they aren't tracked and never break"} a streak.</p>`;
  };

  form.addEventListener('input', updatePreview);
  updatePreview();

  root.querySelector('[data-back]').onclick = () => back(isEdit ? `/habit/${habit.id}` : '/');
  const swap = root.querySelector('[data-swap]');
  if (swap) swap.onclick = onChangeTemplate;

  root.querySelectorAll('[data-wd]').forEach((b) => {
    b.onclick = () => {
      const d = Number(b.dataset.wd);
      if (draft.days.includes(d)) {
        if (draft.days.length === 1) {
          toast('A habit needs at least one day');
          return;
        }
        draft.days = draft.days.filter((x) => x !== d);
      } else draft.days = [...draft.days, d].sort();
      updatePreview();
    };
  });

  root.querySelectorAll('[data-days]').forEach((b) => {
    b.onclick = () => {
      draft.days = b.dataset.days.split(',').map(Number).sort();
      updatePreview();
    };
  });

  root.querySelectorAll('[data-start]').forEach((b) => {
    b.onclick = () => {
      f.start.value = b.dataset.start;
    };
  });

  const noReminder = root.querySelector('[data-no-reminder]');
  if (noReminder) noReminder.onclick = () => (f.reminder.value = '');

  root.querySelectorAll('[data-icon]').forEach((b) => {
    b.onclick = () => {
      draft.icon = b.dataset.icon;
      root.querySelectorAll('[data-icon]').forEach((x) => x.classList.toggle('on', x === b));
      root.querySelector('[data-preview-icon]').innerHTML = icon(draft.icon, { size: 34 });
    };
  });

  root.querySelectorAll('[data-color]').forEach((b) => {
    b.onclick = () => {
      draft.color = b.dataset.color;
      root.querySelectorAll('[data-color]').forEach((x) => x.classList.toggle('on', x === b));
      form.style.setProperty('--accent', draft.color);
    };
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = f.name.value.trim();
    if (!name) {
      f.name.focus();
      toast('Give it a name first');
      return;
    }
    let start = isKey(f.start.value) ? f.start.value : today;
    if (start > today) start = today;
    const data = {
      name,
      days: draft.days.length ? draft.days : ALL_DAYS,
      start,
      reminder: f.reminder.value || '',
      note: f.note.value.trim(),
      icon: draft.icon,
      color: draft.color,
    };
    if (data.reminder && canRemind && !(await askReminderPermission())) {
      toast('Notifications are blocked, so the reminder is off');
      data.reminder = '';
    }
    if (isEdit) {
      updateHabit(habit.id, data);
      toast('Habit updated');
      back(`/habit/${habit.id}`);
    } else {
      addHabit({ ...data, template: tpl.id });
      toast('Added. Tick it off when it is done.');
      go('/', { replace: true });
    }
  });
}

export function newHabitView(root) {
  const show = (templateId) => {
    if (!templateId) {
      pickerView(root, (id) => {
        show(id);
        window.scrollTo(0, 0);
      });
    } else {
      formView(root, { templateId, onChangeTemplate: () => show(null) });
    }
  };
  show(null);
}

export function editHabitView(root, id) {
  const habit = getHabit(id);
  if (!habit) {
    go('/', { replace: true });
    return;
  }
  formView(root, { habit });
}
