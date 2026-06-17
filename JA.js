const quizQuestions = [
  { question: "What is the smallest prime number?", answer: "2" },
  { question: "Which planet is closest to the sun?", answer: "Mercury" },
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "How many continents are there?", answer: "7" },
  { question: "What is the largest ocean on Earth?", answer: "Pacific Ocean" },
  { question: "How many sides does a hexagon have?", answer: "6" },
  { question: "What is the chemical symbol for gold?", answer: "Au" },
  { question: "Which country is home to the Great Wall?", answer: "China" },
  { question: "What is the boiling point of water in Celsius?", answer: "100" },
  { question: "Who wrote Romeo and Juliet?", answer: "William Shakespeare" },
  { question: "What is the smallest country in the world?", answer: "Vatican City" },
  { question: "What is the fastest land animal?", answer: "Cheetah" },
  { question: "In which year did World War II end?", answer: "1945" },
  { question: "What is the currency of Japan?", answer: "Yen" },
  { question: "How many strings does a standard violin have?", answer: "4" },
  { question: "What is the largest mammal in the world?", answer: "Blue whale" },
  { question: "Which element has the atomic number 1?", answer: "Hydrogen" },
  { question: "How many hours are in a week?", answer: "168" },
  { question: "What is the deepest ocean trench?", answer: "Mariana Trench" },
  { question: "What is 2 + 2?", answer: "4" }
];

const riddleQuestions = [
  { question: "What can you catch but never throw?", answer: "A cold" },
  { question: "I have a head and a tail but no body. What am I?", answer: "A coin" },
  { question: "What has a bottom at the top?", answer: "Your leg" },
  { question: "I am full of keys but cannot open any door. What am I?", answer: "A piano" },
  { question: "What comes down but never goes up?", answer: "Rain" },
  { question: "I am not alive but I grow. I need air but water kills me. What am I?", answer: "Fire" },
  { question: "What can be cracked, made, told, and played?", answer: "A joke" },
  { question: "The more you look, the less you see. What am I?", answer: "Darkness" },
  { question: "What has a neck but no head?", answer: "A bottle" },
  { question: "I have keys but no locks. I have space but no room. What am I?", answer: "A keyboard" },
  { question: "What gets wetter the more it dries?", answer: "A towel" },
  { question: "I am always coming but never arrive. What am I?", answer: "Tomorrow" },
  { question: "What question can you never answer yes to?", answer: "Are you asleep?" },
  { question: "I have a face and two hands but no arms or legs. What am I?", answer: "A clock" },
  { question: "What can run but never walks, has a mouth but never talks?", answer: "A river" },
  { question: "I am taken from a mine and used by almost everyone. What am I?", answer: "Pencil" },
  { question: "What has hands but cannot clap?", answer: "A clock" },
  { question: "I have cities but no houses, mountains but no trees. What am I?", answer: "A map" },
  { question: "The more you take, the more you leave behind. What am I?", answer: "Footsteps" },
  { question: "I speak without a mouth and hear without ears. What am I?", answer: "An echo" }
];

// ===== VARIABLES =====
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let mode = "";

// ===== SHUFFLE FUNCTION =====
function shuffle(array) {
  let shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, 5);
}

const memesData = [
  { image: "memes/IMG-20260617-WA0010.jpg", caption: "" },
  { image: "memes/IMG-20260617-WA0011.jpg", caption: "" },
  { image: "memes/IMG-20260617-WA0012.jpg", caption: "" },
   { image: "memes/IMG-20260617-WA0024.jpg", caption: "" },
  { image: "memes/IMG-20260617-WA0023.jpg", caption: "" },
   { image: "memes/IMG-20260617-WA0022.jpg", caption: "" },
  { image: "memes/IMG-20260617-WA0021.jpg", caption: "" },
   { image: "memes/IMG-20260617-WA0020.jpg", caption: "" },
  { image: "memes/IMG-20260617-WA0019.jpg", caption: "" },
   { image: "memes/IMG-20260617-WA0018.jpg", caption: "" },
  { image: "memes/IMG-20260617-WA0017.jpg", caption: "" },
   { image: "memes/IMG-20260617-WA0016.jpg", caption: "" },
  { image: "memes/IMG-20260617-WA0015.jpg", caption: "" },
   { image: "memes/IMG-20260617-WA0014.jpg", caption: "" },
  { image: "memes/IMG-20260617-WA0013.jpg", caption: "" },
  
];

// ===== MEMES VARIABLES =====
let memeIndex = 0;
let shuffledMemes = [];

// ===== START MEMES =====
function startMemes() {
  memeIndex = 0;
  shuffledMemes = shuffle(memesData);
  showSection("memesContainer");
  loadMeme();
}

// ===== LOAD MEME =====
function loadMeme() {
  document.getElementById("memeImage").src = 
    shuffledMemes[memeIndex].image;
  document.getElementById("memeCaption").textContent = 
    shuffledMemes[memeIndex].caption;
  document.getElementById("memeCounter").textContent = 
    "Meme " + (memeIndex + 1) + " of " + shuffledMemes.length;
}

// ===== NEXT MEME =====
function nextMeme() {
  memeIndex++;

  // when all memes shown reshuffle and start again
  if (memeIndex >= shuffledMemes.length) {
    memeIndex = 0;
    shuffledMemes = shuffle(memesData);
  }

  loadMeme();
}
// ===== SHOW/HIDE SECTIONS =====
function showSection(sectionId) {
  document.getElementById("homePage").style.display = "none";
  document.getElementById("quizContainer").style.display = "none";
  document.getElementById("riddleContainer").style.display = "none";
  document.getElementById("resultsContainer").style.display = "none";
  document.getElementById(sectionId).style.display = "block";
}

