const API_URL = 'http://localhost:3000/api/tasks';
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// 1. READ: Ambil dan tampilkan semua tugas saat halaman dibuka
async function fetchTasks() {
  const response = await fetch(API_URL);
  const tasks = await response.json();

  taskList.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    
    li.innerHTML = `
      <span class="task-title ${task.isDone ? 'completed' : ''}" 
            onclick="toggleTask(${task.id}, ${!task.isDone})">
        ${task.title}
      </span>
      <div class="actions">
        <button class="btn-edit" onclick="editTask(${task.id}, '${task.title}')">Edit</button>
        <button class="btn-delete" onclick="deleteTask(${task.id})">Hapus</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

// 2. CREATE: Tambah tugas baru
taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = taskInput.value;

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });

  taskInput.value = '';
  fetchTasks();
});

// 3a. UPDATE Status (Coret tugas selesai/belum)
async function toggleTask(id, isDone) {
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ isDone })
  });
  fetchTasks();
}

// 3b. UPDATE Judul Tugas
async function editTask(id, oldTitle) {
  const newTitle = prompt('Ubah nama tugas:', oldTitle);
  if (newTitle && newTitle.trim() !== '') {
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle })
    });
    fetchTasks();
  }
}

// 4. DELETE: Hapus tugas
async function deleteTask(id) {
  if (confirm('Yakin ingin menghapus tugas ini?')) {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
    fetchTasks();
  }
}

// Jalankan pertama kali
fetchTasks();