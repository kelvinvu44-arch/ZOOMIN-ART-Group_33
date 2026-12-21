import { applyZoom } from "./zoom.js";
import { calculateScore } from "./scoring.js";

const MAX_ATTEMPTS = 4;
let currentAttempt = 0;

const imgEl = document.getElementById("painting-img");
const statusEl = document.getElementById("status-text");
const submitBtn = document.getElementById("submit-btn");
const resultBox = document.getElementById("result-box");

applyZoom(imgEl, currentAttempt);

submitBtn?.addEventListener("click", () => {
  currentAttempt++;

  if (currentAttempt < MAX_ATTEMPTS) {
    applyZoom(imgEl, currentAttempt);
    statusEl.textContent = `Versuch ${currentAttempt + 1} / ${MAX_ATTEMPTS} – Weiter herausgezoomt`;
  } else {
    applyZoom(imgEl, MAX_ATTEMPTS - 1);
    statusEl.textContent = "Runde beendet!";
    submitBtn.disabled = true;
    resultBox.hidden = false;
  }
});
