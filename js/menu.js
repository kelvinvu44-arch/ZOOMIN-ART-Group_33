const modes = ["CLASSIC MODE", "CASUAL MODE"];
let currentMode = 0;

const startBtn = document.getElementById("start-btn");
const modeBtn = document.getElementById("mode-btn");
const modeLabel = document.getElementById("mode-label");

modeBtn?.addEventListener("click", () => {
  currentMode = (currentMode + 1) % modes.length;
  startBtn.textContent = modes[currentMode];
  startBtn.href = `./pages/game.html?mode=${currentMode === 0 ? "classic" : "casual"}`;
  modeLabel.textContent = `Current: ${currentMode === 0 ? "Classic" : "Casual"}`;
});
