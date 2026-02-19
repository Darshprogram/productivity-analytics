let logs = JSON.parse(localStorage.getItem("logs")) || [];
let goals = JSON.parse(localStorage.getItem("goals")) || {
  tasks: 5,
  focus: 120,
  habit: 80
};

function saveGoals() {
  const tasks = parseInt(goalTasks.value);
  const focus = parseInt(goalFocus.value);
  const habit = parseInt(goalHabit.value);

  if (!tasks || !focus || !habit) {
    goalFeedback.innerText = "Please fill all goal fields.";
    return;
  }

  goals = { tasks, focus, habit };
  localStorage.setItem("goals", JSON.stringify(goals));
  goalFeedback.innerText = "Goals saved successfully.";
}

function calculateScore(log) {
  let score = 0;

  score += Math.min((log.tasks / goals.tasks) * 40, 40);
  score += Math.min((log.focus / goals.focus) * 30, 30);
  score += Math.min((log.habit / goals.habit) * 20, 20);
  score -= log.missed * 5;

  return Math.max(0, Math.round(score));
}

function addLog() {
  if (!date.value || !tasks.value || !focus.value || !habit.value) {
    logFeedback.innerText = "Please fill required fields.";
    return;
  }

  const log = {
    id: Date.now(),
    date: date.value,
    tasks: parseInt(tasks.value),
    focus: parseInt(focus.value),
    habit: parseInt(habit.value),
    missed: parseInt(missed.value) || 0,
    note: note.value || ""
  };

  log.score = calculateScore(log);

  logs.push(log);
  logs.sort((a,b) => new Date(a.date) - new Date(b.date));

  localStorage.setItem("logs", JSON.stringify(logs));

  renderLogs();
  calculateStreak();
  renderHeatmap();

  logFeedback.innerText = "Log added.";
}

function deleteLog(id) {
  logs = logs.filter(log => log.id !== id);
  localStorage.setItem("logs", JSON.stringify(logs));
  renderLogs();
  calculateStreak();
  renderHeatmap();
}

function renderLogs() {
  logsContainer = document.getElementById("logs");
  logsContainer.innerHTML = "";

  if (logs.length === 0) {
    logsContainer.innerHTML = "<p>No logs yet.</p>";
    return;
  }

  logs.forEach(log => {
    logsContainer.innerHTML += `
      <div class="log-card">
        <h3>${log.date}</h3>
        <p>${log.note}</p>

        <div class="progress">
          <div class="bar" style="width:${log.score}%"></div>
        </div>

        <p><strong>Score:</strong> ${log.score}</p>
        <button onclick="deleteLog(${log.id})">Delete</button>
      </div>
    `;
  });
}

function calculateStreak() {
  let streak = 0;
  for (let i = logs.length - 1; i >= 0; i--) {
    if (logs[i].score >= 70) streak++;
    else break;
  }

  animateStreak(streak);
}

function animateStreak(target) {
  let current = 0;
  const interval = setInterval(() => {
    document.getElementById("streak").innerText = current;
    if (current >= target) clearInterval(interval);
    current++;
  }, 50);
}

function renderHeatmap() {
  const heatmap = document.getElementById("heatmap");
  heatmap.innerHTML = "";

  const last30 = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    last30.push(d.toISOString().split("T")[0]);
  }

  last30.forEach(date => {
    const log = logs.find(l => l.date === date);
    const intensity = log ? log.score : 0;

    heatmap.innerHTML += `
      <div class="heat-box" 
           style="background: rgba(0,255,150,${intensity/100})"
           title="${date} - ${intensity}">
      </div>
    `;
  });
}

renderLogs();
calculateStreak();
renderHeatmap();

