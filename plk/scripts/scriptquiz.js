//Le quiz a été fait à l'aide de l'IA

const QUESTIONS = [
  {
    text: "Quand est ne PLK?",
    choices: [
      "1997",
      "1992",
      "2003",
      "1999"
    ],
    correctIndex: 0
  },
  {
    text: "Quel est le nom du 1er album de PLK",
    choices: ["Mental", "2069", "POLAK", "Tenebreux"],
    correctIndex: 2
  },
  {
    text: "Combien de chansons sont sur la mixtape 'Mental'?",
    choices: ["15", "19", "44", "20"],
    correctIndex: 1
  },
  {
    text: "PLK a des origines de quel pays?",
    choices: [
      "Pologne",
      "Allemagne",
      "Suede",
      "Malte"
    ],
    correctIndex: 0
  },
  {
    text: "En combien de jours a ete certifie l'album ENNA en or?",
    choices: ["16", "14", "9", "22"],
    correctIndex: 1
  },
  {
    text: "Combien d'ecouteurs mensuels a PLK dans Spotify? (en millions de personnes) ",
    choices: ["3.35", "1.6", "9", "5.4"],
    correctIndex: 3
  },
  {
    text: "Quelle est la chanson la plus populaire de l'album POLAK?",
    choices: ["Monegasque", "Faut Pas", "Nouvelles", "AAA"],
    correctIndex: 0
  },
  {
    text: "Combien de mixtapes a publie PLK?",
    choices: ["2", "9", "6", "4"],
    correctIndex: 3
  },
  {
    text: "Quel est le nombre de chansons publie dans les 3 parties de Chambre 140?",
    choices: ["26", "44", "31", "21"],
    correctIndex: 2
  },
  {
    text: "A l'aide de qui a ete publie l'EP 2069?",
    choices: ["Personne", "Les Fans", "Le Pentagone", "Je ne sais pas"],
    correctIndex: 1
  }
];

// Eléments
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const questionText = document.getElementById("questionText");
const choicesEl = document.getElementById("choices");
const nextBtn = document.getElementById("nextBtn");
const skipBtn = document.getElementById("skipBtn");
const restartBtn = document.getElementById("restartBtn");
const progressText = document.getElementById("progressText");
const scorePill = document.getElementById("scorePill");
const finalScore = document.getElementById("finalScore");
const finalPercent = document.getElementById("finalPercent");
const reviewList = document.getElementById("reviewList");
const scoreComment = document.getElementById("scoreComment")


let currentIndex = 0;
let score = 0;
let selectedIndex = null;


const answers = Array(QUESTIONS.length).fill(null);

function renderQuestion() {
  selectedIndex = null;
  nextBtn.disabled = true;

  const q = QUESTIONS[currentIndex];
  questionText.textContent = q.text;
  progressText.textContent = `Question ${currentIndex + 1} / ${QUESTIONS.length}`;
  scorePill.textContent = `Score: ${score}`;

  choicesEl.innerHTML = "";
  q.choices.forEach((choice, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice";
    btn.textContent = choice;

    btn.addEventListener("click", () => {
      selectedIndex = idx;
      nextBtn.disabled = false;

      // Mettre à jour l'UI
      document.querySelectorAll(".choice").forEach(el => el.classList.remove("selected"));
      btn.classList.add("selected");
    });

    choicesEl.appendChild(btn);
  });
}

function lockAndMark() {
  const q = QUESTIONS[currentIndex];
  const choiceButtons = [...document.querySelectorAll(".choice")];

  // Si une question a ete passée
  if (selectedIndex === null) {
    answers[currentIndex] = { selectedIndex: null, isCorrect: false };
    return;
  }

  const isCorrect = selectedIndex === q.correctIndex;
  answers[currentIndex] = { selectedIndex, isCorrect };

  if (isCorrect) score++;

  // Marquer une reponse correcte ou fausse
  choiceButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctIndex) btn.classList.add("correct");
    if (idx === selectedIndex && !isCorrect) btn.classList.add("wrong");
  });

  scorePill.textContent = `Score: ${score}`;
}

function next() {

  lockAndMark();

  currentIndex++;
  if (currentIndex >= QUESTIONS.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

function skip() {
  // Pour passer une question
  answers[currentIndex] = { selectedIndex: null, isCorrect: false };
  currentIndex++;
  if (currentIndex >= QUESTIONS.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = QUESTIONS.length;
  const percent = Math.round((score / total) * 100);

  finalScore.textContent = `Tu as eu ${score}/${total}`;
  finalPercent.textContent = `${percent}%`;

//Commentaire sur le score

scoreComment.className = "comment";

if (score === 10){
   scoreComment.textContent = "Excellent! Vous etes un expert sur PLK!" 
}
else if (score >= 8){
    scoreComment.textContent = "Tres bien fait! Vous etes bien informees!"
}
else if (score >= 6){
    scoreComment.textContent = "Bien fait. Vous etes pas mal hein!"
}
else if (score >= 4){
    scoreComment.textContent = "Il y a du travail a faire je vais etre honnete"
}
else if (score >= 1){
    scoreComment.textContent = "Aie... Mal passe ce test"
}
else{
    scoreComment.textContent = "Avez vous meme vu le site?"
}
  // Revue des réponses
  reviewList.innerHTML = "";
  QUESTIONS.forEach((q, i) => {
    const item = document.createElement("div");
    item.className = "review-item";

    const ans = answers[i];
    const selectedText =
      ans?.selectedIndex === null
        ? "Passee"
        : q.choices[ans.selectedIndex];

    const correctText = q.choices[q.correctIndex];
    const tag = ans?.isCorrect ? `<span class="tag good">Vrai!</span>` : `<span class="tag bad">Faux...</span>`;

    item.innerHTML = `
      <p class="q">${i + 1}. ${q.text} ${tag}</p>
      <p class="a">Votre reponse: <strong>${selectedText}</strong></p>
      <p class="a">Reponse correcte: <strong>${correctText}</strong></p>
    `;

    reviewList.appendChild(item);
  });
}

function restart() {
  currentIndex = 0;
  score = 0;
  selectedIndex = null;
  for (let i = 0; i < answers.length; i++) answers[i] = null;

  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  renderQuestion();
}

// Evennements
nextBtn.addEventListener("click", next);
skipBtn.addEventListener("click", skip);
restartBtn.addEventListener("click", restart);

// Début
renderQuestion();