function startMemes() {
  memeIndex = 0;
  // shuffle all memes but show all of them
  shuffledMemes = [...memesData].sort(() => Math.random() - 0.5);
  showSection("memesContainer");
  loadMeme();
}

// ===== START QUIZ =====
function startQuiz() {
  mode = "quiz";
  score = 0;
  currentIndex = 0;
  currentQuestions = shuffle(quizQuestions);
  showSection("quizContainer");
  loadQuestion();
}

// ===== START RIDDLES =====
function startRiddles() {
  mode = "riddle";
  score = 0;
  currentIndex = 0;
  currentQuestions = shuffle(riddleQuestions);
  showSection("riddleContainer");
  loadRiddle();
}

// ===== LOAD QUESTION =====
function loadQuestion() {
  document.getElementById("questionNumber").textContent =
    "Question " + (currentIndex + 1) + " of 5";
  document.getElementById("questionText").textContent =
    currentQuestions[currentIndex].question;
  document.getElementById("answerInput").value = "";
  document.getElementById("answerInput").disabled = false;
  document.getElementById("resultText").textContent = "";
  document.getElementById("correctionText").textContent = "";
  document.getElementById("nextBtn").style.display = "none";

  // update progress bar
  let progress = ((currentIndex) / 5) * 100;
  document.getElementById("progressFill").style.width = progress + "%";
}

// ===== CHECK ANSWER =====
function checkAnswer() {
  let userAnswer = document.getElementById("answerInput").value.trim();

  if (userAnswer === "") {
    document.getElementById("resultText").textContent = "Please type an answer!";
    document.getElementById("resultText").style.color = "orange";
    return;
  }

  document.getElementById("answerInput").disabled = true;

  let correctAnswer = currentQuestions[currentIndex].answer;

  if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
    score++;
    document.getElementById("resultText").textContent = "Correct!";
    document.getElementById("resultText").style.color = "green";
    document.getElementById("correctionText").textContent = "";
  } else {
    document.getElementById("resultText").textContent = " Wrong!";
    document.getElementById("resultText").style.color = "red";
    document.getElementById("correctionText").textContent =
      "Correct answer: " + correctAnswer;
    document.getElementById("correctionText").style.color = "orange";
  }

  document.getElementById("nextBtn").style.display = "block";
}

// ===== NEXT QUESTION =====
function nextQuestion() {
  currentIndex++;

  if (currentIndex >= 5) {
    showResults();
    return;
  }

  loadQuestion();
}

// ===== LOAD RIDDLE =====
function loadRiddle() {
  document.getElementById("riddleNumber").textContent =
    "Riddle " + (currentIndex + 1) + " of 5";
  document.getElementById("riddleText").textContent =
    currentQuestions[currentIndex].question;
  document.getElementById("riddleInput").value = "";
  document.getElementById("riddleInput").disabled = false;
  document.getElementById("riddleResult").textContent = "";
  document.getElementById("riddleCorrection").textContent = "";
  document.getElementById("nextRiddleBtn").style.display = "none";

  // update progress bar
  let progress = ((currentIndex) / 5) * 100;
  document.getElementById("riddleProgressFill").style.width = progress + "%";
}

// ===== CHECK RIDDLE =====
function checkRiddle() {
  let userAnswer = document.getElementById("riddleInput").value.trim();

  if (userAnswer === "") {
    document.getElementById("riddleResult").textContent = "Please type an answer!";
    document.getElementById("riddleResult").style.color = "orange";
    return;
  }

  document.getElementById("riddleInput").disabled = true;

  let correctAnswer = currentQuestions[currentIndex].answer;

  if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
    score++;
    document.getElementById("riddleResult").textContent = " Correct!";
    document.getElementById("riddleResult").style.color = "green";
    document.getElementById("riddleCorrection").textContent = "";
  } else {
    document.getElementById("riddleResult").textContent = " Wrong!";
    document.getElementById("riddleResult").style.color = "red";
    document.getElementById("riddleCorrection").textContent =
      "Correct answer: " + correctAnswer;
    document.getElementById("riddleCorrection").style.color = "orange";
  }

  document.getElementById("nextRiddleBtn").style.display = "block";
}

// ===== NEXT RIDDLE =====
function nextRiddle() {
  currentIndex++;

  if (currentIndex >= 5) {
    showResults();
    return;
  }

  loadRiddle();
}

// ===== SHOW RESULTS =====
function showResults() {
  showSection("resultsContainer");

  document.getElementById("scoreText").textContent =
    "Your Score: " + score + " / 5";

  let message = "";

  if (score === 5) {
    message = "Perfect! You are an absolute genius!";
  } else if (score === 4) {
    message = "Excellent! Almost perfect!";
  } else if (score === 3) {
    message = "Good job! Keep pushing!";
  } else if (score === 2) {
    message = "Not bad! Try again and improve!";
  } else {
    message = "Keep studying! You will get there!";
  }

  document.getElementById("scoreMessage").textContent = message;
}

// ===== TRY AGAIN =====
function tryAgain() {
  if (mode === "quiz") {
    startQuiz();
  } else {
    startRiddles();
  }
}

// ===== SWITCH MODE =====
function switchMode() {
  if (mode === "quiz") {
    startRiddles();
  } else {
    startQuiz();
  }
}

// ===== GO HOME =====
function goHome() {
  showSection("homePage");
}