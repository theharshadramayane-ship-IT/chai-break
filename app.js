con// Chai Break ☕ — Fair chai rotation tracker
// Docs: see README.md

const STORAGE_KEY = "chaiBreakData";
const MAX_HISTORY = 30;

let state = {
  members: [],
  currentIndex: 0,
  history: [],
};

// ---------- Storage ----------
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) state = { ...state, ...JSON.parse(raw) };
  } catch (e) {
    console.warn("Could not load state:", e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Could not save state:", e);
  }
}

// ---------- Rendering ----------
function render() {
  renderMembers();
  renderTurn();
  renderHistory();
}

function renderMembers() {
  const list = document.getElementById("members-list");
  list.innerHTML = "";

  if (state.members.length === 0) {
    list.innerHTML = '<li class="empty">Koi member nahi — add karo!</li>';
    return;
  }

  state.members.forEach((name, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${escapeHtml(name)}</span>
      <button class="remove-btn" data-index="${i}" aria-label="Remove ${name}">×</button>
    `;
    list.appendChild(li);
  });

  list.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => removeMember(Number(btn.dataset.index)));
  });
}

function renderTurn() {
  const turnName = document.getElementById("turn-name");
  const doneBtn = document.getElementById("done-btn");

  if (state.members.length === 0) {
    turnName.textContent = "Koi member nahi";
    doneBtn.disabled = true;
    return;
  }

  if (state.currentIndex >= state.members.length) {
    state.currentIndex = 0;
  }

  turnName.textContent = state.members[state.currentIndex];
  doneBtn.disabled = false;
}

function renderHistory() {
  const list = document.getElementById("history-list");
  list.innerHTML = "";

  if (state.history.length === 0) {
    list.innerHTML = '<li class="empty">Abhi tak koi chai nahi bani ☕</li>';
    return;
  }

  // Most recent first
  [...state.history].reverse().forEach((entry) => {
    const li = document.createElement("li");
    const date = new Date(entry.date);
    li.innerHTML = `
      <span>${escapeHtml(entry.name)}</span>
      <span class="history-date">${formatDate(date)}</span>
    `;
    list.appendChild(li);
  });
}

// ---------- Actions ----------
function addMember(name) {
  const trimmed = name.trim();
  if (!trimmed) return;
  if (state.members.includes(trimmed)) {
    alert("Ye member already hai!");
    return;
  }
  state.members.push(trimmed);
  saveState();
  render();
}

function removeMember(index) {
  if (!confirm(`Remove ${state.members[index]}?`)) return;
  state.members.splice(index, 1);
  if (state.currentIndex >= state.members.length) {
    state.currentIndex = 0;
  }
  saveState();
  render();
}

function markDone() {
  if (state.members.length === 0) return;

  const name = state.members[state.currentIndex];
  state.history.push({ name, date: new Date().toISOString() });
  if (state.history.length > MAX_HISTORY) {
    state.history = state.history.slice(-MAX_HISTORY);
  }

  state.currentIndex = (state.currentIndex + 1) % state.members.length;
  saveState();
  render();
}

function resetAll() {
  if (!confirm("Sab data delete ho jaayega. Sure?")) return;
  state = { members: [], currentIndex: 0, history: [] };
  saveState();
  render();
}

// ---------- Helpers ----------
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function formatDate(date) {
  const today = new Date();
  const isToday = date.toDateString() === today.toDateString();
  const time = date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  if (isToday) return `Today ${time}`;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) + ` ${time}`;
}

// ---------- Init ----------
function init() {
  loadState();

  document.getElementById("add-member-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("member-input");
    addMember(input.value);
    input.value = "";
    input.focus();
  });

  document.getElementById("done-btn").addEventListener("click", markDone);
  document.getElementById("reset-btn").addEventListener("click", resetAll);

  render();
}

init();