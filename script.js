const quizData = [
  {
    question: "1年は何ヶ月ですか？",
    choices: ["10ヶ月", "12ヶ月", "14ヶ月", "16ヶ月"],
    answer: "12ヶ月",
  },
  {
    question: "日本の首都はどこですか？",
    choices: ["大阪", "京都", "東京", "名古屋"],
    answer: "東京",
  },
  {
    question: "信号機の色で「進め」を表すのは何色ですか？",
    choices: ["赤", "青", "黄", "白"],
    answer: "青",
  },
  {
    question: "1週間は何日ですか？",
    choices: ["5日", "6日", "7日", "8日"],
    answer: "7日",
  },
  {
    question: "水が氷になる温度（セ氏）は何度ですか？",
    choices: ["0度", "10度", "-10度", "100度"],
    answer: "0度",
  },
];

let currentIndex = 0;
let score = 0;

const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");

const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const resultText = document.getElementById("result-text");
const restartButton = document.getElementById("restart-button");

function showQuestion() {
  const current = quizData[currentIndex];

  progressEl.textContent = `第${currentIndex + 1}問 / 全${quizData.length}問`;
  questionEl.textContent = current.question;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextButton.hidden = true;

  choicesEl.innerHTML = "";
  current.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.textContent = choice;
    button.className = "choice-button";
    button.addEventListener("click", () => selectAnswer(button, choice));
    choicesEl.appendChild(button);
  });
}

function selectAnswer(selectedButton, choice) {
  const current = quizData[currentIndex];
  const isCorrect = choice === current.answer;

  document.querySelectorAll(".choice-button").forEach((button) => {
    button.disabled = true;
    if (button.textContent === current.answer) {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    feedbackEl.textContent = "正解です！";
    feedbackEl.classList.add("correct");
  } else {
    feedbackEl.textContent = `不正解です。正解は「${current.answer}」です。`;
    feedbackEl.classList.add("incorrect");
  }

  nextButton.hidden = false;
}

function showResult() {
  quizScreen.hidden = true;
  resultScreen.hidden = false;
  resultText.textContent = `${quizData.length}問中${score}問正解でした！`;
}

nextButton.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < quizData.length) {
    showQuestion();
  } else {
    showResult();
  }
});

restartButton.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  quizScreen.hidden = false;
  resultScreen.hidden = true;
  showQuestion();
});

showQuestion();
