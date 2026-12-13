// TaskFlow – menedżer zadań (HTML5 + CSS3 + JavaScript, bez bibliotek)
'use strict';

const STORAGE_KEY = 'taskflow.tasks';
const PRIORITY_LABEL = { high: 'Wysoki', medium: 'Średni', low: 'Niski' };

const state = {
  tasks: loadTasks(),
  status: 'all',      // FR-07: all | active | done
  priority: 'all',    // FR-07: all | high | medium | low
  query: '',          // FR-08
  editingId: null     // FR-05
};

// ---------- FR-04: trwały zapis w localStorage ----------
function loadTasks() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return []; // uszkodzone dane nie blokują aplikacji
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
}

// ---------- elementy DOM ----------
const $ = (sel) => document.querySelector(sel);
const form = $('#task-form');
const titleInput = $('#title');
const descInput = $('#description');
const priorityInput = $('#priority');
const dueInput = $('#due');
const titleError = $('#title-error');
const submitBtn = $('#submit-btn');
const cancelBtn = $('#cancel-btn');
const formTitle = $('#form-title');
const list = $('#task-list');
const empty = $('#empty');
const counter = $('#counter');

// ---------- FR-01 / FR-05: dodawanie i edycja ----------
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  if (!title) {
    titleError.hidden = false;
    titleInput.classList.add('invalid');
    titleInput.focus();
    return;
  }
  titleError.hidden = true;
  titleInput.classList.remove('invalid');

  const data = {
    title,
    description: descInput.value.trim(),
    priority: priorityInput.value,
    due: dueInput.value || null
  };

  if (state.editingId) {
    const task = state.tasks.find((t) => t.id === state.editingId);
    if (task) Object.assign(task, data);
  } else {
    state.tasks.unshift({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      done: false,
      createdAt: new Date().toISOString(),
      ...data
    });
  }
  saveTasks();
  resetForm();
  render();
});

cancelBtn.addEventListener('click', resetForm);

function startEdit(id) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;
  state.editingId = id;
  titleInput.value = task.title;
  descInput.value = task.description;
  priorityInput.value = task.priority;
  dueInput.value = task.due || '';
  formTitle.textContent = 'Edytuj zadanie';
  submitBtn.textContent = 'Zapisz zmiany';
  cancelBtn.hidden = false;
  titleInput.focus();
}

function resetForm() {
  form.reset();
  priorityInput.value = 'medium';
  state.editingId = null;
  formTitle.textContent = 'Nowe zadanie';
  submitBtn.textContent = 'Dodaj zadanie';
  cancelBtn.hidden = true;
  titleError.hidden = true;
  titleInput.classList.remove('invalid');
}

// ---------- FR-03 / FR-06: wykonanie i usuwanie (delegacja zdarzeń) ----------
list.addEventListener('click', (e) => {
  const item = e.target.closest('.task');
  if (!item) return;
  const id = item.dataset.id;

  if (e.target.matches('input[type="checkbox"]')) {
    const task = state.tasks.find((t) => t.id === id);
    task.done = e.target.checked;
    saveTasks();
    render();
  } else if (e.target.matches('[data-action="edit"]')) {
    startEdit(id);
  } else if (e.target.matches('[data-action="delete"]')) {
    const task = state.tasks.find((t) => t.id === id);
    if (confirm(`Usunąć zadanie „${task.title}”?`)) {
      state.tasks = state.tasks.filter((t) => t.id !== id);
      if (state.editingId === id) resetForm();
      saveTasks();
      render();
    }
  }
});

// ---------- FR-07 / FR-08: filtry i wyszukiwanie ----------
document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    state.status = chip.dataset.status;
    render();
  });
});
$('#priority-filter').addEventListener('change', (e) => {
  state.priority = e.target.value;
  render();
});
$('#search').addEventListener('input', (e) => {
  state.query = e.target.value.trim().toLowerCase();
  render();
});

function visibleTasks() {
  return state.tasks.filter((t) => {
    if (state.status === 'active' && t.done) return false;
    if (state.status === 'done' && !t.done) return false;
    if (state.priority !== 'all' && t.priority !== state.priority) return false;
    if (state.query) {
      const text = (t.title + ' ' + t.description).toLowerCase();
      if (!text.includes(state.query)) return false;
    }
    return true;
  });
}

// ---------- FR-02: renderowanie listy ----------
function isOverdue(task) {
  if (!task.due || task.done) return false;
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  return task.due < today; // porównanie dat w strefie lokalnej użytkownika
}

function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function render() {
  const tasks = visibleTasks();
  list.innerHTML = tasks.map((t) => {
    const overdue = isOverdue(t);
    return `
      <li class="task p-${t.priority}${t.done ? ' done' : ''}${overdue ? ' overdue' : ''}" data-id="${t.id}">
        <input type="checkbox" ${t.done ? 'checked' : ''} aria-label="Oznacz jako wykonane">
        <div>
          <p class="task-title">${escapeHtml(t.title)}</p>
          ${t.description ? `<p class="task-desc">${escapeHtml(t.description)}</p>` : ''}
          <div class="meta">
            <span class="badge ${t.priority}">${PRIORITY_LABEL[t.priority]}</span>
            ${t.due ? `<span class="due${overdue ? ' late' : ''}">${overdue ? 'Po terminie: ' : 'Termin: '}${formatDate(t.due)}</span>` : ''}
          </div>
        </div>
        <div class="task-actions">
          <button class="icon-btn" data-action="edit" title="Edytuj">Edytuj</button>
          <button class="icon-btn danger" data-action="delete" title="Usuń">Usuń</button>
        </div>
      </li>`;
  }).join('');

  empty.hidden = tasks.length > 0;
  const active = state.tasks.filter((t) => !t.done).length;
  counter.textContent = `${active} aktywnych / ${state.tasks.length} łącznie`;
}

// ---------- FR-11: tryb ciemny ----------
const THEME_KEY = 'taskflow.theme';
const themeToggle = $('#theme-toggle');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === 'dark';
  themeToggle.textContent = dark ? '☀️ Tryb jasny' : '🌙 Tryb ciemny';
  themeToggle.setAttribute('aria-pressed', String(dark));
}

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

applyTheme(document.documentElement.dataset.theme || 'light');
render();
