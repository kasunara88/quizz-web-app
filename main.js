const data = [
  {
    question: "Who is making the web standards?",
    answer: [
      { a: "Mozilla", correct: false },
      { b: "Google", correct: false },
      { c: "Microsoft", correct: false },
      { d: "The world wide web Consortium", correct: true },
    ],
  },
  {
    question: "Who is the father of HTML?",
    answer: [
      { a: "Rasmus Lerdorf", correct: false },
      { b: "Tim Berners-Lee", correct: true },
      { c: "Brendan Eich", correct: false },
      { d: "Sergey Brin", correct: false },
    ],
  },
  {
    question: "What does CSS stand for?",
    answer: [
      { a: "Central Style Sheet", correct: false },
      { b: "Cascading Style Sheet", correct: true },
      { c: "Cascading Simple Sheet", correct: false },
      { d: "Car SUVs Sailboats", correct: false },
    ],
  },
  {
    question: "Choose the correct HTML element for the largest heading?",
    answer: [
      { a: "<head>", correct: false },
      { b: "<heading>", correct: false },
      { c: "<h1>", correct: true },
      { d: "<h6>", correct: false },
    ],
  },
  {
    question: "What does HTML standards for?",
    answer: [
      { a: "Hypertext Markup Language", correct: true },
      { b: "Hypertext Markdown Language", correct: false },
      { c: "Hypertext Machine Language", correct: false },
      { d: "Hypertext Mark Language", correct: false },
    ],
  },
];

let countdown;
let timeLeft = 20;

const timerDisplay = document.getElementById("time");

function startTimer() {
  countdown = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(countdown);
    } else {
      timeLeft--;
      updateTimeDisplay();
    }
  }, 1000);
}

function updateTimeDisplay() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  timerDisplay.textContent = `${formatTime(minutes)}:${formatTime(seconds)}`;
}

function formatTime(time) {
  return time < 10 ? "0" + time : time;
}

window.onload = () => {
  startTimer();
};

let name = localStorage.getItem("userName");
if (name) {
  document.querySelector("#name").textContent = name;
} else {
  window.location.href = "index.html";
}

let currentQuiz = 0;
let score = 0;

const question = document.querySelector("#quiz-number");
const quiz = document.querySelector("#question");
const optionA = document.querySelector("#option-a");
const optionB = document.querySelector("#option-b");
const optionC = document.querySelector("#option-c");
const optionD = document.querySelector("#option-d");
const submitButton = document.querySelector("#next");

function startQuiz() {
  currentQuiz = 0;
  score = 0;
  submitButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  clearInterval(countdown);
  timeLeft = 20;
  startTimer();
  const currentQuestion = data[currentQuiz];
  let questionNo = currentQuiz + 1;
  question.textContent = `Question ${questionNo}/5`;
  quiz.textContent = `${questionNo}. ${currentQuestion.question}`;
  optionA.textContent = currentQuestion.answer[0].a;
  optionB.textContent = currentQuestion.answer[1].b;
  optionC.textContent = currentQuestion.answer[2].c;
  optionD.textContent = currentQuestion.answer[3].d;

  const radioButtons = document.querySelectorAll('input[name="answer"]');
  radioButtons.forEach((button) => {
    button.addEventListener("click", () => {
      submitButton.style.display = "block";
      if (currentQuestion.answer.correct === true) {
        score++;
      }
    });
  });
}

submitButton.addEventListener("click", () => {
  currentQuiz++;
  if (currentQuiz < data.length) {
    showQuestion();
  } else {
    quiz.textContent =
      "Quiz Completed! Your score: " + score + "/" + data.length;
    optionA.textContent = "";
    optionB.textContent = "";
    optionC.textContent = "";
    optionD.textContent = "";
    submitButton.style.display = "none";
    question.textContent = "";
    document.querySelector(".answer-btn").style.display = "none";
  }
});

startQuiz();
