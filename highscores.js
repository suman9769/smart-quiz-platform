const highScoresList = document.getElementById("highScoresList");
const highScores = JSON.parse(localStorage.getItem("highScores")) || [];

// Sort descending
highScores.sort((a, b) => b.score - a.score);

// Render list
highScoresList.innerHTML = highScores
  .map((entry, index) => {
    let medal = "";
    if (index === 0) medal = "🥇";
    else if (index === 1) medal = "🥈";
    else if (index === 2) medal = "🥉";

    return `
      <li>
        <span class="rank">${medal || index + 1}</span>
        <span class="name">${entry.name}</span>
        <span class="score">${entry.score}</span>
      </li>
    `;
  })
  .join("");

// Clear scores
function clearScores() {
  if (confirm("Are you sure you want to clear all high scores?")) {
    localStorage.removeItem("highScores");
    location.reload();
  }
}
