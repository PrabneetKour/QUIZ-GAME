// Quiz Data
const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Machine Language",
      "Hyper Tool Multi Language",
      "Home Tool Markup Language"
    ],
    answer: 0
  },
  {
    question: "Which tag is used to include JavaScript?",
    options: ["<js>", "<script>", "<javascript>", "<code>"],
    answer: 1
  },
  {
    question: "Which CSS property changes text color?",
    options: ["font-style", "text-decoration", "color", "background-color"],
    answer: 2
  },
  {
    question: "Inside which HTML element do we put the title?",
    options: ["<meta>", "<head>", "<title>", "<body>"],
    answer: 2
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["<!-- -->", "//", "#", "/* */"],
    answer: 1
  }
];

// Get elements
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progressEl = document.getElementById("progress");
const scoreEl = document.getElementById("score");
const resultContainer = document.getElementById("result-container");
const finalScoreEl = document.getElementById("final-score");
const restartBtn = document.getElementById("restart");
const quizEl = document.getElementById("quiz");

let currentQuestion = 0;
let score = 0;

// Load the first question
loadQuestion();

function loadQuestion() {
  // Clear previous options
  optionsEl.innerHTML = "";

  const currentData = quizData[currentQuestion];
  questionEl.textContent = currentData.question;

  // Create option buttons
  currentData.options.forEach((option, index) => {
    const btn = document.createElement("div");
    btn.classList.add("option");
    btn.textContent = option;
    btn.addEventListener("click", () => selectAnswer(index, btn));
    optionsEl.appendChild(btn);
  });

  progressEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
  scoreEl.textContent = `Score: ${score}`;
}

function selectAnswer(selectedIndex, selectedBtn) {
  const correctIndex = quizData[currentQuestion].answer;
  const options = document.querySelectorAll(".option");

  // Disable further clicks
  options.forEach(opt => (opt.style.pointerEvents = "none"));

  // Highlight correct/incorrect
  if (selectedIndex === correctIndex) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
    options[correctIndex].classList.add("correct");
  }

  // Move to next question after 1 second
  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }, 1000);
}

function showResult() {
  quizEl.classList.add("hidden");
  resultContainer.classList.add("show");
  finalScoreEl.textContent = `Your final score: ${score} / ${quizData.length}`;
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  quizEl.classList.remove("hidden");
  resultContainer.classList.remove("show");
  loadQuestion();
});
