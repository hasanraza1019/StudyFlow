
/* =========================
   🔐 SIMPLE LOGIN SYSTEM
========================= */

function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (email === "" || password === "") {
    document.getElementById("msg").innerText = "❌ Fill all fields";
    return;
  }

  // fake login (Firebase next step me hoga)
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("app").style.display = "block";

  document.getElementById("userInfo").innerText = "Welcome: " + email;
}

function signup() {
  document.getElementById("msg").innerText = "✅ Account created (demo mode)";
}

/* =========================
   ⏱ TIMER SYSTEM
========================= */

let time = 1500; // 25 min
let timer;

function updateTimer() {
  let m = Math.floor(time / 60);
  let s = time % 60;
  document.getElementById("timer").innerText =
    `${m}:${s < 10 ? "0" : ""}${s}`;
}

function startTimer() {
  clearInterval(timer);

  timer = setInterval(() => {
    if (time > 0) {
      time--;
      updateTimer();
    } else {
      clearInterval(timer);
      alert("🔥 Session Completed!");
      study += 25;
      updateUI();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  time = 1500;
  updateTimer();
}

/* =========================
   🎯 GOAL SYSTEM
========================= */

let goal = 60;
let study = 0;
let breakT = 0;

function setGoal() {
  goal = document.getElementById("goalInput").value;

  document.getElementById("goal").innerText = goal;
  updateUI();
}

/* =========================
   📊 STATS + SCORE
========================= */

function updateUI() {
  document.getElementById("study").innerText = study;
  document.getElementById("break").innerText = breakT;

  let progress = Math.round((study / goal) * 100);
  document.getElementById("progress").innerText = isNaN(progress) ? 0 : progress;

  let score = 100 - (breakT * 2);
  document.getElementById("score").innerText = score;

  updateChart();
}

/* =========================
   📈 SIMPLE GRAPH (CHART.JS)
========================= */

let chart;

function updateChart() {
  let ctx = document.getElementById("chart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Study", "Break", "Goal"],
      datasets: [{
        label: "Minutes",
        data: [study, breakT, goal]
      }]
    }
  });
}

/* INIT */
updateTimer();
updateUI();