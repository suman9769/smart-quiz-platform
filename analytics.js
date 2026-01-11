const data = JSON.parse(localStorage.getItem("lastQuizAnalytics"));

if (!data) {
  alert("No analytics data found");
  window.location.href = "index.html";
}

// Fill text stats
document.getElementById("category").innerText = data.category;
document.getElementById("difficulty").innerText = data.difficulty;
document.getElementById("language").innerText = data.language;
document.getElementById("date").innerText = data.date;
document.getElementById("score").innerText = data.score;
document.getElementById("accuracy").innerText = data.accuracy;

// Chart
const ctx = document.getElementById("scoreChart");

new Chart(ctx, {
  type: "doughnut",
  data: {
    labels: ["Correct", "Wrong"],
    datasets: [{
      data: [data.correct, data.wrong],
      backgroundColor: ["#48bb78", "#f56565"]
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom"
      }
    }
  }
});
