document.addEventListener("DOMContentLoaded", () => {
  const finalScore = document.getElementById("finalScore");
  finalScore.innerText = localStorage.getItem("mostRecentScore");
});

function saveScore() {
  const username = document.getElementById("username");
  const score = localStorage.getItem("mostRecentScore");

  if (!username.value.trim()) {
    alert("Please enter your name");
    return;
  }

  const scores = JSON.parse(localStorage.getItem("highScores")) || [];

  scores.push({
    name: username.value,
    score: Number(score)
  });

  localStorage.setItem("highScores", JSON.stringify(scores));

  window.location.href = "highscores.html";
}
