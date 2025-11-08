let totalSeconds = 10 * 60; // 10 minutes
let timer;
let isRunning = false;

document.getElementById("startBtn").addEventListener("click", function() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(updateTimer, 1000);
  }
});

function updateTimer() {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
  document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');

  if (totalSeconds <= 0) {
    clearInterval(timer);
    document.getElementById("message").innerText = "⏰ Time's up!";
  }

  totalSeconds--;
}
