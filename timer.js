const timerDisplay = document.getElementById("timer");

// ✅ Kalau user baru mula (soalan1), reset masa
if (window.location.pathname.includes("soalan1.html")) {
  localStorage.setItem("quizStartTime", Date.now());
  console.log("Timer reset di soalan 1");
}

// ✅ Ambil masa mula dari localStorage
let quizStartTime = parseInt(localStorage.getItem("quizStartTime")) || Date.now();

function updateTimer() {
  const now = Date.now();
  const elapsed = Math.floor((now - quizStartTime) / 1000);

  const hours = String(Math.floor(elapsed / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
  const seconds = String(elapsed % 60).padStart(2, "0");

  timerDisplay.textContent = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateTimer, 1000);

// ✅ Simpan masa mula dalam window supaya script.js boleh guna
window.quizStartTime = quizStartTime;