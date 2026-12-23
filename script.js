const modesContainer = document.getElementById("modes-container");
const quoteDisplay = document.getElementById("quote-display");
const inputField = document.getElementById("input-field");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const mistakesEl = document.getElementById("mistakes");
const progressFill = document.getElementById("progress-fill");
const paraCounter = document.getElementById("para-counter");
const bestWpmBadge = document.getElementById("best-wpm-badge");
const typingBox = document.getElementById("typing-box");
const soundSelect = document.getElementById("sound-select");
const installBtn = document.getElementById("install-btn");

const restartBtn = document.getElementById("restart-btn");
const nextBtn = document.getElementById("next-btn");
const timeBtns = document.querySelectorAll(".time-btn");

const resultModal = document.getElementById("result-modal");
const resultModeInfo = document.getElementById("result-mode-info");
const resWpm = document.getElementById("res-wpm");
const resAcc = document.getElementById("res-acc");
const resCpm = document.getElementById("res-cpm");
const resMistakes = document.getElementById("res-mistakes");
const resRecordMsg = document.getElementById("res-record-msg");
const modalRetryBtn = document.getElementById("modal-retry-btn");
const modalNextBtn = document.getElementById("modal-next-btn");

const STORAGE_KEY = "speedtype_pro_best_wpm";

let currentMode = "english";
let currentParaIndex = 0;
let timer = null;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0;
let prevTypedLength = 0;
let mistakes = 0;
let isTyping = false;
let deferredPrompt = null;

// ==================== PWA Registration & Install Prompt ====================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.log("SW registration skipped:", err.message);
    });
  });
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  if (installBtn) {
    installBtn.classList.remove("hidden");
  }
});

if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.classList.add("hidden");
  });
}

window.addEventListener("appinstalled", () => {
  if (installBtn) installBtn.classList.add("hidden");
});

// ==================== Sound Pack Sync ====================
soundSelect.value = soundEngine.pack;
soundSelect.addEventListener("change", (e) => {
  soundEngine.setPack(e.target.value);
  inputField.focus();
});

function triggerShake() {
  typingBox.classList.remove("shake");
  void typingBox.offsetWidth;
  typingBox.classList.add("shake");
}

function getBestScores() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function updateBestBadge() {
  const scores = getBestScores();
  const modeBest = scores[currentMode] || 0;
  bestWpmBadge.innerText = `🏆 Best: ${modeBest} WPM`;
}

// Render all 10 mode buttons from TYPING_DATA
function renderModeButtons() {
  modesContainer.innerHTML = "";
  Object.keys(TYPING_DATA).forEach((modeKey) => {
    const mode = TYPING_DATA[modeKey];
    const btn = document.createElement("button");
    btn.className = modeKey === currentMode ? "mode-btn active" : "mode-btn";
    btn.dataset.mode = modeKey;
    btn.innerText = `${mode.icon} ${mode.label}`;

    btn.addEventListener("click", () => {
      currentMode = modeKey;
      currentParaIndex = 0;
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      updateBestBadge();
      resetGame(false);
    });

    modesContainer.appendChild(btn);
  });
}

function loadParagraph(advance = false) {
  const list = TYPING_DATA[currentMode].paragraphs;
  if (advance) {
    currentParaIndex = (currentParaIndex + 1) % list.length;
  }

  const text = list[currentParaIndex];
  quoteDisplay.innerHTML = "";

  text.split("").forEach((char) => {
    const span = document.createElement("span");
    span.innerText = char;
    quoteDisplay.appendChild(span);
  });

  quoteDisplay.querySelectorAll("span")[0].classList.add("current");
  paraCounter.innerText = `Text ${currentParaIndex + 1} / ${list.length}`;
  progressFill.style.width = "0%";
  inputField.focus();
}

