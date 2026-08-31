// Counter Pro - Interactive Multi-Tally Engine
document.addEventListener("DOMContentLoaded", function() {
  // Default State
  const DEFAULT_COUNTERS = [
    { id: "1", title: "Daily Water 💧", count: 0, goal: 8, step: 1 },
    { id: "2", title: "Workout Reps 🏋️", count: 0, goal: 50, step: 5 },
    { id: "3", title: "Habit Streak 🔥", count: 0, goal: 30, step: 1 }
  ];

  let counters = JSON.parse(localStorage.getItem("counter_pro_data")) || DEFAULT_COUNTERS;
  let activeId = localStorage.getItem("counter_pro_active_id") || counters[0].id;
  let historyLogs = JSON.parse(localStorage.getItem("counter_pro_history")) || [];
  let currentStep = 1;
  let soundEnabled = true;

  // DOM Elements
  const tabsList = document.getElementById("tabsList");
  const addCounterBtn = document.getElementById("addCounterBtn");
  const counterTitle = document.getElementById("counterTitle");
  const deleteCounterBtn = document.getElementById("deleteCounterBtn");
  const countDisplay = document.getElementById("countDisplay");
  const goalDisplay = document.getElementById("goalDisplay");
  const goalInput = document.getElementById("goalInput");
  const progressFill = document.getElementById("progressFill");
  const incBtn = document.getElementById("incBtn");
  const decBtn = document.getElementById("decBtn");
  const resetBtn = document.getElementById("resetBtn");
  const historyList = document.getElementById("historyList");
  const exportCsvBtn = document.getElementById("exportCsvBtn");
  const clearLogBtn = document.getElementById("clearLogBtn");
  const soundToggle = document.getElementById("soundToggle");
  const stepButtons = document.querySelectorAll(".step-btn");

  const CIRCUMFERENCE = 2 * Math.PI * 95; // r = 95 -> ~596.9

  // Audio Synthesizer
  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
  }

  function playBeep(freq = 440, duration = 0.08) {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  }

  // Active Counter Getter
  function getActiveCounter() {
    return counters.find(c => c.id === activeId) || counters[0];
  }

  // Save State
  function saveState() {
    localStorage.setItem("counter_pro_data", JSON.stringify(counters));
    localStorage.setItem("counter_pro_active_id", activeId);
    localStorage.setItem("counter_pro_history", JSON.stringify(historyLogs));
  }

  // Render Tabs
  function renderTabs() {
    tabsList.innerHTML = "";
    counters.forEach(c => {
      const pill = document.createElement("button");
      pill.className = `tab-pill ${c.id === activeId ? "active" : ""}`;
      pill.textContent = c.title;
      pill.addEventListener("click", () => {
        activeId = c.id;
        renderActiveCounter();
        renderTabs();
        saveState();
      });
      tabsList.appendChild(pill);
    });
  }

  // Render Active Counter
  function renderActiveCounter() {
    const c = getActiveCounter();
    counterTitle.value = c.title;
    countDisplay.textContent = c.count;
    goalInput.value = c.goal;
    goalDisplay.innerHTML = `Goal: <span>${c.goal}</span>`;

    // Calculate circular progress
    const ratio = Math.min(Math.max(c.count / (c.goal || 1), 0), 1);
    const offset = CIRCUMFERENCE - ratio * CIRCUMFERENCE;
    progressFill.style.strokeDashoffset = offset;

    // Trigger celebration if goal just reached
    if (c.count >= c.goal && c.count > 0 && ratio === 1) {
      triggerGoalConfetti();
    }
  }

  // Render History
  function renderHistory() {
    historyList.innerHTML = "";
    if (historyLogs.length === 0) {
      historyList.innerHTML = "<div style='color: #64748b; font-size: 0.75rem; text-align: center; padding: 0.5rem;'>No activity recorded yet.</div>";
      return;
    }

    historyLogs.slice(0, 10).forEach(log => {
      const item = document.createElement("div");
      item.className = "history-item";
      item.innerHTML = `
        <span><strong>${log.counter}</strong> (${log.action})</span>
        <span class="val ${log.type}">${log.count}</span>
        <small style="color: #64748b">${log.time}</small>
      `;
      historyList.appendChild(item);
    });
  }

  // Log Activity
  function addLog(action, type) {
    const c = getActiveCounter();
    const log = {
      id: Date.now(),
      counter: c.title,
      action,
      type,
      count: c.count,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    historyLogs.unshift(log);
    if (historyLogs.length > 50) historyLogs.pop();
    renderHistory();
    saveState();
  }

  // Confetti on Goal
  function triggerGoalConfetti() {
    if (typeof confetti === "function") {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  }

  // Increment / Decrement / Reset Operations
  function increment(step = currentStep) {
    const c = getActiveCounter();
    c.count += step;
    playBeep(520, 0.08);
    renderActiveCounter();
    addLog(`+${step}`, "inc");
    saveState();
  }

  function decrement(step = currentStep) {
    const c = getActiveCounter();
    c.count = Math.max(0, c.count - step);
    playBeep(320, 0.08);
    renderActiveCounter();
    addLog(`-${step}`, "dec");
    saveState();
  }

  function reset() {
    const c = getActiveCounter();
    c.count = 0;
    playBeep(220, 0.12);
    renderActiveCounter();
    addLog("Reset", "reset");
    saveState();
  }

  // Event Listeners
  incBtn.addEventListener("click", () => increment());
  decBtn.addEventListener("click", () => decrement());
  resetBtn.addEventListener("click", reset);

  // Step Selectors
  stepButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      stepButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentStep = parseInt(btn.dataset.step) || 1;
    });
  });

  // Rename Counter
  counterTitle.addEventListener("change", () => {
    const c = getActiveCounter();
    c.title = counterTitle.value.trim() || "Untitled Counter";
    renderTabs();
    saveState();
  });

  // Update Goal
  goalInput.addEventListener("change", () => {
    const c = getActiveCounter();
    c.goal = parseInt(goalInput.value) || 100;
    renderActiveCounter();
    saveState();
  });

  // Add Counter
  addCounterBtn.addEventListener("click", () => {
    const newId = String(Date.now());
    const newCounter = {
      id: newId,
      title: `Counter #${counters.length + 1}`,
      count: 0,
      goal: 100,
      step: 1
    };
    counters.push(newCounter);
    activeId = newId;
    renderTabs();
    renderActiveCounter();
    saveState();
  });

  // Delete Counter
  deleteCounterBtn.addEventListener("click", () => {
    if (counters.length <= 1) {
      alert("You must have at least one counter!");
      return;
    }
    counters = counters.filter(c => c.id !== activeId);
    activeId = counters[0].id;
    renderTabs();
    renderActiveCounter();
    saveState();
  });

  // Sound Toggle
  soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggle.innerHTML = soundEnabled 
      ? '<i class="bi bi-volume-up-fill"></i>' 
      : '<i class="bi bi-volume-mute-fill"></i>';
  });

  // Clear Log
  clearLogBtn.addEventListener("click", () => {
    historyLogs = [];
    renderHistory();
    saveState();
  });

  // Export CSV
  exportCsvBtn.addEventListener("click", () => {
    if (historyLogs.length === 0) {
      alert("No activity logs to export!");
      return;
    }
    let csv = "Counter,Action,Count Value,Timestamp\n";
    historyLogs.forEach(l => {
      csv += `"${l.counter}","${l.action}",${l.count},"${l.time}"\n`;
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `counter_pro_export_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  // Keyboard Shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    if (e.code === "Space" || e.code === "ArrowUp") {
      e.preventDefault();
      increment();
    } else if (e.code === "ArrowDown") {
      e.preventDefault();
      decrement();
    } else if (e.key.toLowerCase() === "r") {
      e.preventDefault();
      reset();
    }
  });

  // Initial Load
  renderTabs();
  renderActiveCounter();
  renderHistory();
});