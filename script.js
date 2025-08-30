const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const themeToggle = document.getElementById('theme-toggle');
const toggleIcon = document.getElementById('toggle-icon');
const taskDate = document.getElementById('task-date');
let lastDeletedTask = null;
let undoTimeout;
const undoPopup = document.getElementById('undo-popup');
const undoBtn = document.getElementById('undo-btn');

addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  const taskTime = taskDate.value;

  if (taskText) {
    const taskItem = document.createElement('li');
    taskItem.className = 'task';

    let formattedDate = '';
    if (taskTime) {
      const date = new Date(taskTime);
      const options = { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' };
      formattedDate = `🗓 ${date.toLocaleString('en-US', options).replace(',', '')}`;
    }

    taskItem.innerHTML = `
      <div class="left">
        <input type="checkbox" onclick="toggleDone(this)">
        <div class="task-content">
          <span class="task-text">${taskText}</span>
          ${formattedDate ? `<div class="task-date">${formattedDate}</div>` : ''}
        </div>
      </div>
      <div class="right">
        <button onclick="editTask(this)">✏️</button>
        <button onclick="deleteTask(this)">❌</button>
      </div>
    `;

    taskList.appendChild(taskItem);
    taskInput.value = '';
    taskDate.value = '';
    taskDate.style.display = 'none';
  }
});

function toggleDone(checkbox) {
  checkbox.closest('li').classList.toggle('done');
}

function deleteTask(btn) {
  const taskItem = btn.closest('li');
  lastDeletedTask = taskItem.cloneNode(true);
  taskItem.remove();

  undoPopup.classList.add('show');
  clearTimeout(undoTimeout);
  undoTimeout = setTimeout(() => {
    lastDeletedTask = null;
    undoPopup.classList.remove('show');
  }, 7000);
}

function editTask(btn) {
  const taskItem = btn.closest('li');
  const span = taskItem.querySelector('.task-text');
  const originalText = span.textContent;

  const input = document.createElement('input');
  input.type = 'text';
  input.value = originalText;
  input.className = 'edit-inline';

  span.replaceWith(input);
  input.focus();

  input.addEventListener('blur', () => {
    if (input.value.trim()) {
      const newSpan = document.createElement('span');
      newSpan.className = 'task-text';
      newSpan.textContent = input.value.trim();
      input.replaceWith(newSpan);
    } else {
      taskItem.remove();
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') input.blur();
  });
}

function toggleDatePicker() {
  const dateInput = document.getElementById('task-date');
  dateInput.style.display = dateInput.style.display === 'none' ? 'block' : 'none';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    toggleIcon.textContent = '🌙';
  } else {
    toggleIcon.textContent = '☀️';
  }
});

undoBtn.addEventListener('click', () => {
  if (lastDeletedTask) {
    taskList.appendChild(lastDeletedTask);
    lastDeletedTask = null;
    undoPopup.classList.remove('show');
    clearTimeout(undoTimeout);
  }
});

new Sortable(taskList, {
  animation: 150,
  ghostClass: 'sortable-ghost'
});