function initTyping() {
  const characters = quoteDisplay.querySelectorAll("span");
  const typedValue = inputField.value;

  if (timeLeft <= 0) return;

  if (!isTyping && typedValue.length > 0) {
    timer = setInterval(startTimer, 1000);
    isTyping = true;
  }

  if (typedValue.length < prevTypedLength) {
    soundEngine.playBackspace();
  } else if (typedValue.length > prevTypedLength) {
    const latestIdx = typedValue.length - 1;
    if (latestIdx < characters.length) {
      if (characters[latestIdx].innerText === typedValue[latestIdx]) {
        soundEngine.playCorrect();
      } else {
        soundEngine.playMistake();
        triggerShake();
      }
    }
  }
  prevTypedLength = typedValue.length;

  mistakes = 0;
  charIndex = Math.min(typedValue.length, characters.length);

  characters.forEach((span, idx) => {
    span.classList.remove("correct", "incorrect", "current");
    if (idx < charIndex) {
      if (span.innerText === typedValue[idx]) {
        span.classList.add("correct");
      } else {
        span.classList.add("incorrect");
        mistakes++;
      }
    }
  });

  if (charIndex < characters.length) {
    characters[charIndex].classList.add("current");
  }

  const progressPercent = Math.round((charIndex / characters.length) * 100);
  progressFill.style.width = `${progressPercent}%`;

  updateStats();

  if (charIndex === characters.length) {
    finishTest();
  }
}

function startTimer() {
  if (timeLeft > 0) {
    timeLeft--;
    timeEl.innerText = `${timeLeft}s`;
    if (timeLeft > 0 && timeLeft <= 5) {
      soundEngine.playTick();
    }
    updateStats();
    if (timeLeft === 0) {
      finishTest();
    }
  }
}

function calculateMetrics() {
  const timeElapsed = Math.max(maxTime - timeLeft, 1);
  const correctChars = Math.max(charIndex - mistakes, 0);
  const wpm = Math.round((correctChars / 5) / (timeElapsed / 60));
  const cpm = Math.round(correctChars / (timeElapsed / 60));
  const accuracy = charIndex > 0 ? Math.round((correctChars / charIndex) * 100) : 100;

  return {
    wpm: Number.isFinite(wpm) && wpm > 0 ? wpm : 0,
    cpm: Number.isFinite(cpm) && cpm > 0 ? cpm : 0,
    accuracy
  };
}

function updateStats() {
  const { wpm, accuracy } = calculateMetrics();
  wpmEl.innerText = isTyping ? wpm : 0;
  accuracyEl.innerText = `${accuracy}%`;
  mistakesEl.innerText = mistakes;
}

function finishTest() {
  clearInterval(timer);
  inputField.disabled = true;

  const { wpm, cpm, accuracy } = calculateMetrics();
  const modeInfo = TYPING_DATA[currentMode];

  const scores = getBestScores();
  const prevBest = scores[currentMode] || 0;
  let isNewRecord = false;
  let recordText = "";

  if (wpm > prevBest) {
    isNewRecord = true;
    scores[currentMode] = wpm;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
    updateBestBadge();
    recordText = `🔥 New Personal Best in ${modeInfo.label}!`;
  } else {
    recordText = `Mode Best: ${prevBest} WPM — Keep pushing!`;
  }

  soundEngine.playFinish(isNewRecord);

  resultModeInfo.innerText = `Mode: ${modeInfo.icon} ${modeInfo.label} • Text ${currentParaIndex + 1} / ${modeInfo.paragraphs.length}`;
  resWpm.innerText = wpm;
  resAcc.innerText = `${accuracy}%`;
  resCpm.innerText = cpm;
  resMistakes.innerText = mistakes;
  resRecordMsg.innerText = recordText;

  resultModal.classList.remove("hidden");
}

function resetGame(advanceParagraph = false) {
  clearInterval(timer);
  timeLeft = maxTime;
  charIndex = 0;
  prevTypedLength = 0;
  mistakes = 0;
  isTyping = false;
  soundEngine.combo = 0;

  inputField.disabled = false;
  inputField.value = "";
  timeEl.innerText = `${timeLeft}s`;
  wpmEl.innerText = 0;
  accuracyEl.innerText = "100%";
  mistakesEl.innerText = 0;
  typingBox.classList.remove("shake");
  resultModal.classList.add("hidden");

  loadParagraph(advanceParagraph);
}

inputField.addEventListener("paste", (e) => e.preventDefault());

timeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    timeBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    maxTime = Number(btn.dataset.time);
    resetGame(false);
  });
});

typingBox.addEventListener("click", () => inputField.focus());
inputField.addEventListener("input", initTyping);
restartBtn.addEventListener("click", () => resetGame(false));
nextBtn.addEventListener("click", () => resetGame(true));
modalRetryBtn.addEventListener("click", () => resetGame(false));
modalNextBtn.addEventListener("click", () => resetGame(true));

renderModeButtons();
updateBestBadge();
loadParagraph(false);
