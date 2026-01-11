const question = document.getElementById("question");
const choices = [...document.getElementsByClassName("choice-text")];
const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("score");
const progressBarFull = document.getElementById("progressBarFull");
const timerText = document.getElementById("timer");

// ===== STATE =====
let score = 0;
let qCounter = 0;
let correctCount = 0;
let wrongCount = 0;
let available = [];
let current = {};
let timer;
let timeLeft;

// ===== SETTINGS =====
const TOTAL_QUESTIONS = 25;

// Difficulty → Timer mapping
const timeByDifficulty = {
  easy: 10,
  medium: 15,
  hard: 20
};

// Category mapping (Open Trivia DB)
const categoryMap = {
  general: 9,
  science: 17,
  tech: 18
};

// User selections
const category = localStorage.getItem("category") || "general";
const difficulty = localStorage.getItem("difficulty") || "easy";
const language = localStorage.getItem("language") || "en";

const categoryId = categoryMap[category];
const QUESTION_TIME = timeByDifficulty[difficulty];

// ===== FETCH QUESTIONS =====
fetch(
  `https://opentdb.com/api.php?amount=${TOTAL_QUESTIONS}&category=${categoryId}&difficulty=${difficulty}&type=multiple`
)
  .then(res => res.json())
  .then(data => {
    available = data.results.map(formatQuestion);
    startGame();
  })
  .catch(() => alert("Failed to load questions"));

// ===== FORMAT QUESTION =====
function formatQuestion(q) {
  const answers = [...q.incorrect_answers];
  const correctIndex = Math.floor(Math.random() * 4);
  answers.splice(correctIndex, 0, q.correct_answer);

  return {
    question: decodeHTML(q.question),
    choice1: decodeHTML(answers[0]),
    choice2: decodeHTML(answers[1]),
    choice3: decodeHTML(answers[2]),
    choice4: decodeHTML(answers[3]),
    answer: correctIndex + 1
  };
}

function decodeHTML(text) {
  const t = document.createElement("textarea");
  t.innerHTML = text;
  return t.value;
}

// ===== START GAME =====
function startGame() {
  score = 0;
  qCounter = 0;
  correctCount = 0;
  wrongCount = 0;
  scoreText.innerText = score;
  getNewQuestion();
}

// ===== TIMER =====
function startTimer() {
  clearInterval(timer);
  timeLeft = QUESTION_TIME;
  timerText.innerText = timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    timerText.innerText = timeLeft;

    if (timeLeft <= 0) {
      wrongCount++;
      clearInterval(timer);
      getNewQuestion();
    }
  }, 1000);
}

// ===== LOAD QUESTION =====
function getNewQuestion() {
  clearInterval(timer);

  if (qCounter >= TOTAL_QUESTIONS || available.length === 0) {
    saveAnalytics();
    localStorage.setItem("mostRecentScore", score);
    return window.location.assign("end.html");
  }

  qCounter++;
  progressText.innerText = `Question ${qCounter}/${TOTAL_QUESTIONS}`;
  progressBarFull.style.width = `${(qCounter / TOTAL_QUESTIONS) * 100}%`;

  current = available.shift();

  question.innerText = current.question;
  choices.forEach(c => {
    c.innerText = current["choice" + c.dataset.number];
    c.classList.remove("correct", "incorrect");
  });

  startTimer();
}

// ===== ANSWER CLICK =====
choices.forEach(choice => {
  choice.addEventListener("click", e => {
    clearInterval(timer);

    const selected = e.target;
    const answer = selected.dataset.number;
    const isCorrect = answer == current.answer;

    if (isCorrect) {
      score += 1;
      correctCount++;
      selected.classList.add("correct");
    } else {
      wrongCount++;
      selected.classList.add("incorrect");
    }

    scoreText.innerText = score;

    setTimeout(() => {
      selected.classList.remove("correct", "incorrect");
      getNewQuestion();
    }, 700);
  });
});

// ===== SCORE ANALYTICS =====
function saveAnalytics() {
  const analytics = {
    score,
    totalQuestions: TOTAL_QUESTIONS,
    correct: correctCount,
    wrong: wrongCount,
    accuracy: ((correctCount / TOTAL_QUESTIONS) * 100).toFixed(2) + "%",
    category,
    difficulty,
    language,
    date: new Date().toLocaleString()
  };

  localStorage.setItem("lastQuizAnalytics", JSON.stringify(analytics));
}
