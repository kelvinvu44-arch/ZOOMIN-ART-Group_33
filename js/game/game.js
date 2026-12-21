import { applyZoom } from "./zoom.js";
import { calculateScore } from "./scoring.js";

const MAX_ATTEMPTS = 4;
let currentAttempt = 0;

const imgEl = document.getElementById("painting-img");
const statusEl = document.getElementById("status-text");
const guessForm = document.getElementById("guess-form");
const resultBox = document.getElementById("result-box");

applyZoom(imgEl, currentAttempt);

guessForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  currentAttempt++;

  if (currentAttempt < MAX_ATTEMPTS) {
    applyZoom(imgEl, currentAttempt);
    statusEl.textContent = `Versuch ${currentAttempt + 1} / ${MAX_ATTEMPTS} – Weiter herausgezoomt`;
  } else {
    applyZoom(imgEl, MAX_ATTEMPTS - 1);
    statusEl.textContent = "Runde beendet!";
    const submitBtn = guessForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    resultBox.hidden = false;
  }
});
