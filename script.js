let remainingSeconds = 0;
let timerInterval = null;
let studyActive = false;
let blockedSites = [];

function startTimer() {
  const minutes = parseInt(document.getElementById("minutesInput").value);
  if (!minutes || minutes <= 0) return alert("Enter valid minutes");

  remainingSeconds = minutes * 60;
  studyActive = true;
  updateDisplay();

  timerInterval = setInterval(() => {
    remainingSeconds--;
    updateDisplay();

    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      studyActive = false;
      alert("Study session over! Great work!");
    }
  }, 1000);
}

function updateDisplay() {
  const m = Math.floor(remainingSeconds / 60).toString().padStart(2, "0");
  const s = (remainingSeconds % 60).toString().padStart(2, "0");
  document.getElementById("display").innerText = `${m}:${s}`;
}

function addBlockedSite() {
  const site = document.getElementById("siteInput").value.trim();
  if (!site) return;

  blockedSites.push(site);
  renderBlockedList();
  document.getElementById("siteInput").value = "";
}

function renderBlockedList() {
  const list = document.getElementById("blockedList");
  list.innerHTML = "";
  blockedSites.forEach(s => {
    const li = document.createElement("li");
    li.innerText = s;
    list.appendChild(li);
  });
}

// STRICT MODE - Warn every time tab is switched

document.addEventListener("visibilitychange", () => {
  const strictEnabled = document.getElementById("strictMode").checked;

  if (studyActive && strictEnabled && document.hidden) {
    const overlay = document.getElementById("overlay");
    overlay.style.display = "flex";

    setTimeout(() => {
      overlay.style.display = "none";
    }, 2000);
  }
});
