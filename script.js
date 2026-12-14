const STORAGE_KEY = "todo_kuliah_v4";
const SEED_KEY = "todo_kuliah_v4_seeded";

let tasks = [];
let currentFilter = "all";

// Ambil data dari browser
function loadTasks() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) tasks = parsed;
    }
    // Contoh tugas, hanya muncul saat pertama kali dibuka
    if (tasks.length === 0 && !localStorage.getItem(SEED_KEY)) {
      tasks = [
        { id: 1, name: "Menyelesaikan laporan praktikum Basis Data", course: "", priority: "Tinggi", deadline: "2026-12-10", completed: false },
        { id: 2, name: "Membuat slide presentasi kelompok PBO", course: "", priority: "Sedang", deadline: "2026-12-12", completed: false },
        { id: 3, name: "Push project To-Do List ke GitHub & Vercel", course: "", priority: "Rendah", deadline: "2026-12-14", completed: true }
      ];
      localStorage.setItem(SEED_KEY, "1");
      saveTasks();
    }
  } catch (error) {
    console.error("Gagal membaca tugas:", error);
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    alert("Tugas gagal disimpan. Periksa penyimpanan browser.");
  }
}

function todayString() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + m + "-" + day;
}

function formatDate(str) {
  if (!str) return "-";
  const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const [y, m, d] = str.split("-");
  return parseInt(d, 10) + " " + bulan[parseInt(m, 10) - 1] + " " + y;
}

// Tambah tugas
document.getElementById("taskForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("taskName").value.trim();
  if (!name) return;

  tasks.push({
    id: Date.now() + Math.random(),
    name: name,
    course: document.getElementById("course").value.trim(),
    priority: document.getElementById("priority").value,
    deadline: document.getElementById("deadline").value,
    completed: false
  });

  saveTasks();
  this.reset();
  document.getElementById("priority").value = "Sedang";
  renderTasks();
});

function toggleTask(id) {
  tasks = tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t));
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  if (!confirm("Yakin ingin menghapus tugas ini?")) return;
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

// Filter
document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", function () {
    currentFilter = this.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(b => b.classList.remove("active"));
    this.classList.add("active");
    renderTasks();
  });
});

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  document.getElementById("total").textContent = tasks.length;
  document.getElementById("active").textContent = tasks.filter(t => !t.completed).length;
  document.getElementById("done").textContent = tasks.filter(t => t.completed).length;

  const filtered = tasks.filter(t => {
    if (currentFilter === "active") return !t.completed;
    if (currentFilter === "done") return t.completed;
    return true;
  });

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "Belum ada tugas. Isi form di atas untuk menambah tugas pertamamu.";
    list.appendChild(empty);
    return;
  }

  const today = todayString();

  filtered.forEach(task => {
    const card = document.createElement("div");
    card.className = "task" + (task.completed ? " completed" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Tandai selesai: " + task.name);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const content = document.createElement("div");
    content.className = "task-content";

    const title = document.createElement("h3");
    title.textContent = task.name;

    const course = document.createElement("p");
    course.textContent = "Mata Kuliah: " + (task.course || "Belum dipilih");

    const priority = document.createElement("p");
    const tag = document.createElement("span");
    tag.className = "tag " + task.priority;
    tag.textContent = "Prioritas: " + task.priority;
    priority.appendChild(tag);

    const deadline = document.createElement("p");
    const late = task.deadline && task.deadline < today && !task.completed;
    deadline.textContent = "Deadline: " + formatDate(task.deadline) + (late ? " (Lewat)" : "");
    if (late) deadline.className = "late";

    content.append(title, course, priority, deadline);

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "Hapus";
    del.addEventListener("click", () => deleteTask(task.id));

    card.append(checkbox, content, del);
    list.appendChild(card);
  });
}

// Hapus semua tugas yang selesai
document.getElementById("clearDone").addEventListener("click", function () {
  if (!tasks.some(t => t.completed)) return;
  if (!confirm("Hapus semua tugas yang sudah selesai?")) return;
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  renderTasks();
});

loadTasks();
renderTasks();
