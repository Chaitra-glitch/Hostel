let tasks = [];
let points = {
  JYOTHI: 0,
  CHAITRA: 0,
  SREE: 0,
};

function addTask() {
  const name = document.getElementById('taskName').value;
  const assigned = document.getElementById('assignedTo').value;
  if (!name || !assigned) {
    alert('Please enter task and assign it to someone!');
    return;
  }

  tasks.push({ name, assigned, done: false });
  document.getElementById('taskName').value = '';
  document.getElementById('assignedTo').value = '';
  renderTasks();
}

function markAsDone(index) {
  const task = tasks[index];
  if (!task.done) {
    task.done = true;
    points[task.assigned] += 1;
    renderLeaderboard();
  }
  tasks.splice(index, 1);
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById('tasks');
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.innerHTML = `${task.name} - <strong>${task.assigned}</strong> 
      <button class="done-btn" onclick="markAsDone(${index})">Done</button>`;
    list.appendChild(li);
  });
}

function renderLeaderboard() {
  const list = document.getElementById('leaderboard');
  list.innerHTML = '';

  const sorted = Object.entries(points).sort((a, b) => b[1] - a[1]);
  sorted.forEach(([name, point]) => {
    const li = document.createElement('li');
    li.textContent = `${name}: ${point} points`;
    list.appendChild(li);
  });
}

// Initial render
renderLeaderboard();
