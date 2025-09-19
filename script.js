let wordCount = parseInt(localStorage.getItem("wordCount")) || 0;
let goal = parseInt(localStorage.getItem("goal")) || 1000;

document.getElementById("goal").value = goal;
updateDisplay();

function setGoal() {
  goal = parseInt(document.getElementById("goal").value);
  localStorage.setItem("goal", goal);
  updateDisplay();
}

function addWords(amount) {
  wordCount += amount;
  localStorage.setItem("wordCount", wordCount);
  updateDisplay();
}

function resetCount() {
  wordCount = 0;
  localStorage.setItem("wordCount", wordCount);
  updateDisplay();
}

function updateDisplay() {
  document.getElementById("wordCount").textContent = `${wordCount}語`;
  const progress = Math.min((wordCount / goal) * 100, 100);
  document.getElementById("progressFill").style.width = `${progress}%`;

  if (wordCount >= goal) {
    document.querySelector(".container").classList.add("shake");
    setTimeout(() => {
      document.querySelector(".container").classList.remove("shake");
    }, 500);
  }
}

