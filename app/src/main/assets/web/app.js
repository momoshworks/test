(() => {
  const TASKS_KEY = "starter_tasks_v1";
  const NOTES_KEY = "starter_notes_v1";
  const THEME_KEY = "starter_theme_v1";
  const ACCENT_KEY = "starter_accent_v1";

  const $ = (id) => document.getElementById(id);

  let tasks = JSON.parse(localStorage.getItem(TASKS_KEY) || "[]");

  function saveTasks() {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    renderTasks();
  }

  function renderTasks() {
    const list = $("taskList");
    list.innerHTML = "";

    tasks.forEach((task, idx) => {
      const li = document.createElement("li");
      li.className = "task-item" + (task.done ? " done" : "");

      const chk = document.createElement("input");
      chk.type = "checkbox";
      chk.checked = task.done;
      chk.addEventListener("change", () => {
        tasks[idx].done = chk.checked;
        saveTasks();
      });

      const span = document.createElement("span");
      span.textContent = task.text;

      const del = document.createElement("button");
      del.className = "del-btn";
      del.type = "button";
      del.textContent = "×";
      del.addEventListener("click", () => {
        tasks.splice(idx, 1);
        saveTasks();
      });

      li.append(chk, span, del);
      list.appendChild(li);
    });

    const total = tasks.length;
    const done = tasks.filter((t) => t.done).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    $("statTotal").textContent = String(total);
    $("statDone").textContent = String(done);
    $("statStreak").textContent = `${pct}%`;
    $("emptyState").style.display = total ? "none" : "block";
  }

  $("todayLabel").textContent = new Date().toLocaleDateString("ar-EG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  $("quickForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = $("quickInput").value.trim();
    if (!val) return;
    tasks.unshift({ text: val, done: false });
    $("quickInput").value = "";
    saveTasks();
  });

  $("clearDoneBtn").addEventListener("click", () => {
    tasks = tasks.filter((t) => !t.done);
    saveTasks();
  });

  // Notes
  const notesArea = $("notesArea");
  notesArea.value = localStorage.getItem(NOTES_KEY) || "";
  notesArea.addEventListener("input", () => {
    localStorage.setItem(NOTES_KEY, notesArea.value);
    $("noteSaved").textContent = "تم الحفظ ✓";
  });
  $("clearNoteBtn").addEventListener("click", () => {
    notesArea.value = "";
    localStorage.removeItem(NOTES_KEY);
    $("noteSaved").textContent = "تم المسح";
  });

  // Bottom navigation
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.id === btn.dataset.tab));
      $("pageTitle").textContent = btn.dataset.title;
    });
  });

  // Theme & Accent
  function applyTheme(mode) {
    document.body.classList.toggle("light", mode === "light");
    $("themeBtn").textContent = mode === "light" ? "☀️" : "🌙";
    localStorage.setItem(THEME_KEY, mode);
  }
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");
  $("themeBtn").addEventListener("click", () => {
    applyTheme(document.body.classList.contains("light") ? "dark" : "light");
  });

  function applyAccent(color) {
    document.documentElement.style.setProperty("--accent", color);
    document.querySelectorAll(".swatch").forEach((s) => s.classList.toggle("active", s.dataset.color === color));
    localStorage.setItem(ACCENT_KEY, color);
  }
  applyAccent(localStorage.getItem(ACCENT_KEY) || "#6366f1");
  document.querySelectorAll(".swatch").forEach((s) => {
    s.addEventListener("click", () => applyAccent(s.dataset.color));
  });

  renderTasks();
})();
