const questions = [
  { category:"Science", question:"Which planet has the shortest day in our solar system?", answers:["Mars","Jupiter","Mercury","Neptune"], correct:1, hint:"It is the largest planet in the solar system." },
  { category:"Science", question:"What is the chemical symbol for gold?", answers:["Go","Ag","Au","Gd"], correct:2, hint:"It comes from the Latin word 'aurum'." },
  { category:"Science", question:"How many bones are in the adult human body?", answers:["206","198","212","184"], correct:0, hint:"The number is commonly taught in basic biology." },
  { category:"Science", question:"What is the hardest natural substance?", answers:["Quartz","Diamond","Titanium","Obsidian"], correct:1, hint:"It is also a popular gemstone." },
  { category:"Science", question:"Which organ produces insulin?", answers:["Liver","Kidney","Pancreas","Thyroid"], correct:2, hint:"It sits behind the stomach." },
  { category:"Science", question:"What is the most abundant gas in Earth's atmosphere?", answers:["Oxygen","Carbon dioxide","Hydrogen","Nitrogen"], correct:3, hint:"It makes up roughly 78 percent of the air." },
  { category:"Science", question:"Which blood vessels carry blood away from the heart?", answers:["Veins","Arteries","Capillaries","Valves"], correct:1, hint:"Their name is also a major type of road." },
  { category:"Science", question:"What force keeps planets in orbit around the Sun?", answers:["Magnetism","Gravity","Friction","Inertia"], correct:1, hint:"It is why objects fall toward Earth." },
  { category:"Science", question:"What part of a plant conducts photosynthesis?", answers:["Roots","Leaves","Flowers","Stem"], correct:1, hint:"They are usually green." },
  { category:"Science", question:"What is the closest star to Earth?", answers:["Sirius","Polaris","The Sun","Proxima Centauri"], correct:2, hint:"It is visible in the daytime." },
  { category:"Science", question:"Which is the smallest prime number?", answers:["0","1","2","3"], correct:2, hint:"It is the only even prime." },
  { category:"Science", question:"How many hearts does an octopus have?", answers:["One","Two","Three","Four"], correct:2, hint:"Two pump to the gills and one serves the body." },
  { category:"History", question:"Which ancient civilization built Machu Picchu?", answers:["Maya","Aztec","Inca","Olmec"], correct:2, hint:"It flourished in the Andes." },
  { category:"History", question:"In what year did the Berlin Wall fall?", answers:["1987","1989","1991","1993"], correct:1, hint:"It happened in the final year of the 1980s." },
  { category:"History", question:"Who was the first woman to fly solo across the Atlantic?", answers:["Harriet Quimby","Amelia Earhart","Bessie Coleman","Sally Ride"], correct:1, hint:"Her famous name begins with Amelia." },
  { category:"History", question:"The Magna Carta was sealed in which country?", answers:["France","England","Spain","Italy"], correct:1, hint:"It was signed at Runnymede in 1215." },
  { category:"History", question:"Which empire was ruled by Julius Caesar?", answers:["Roman","Ottoman","Persian","Mongol"], correct:0, hint:"Its capital was Rome." },
  { category:"History", question:"Who painted the ceiling of the Sistine Chapel?", answers:["Raphael","Donatello","Michelangelo","Leonardo da Vinci"], correct:2, hint:"He also sculpted David." },
  { category:"History", question:"Which city was destroyed by Mount Vesuvius in 79 CE?", answers:["Athens","Pompeii","Sparta","Cartage"], correct:1, hint:"Archaeologists preserved much of it in ash." },
  { category:"History", question:"The Renaissance began in which modern country?", answers:["France","Greece","Italy","Germany"], correct:2, hint:"Florence was a major center." },
  { category:"History", question:"Who was the first person to walk on the Moon?", answers:["Buzz Aldrin","Yuri Gagarin","Neil Armstrong","John Glenn"], correct:2, hint:"His surname starts with Armstrong." },
  { category:"History", question:"Which ship sank after hitting an iceberg in 1912?", answers:["Titanic","Lusitania","Britannic","Queen Mary"], correct:0, hint:"It shares its name with a famous film." },
  { category:"History", question:"Which ancient city was the capital of the Persian Empire?", answers:["Sparta","Persepolis","Babylon","Alexandria"], correct:1, hint:"Its Greek name means 'Persian city'." },
  { category:"History", question:"Who was known as the Iron Lady?", answers:["Margaret Thatcher","Golda Meir","Indira Gandhi","Angela Merkel"], correct:0, hint:"She served as UK prime minister." },
  { category:"Geography", question:"What is the largest ocean on Earth?", answers:["Atlantic","Indian","Arctic","Pacific"], correct:3, hint:"It lies between Asia and the Americas." },
  { category:"Geography", question:"Which country has the largest population?", answers:["India","United States","China","Indonesia"], correct:0, hint:"It surpassed China in the early 2020s." },
  { category:"Geography", question:"What is the capital of Canada?", answers:["Toronto","Vancouver","Ottawa","Montreal"], correct:2, hint:"It is in Ontario, not the largest city." },
  { category:"Geography", question:"Mount Kilimanjaro is in which country?", answers:["Kenya","Tanzania","Ethiopia","Uganda"], correct:1, hint:"It is Tanzania's highest mountain." },
  { category:"Geography", question:"Which river flows through Paris?", answers:["Rhine","Danube","Seine","Thames"], correct:2, hint:"It shares its name with a major Paris landmark." },
  { category:"Geography", question:"Which continent has the most countries?", answers:["Asia","Europe","Africa","South America"], correct:2, hint:"It includes over fifty nations." },
  { category:"Geography", question:"What is the smallest country in the world?", answers:["Monaco","Vatican City","San Marino","Liechtenstein"], correct:1, hint:"It is located entirely within Rome." },
  { category:"Geography", question:"Which desert is the largest hot desert?", answers:["Gobi","Kalahari","Sahara","Arabian"], correct:2, hint:"It spans much of North Africa." },
  { category:"Geography", question:"Which is the longest river in South America?", answers:["Amazon","Orinoco","Paraná","Madeira"], correct:0, hint:"It carries the largest water volume of any river." },
  { category:"Geography", question:"What is the capital of Australia?", answers:["Sydney","Melbourne","Canberra","Perth"], correct:2, hint:"It is between Sydney and Melbourne." },
  { category:"Geography", question:"Which country is shaped like a boot?", answers:["Greece","Spain","Italy","Portugal"], correct:2, hint:"It extends into the Mediterranean." },
  { category:"Geography", question:"On which island is Mount Fuji located?", answers:["Honshu","Kyushu","Shikoku","Hokkaido"], correct:0, hint:"It is Japan's largest island." },
  { category:"Arts", question:"Which artist created 'The Starry Night'?", answers:["Claude Monet","Vincent van Gogh","Pablo Picasso","Paul Cézanne"], correct:1, hint:"He also painted 'Sunflowers'." },
  { category:"Arts", question:"In which musical is 'Memory' sung?", answers:["Cats","Chicago","Hamilton","Les Misérables"], correct:0, hint:"The musical features a group of felines." },
  { category:"Arts", question:"Which instrument has 88 keys?", answers:["Accordion","Piano","Organ","Harpsichord"], correct:1, hint:"It is a keyboard instrument." },
  { category:"Arts", question:"Who wrote 'Romeo and Juliet'?", answers:["Charles Dickens","Jane Austen","William Shakespeare","Oscar Wilde"], correct:2, hint:"He also wrote 'Hamlet'." },
  { category:"Arts", question:"Who directed the film 'Jaws'?", answers:["George Lucas","Steven Spielberg","Martin Scorsese","James Cameron"], correct:1, hint:"He later directed 'Jurassic Park'." },
  { category:"Arts", question:"Which novel begins with 'Call me Ishmael'?", answers:["The Old Man and the Sea","Moby-Dick","Treasure Island","The Odyssey"], correct:1, hint:"It features a great white whale." },
  { category:"Arts", question:"How many strings does a standard violin have?", answers:["Four","Five","Six","Eight"], correct:0, hint:"It is played with a bow." },
  { category:"Arts", question:"Which band recorded 'Bohemian Rhapsody'?", answers:["The Beatles","Queen","Led Zeppelin","Pink Floyd"], correct:1, hint:"Freddie Mercury was the lead singer." },
  { category:"Arts", question:"Who wrote 'Pride and Prejudice'?", answers:["Emily Brontë","Jane Austen","Virginia Woolf","George Eliot"], correct:1, hint:"Elizabeth Bennet is its heroine." },
  { category:"Arts", question:"In architecture, where is the Taj Mahal?", answers:["Pakistan","India","Bangladesh","Nepal"], correct:1, hint:"It is in Agra." },
  { category:"Arts", question:"What type of art uses folded paper?", answers:["Origami","Collage","Mosaic","Fresco"], correct:0, hint:"The name comes from Japanese words." },
  { category:"Arts", question:"Which composer wrote 'The Four Seasons'?", answers:["Mozart","Vivaldi","Beethoven","Bach"], correct:1, hint:"He was an Italian Baroque composer." },
  { category:"Sports", question:"How many players are on the field for one soccer team?", answers:["9","10","11","12"], correct:2, hint:"One of them is the goalkeeper." },
  { category:"Sports", question:"In tennis, what word means a score of zero?", answers:["Nil","Blank","Love","Duck"], correct:2, hint:"It is an unusual but common tennis term." },
  { category:"Sports", question:"The Olympics are held every how many years?", answers:["2","3","4","5"], correct:2, hint:"A full presidential term is close." },
  { category:"Sports", question:"How many rings appear on the Olympic flag?", answers:["4","5","6","7"], correct:1, hint:"They represent inhabited continents." },
  { category:"Sports", question:"Which sport uses a pommel horse?", answers:["Gymnastics","Cycling","Fencing","Swimming"], correct:0, hint:"It is one of the artistic gymnastics apparatus." },
  { category:"Sports", question:"In basketball, how many points is a free throw worth?", answers:["1","2","3","4"], correct:0, hint:"It is worth the smallest positive point value." },
  { category:"Sports", question:"Which country invented cricket?", answers:["Australia","India","England","South Africa"], correct:2, hint:"The Marylebone Cricket Club is there." },
  { category:"Sports", question:"What is the maximum break in standard snooker?", answers:["147","155","180","200"], correct:0, hint:"It requires 15 reds followed by each black." },
  { category:"Sports", question:"In golf, what does 'birdie' mean?", answers:["One under par","One over par","Equal to par","Two under par"], correct:0, hint:"A small golf bird scores below par." },
  { category:"Sports", question:"Which sport has a scrum?", answers:["Rugby","Baseball","Golf","Tennis"], correct:0, hint:"It is also a term for a packed restart." },
  { category:"Sports", question:"How many minutes are in a standard soccer match?", answers:["60","90","100","120"], correct:1, hint:"It is split into two halves." },
  { category:"Sports", question:"What color jersey does the Tour de France leader wear?", answers:["Green","Yellow","White","Red"], correct:1, hint:"The jersey shares a color with the sun." }
];

const $ = (id) => document.getElementById(id);
const state = {
  category: "Mixed",
  questions: [],
  index: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  correct: 0,
  seconds: 15,
  timer: null,
  answered: false,
  muted: false,
  fiftyUsed: false,
  hintUsed: false
};

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
  $(id).classList.add("active");
}

function loadStats() {
  const stats = JSON.parse(localStorage.getItem("brainsparkStats") || '{"games":0,"best":0,"streak":0}');
  $("gamesPlayed").textContent = stats.games;
  $("bestScore").textContent = stats.best ? stats.best : "—";
  $("bestStreak").textContent = stats.streak;
}

function saveStats() {
  const stats = JSON.parse(localStorage.getItem("brainsparkStats") || '{"games":0,"best":0,"streak":0}');
  stats.games += 1;
  stats.best = Math.max(stats.best, state.score);
  stats.streak = Math.max(stats.streak, state.bestStreak);
  localStorage.setItem("brainsparkStats", JSON.stringify(stats));
  loadStats();
}

function startGame() {
  const pool = state.category === "Mixed"
    ? questions
    : questions.filter(q => q.category === state.category);
  state.questions = shuffle(pool).slice(0, 10);
  state.index = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.correct = 0;
  state.answered = false;
  state.fiftyUsed = false;
  state.hintUsed = false;
  $("fiftyButton").disabled = false;
  $("hintButton").disabled = false;
  showScreen("gameScreen");
  renderQuestion();
}

function renderQuestion() {
  clearInterval(state.timer);
  state.seconds = 15;
  state.answered = false;
  state.fiftyUsed = false;
  state.hintUsed = false;
  $("fiftyButton").disabled = false;
  $("hintButton").disabled = false;
  const question = state.questions[state.index];

  $("questionNumber").textContent = `Question ${state.index + 1} of 10`;
  $("categoryName").textContent = question.category;
  $("questionText").textContent = question.question;
  $("liveScore").textContent = state.score;
  $("streakValue").textContent = state.streak;
  $("progressFill").style.width = `${((state.index + 1) / 10) * 100}%`;
  updateTimer();

  const answerContainer = $("answers");
  answerContainer.innerHTML = "";
  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span>${answer}</span>`;
    button.addEventListener("click", () => answerQuestion(index));
    answerContainer.appendChild(button);
  });

  state.timer = setInterval(() => {
    state.seconds -= 1;
    updateTimer();
    if (state.seconds <= 0) {
      clearInterval(state.timer);
      answerQuestion(-1);
    }
  }, 1000);
}

function updateTimer() {
  $("timerValue").textContent = state.seconds;
  const progress = (state.seconds / 15) * 360;
  $("timerRing").style.setProperty("--progress", `${progress}deg`);
  $("timerRing").classList.toggle("warning", state.seconds <= 5);
}

function answerQuestion(selectedIndex) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timer);

  const question = state.questions[state.index];
  const buttons = [...document.querySelectorAll(".answer-button")];
  buttons.forEach(button => button.disabled = true);

  if (selectedIndex === question.correct) {
    buttons[selectedIndex].classList.add("correct");
    const speedBonus = state.seconds * 0.5;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.correct += 1;
    state.score += Math.round(7 + speedBonus + state.streak * 0.5);
    playTone("correct");
  } else {
    if (selectedIndex >= 0) buttons[selectedIndex].classList.add("wrong");
    buttons[question.correct].classList.add("correct");
    state.streak = 0;
    if (selectedIndex < 0) showToast("Time's up!");
    playTone("wrong");
  }

  $("liveScore").textContent = state.score;
  $("streakValue").textContent = state.streak;
  setTimeout(() => {
    state.index += 1;
    if (state.index < 10) {
      renderQuestion();
    } else {
      finishGame();
    }
  }, 1050);
}

function finishGame() {
  clearInterval(state.timer);
  const accuracy = Math.round((state.correct / 10) * 100);
  const normalizedScore = Math.min(100, Math.round(state.score));

  $("finalScore").textContent = normalizedScore;
  $("correctCount").textContent = `${state.correct}/10`;
  $("finalStreak").textContent = state.bestStreak;
  $("accuracy").textContent = `${accuracy}%`;

  let title = "Nice work!";
  let message = "You showed some serious brainpower.";
  if (accuracy === 100) {
    title = "Perfect score!";
    message = "Flawless. You left nothing to chance.";
  } else if (accuracy >= 80) {
    title = "Excellent!";
    message = "You really know your stuff.";
  } else if (accuracy >= 60) {
    title = "Well played!";
    message = "A solid result with room to climb.";
  } else if (accuracy < 40) {
    title = "Keep exploring!";
    message = "Every question is a chance to learn.";
  }
  $("resultTitle").textContent = title;
  $("resultMessage").textContent = message;

  saveStats();
  showScreen("resultScreen");
  playTone("finish");
}

function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 1800);
}

function playTone(type) {
  if (state.muted) return;
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const notes = type === "correct" ? [440, 554] : type === "finish" ? [440, 554, 659] : [180];
    notes.forEach((frequency, i) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = frequency;
      oscillator.type = "sine";
      gain.gain.setValueAtTime(0.035, context.currentTime + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + i * 0.08 + 0.12);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(context.currentTime + i * 0.08);
      oscillator.stop(context.currentTime + i * 0.08 + 0.13);
    });
  } catch (_) {}
}

document.querySelectorAll(".category-chip").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-chip").forEach(chip => chip.classList.remove("active"));
    button.classList.add("active");
    state.category = button.dataset.category;
  });
});

$("startButton").addEventListener("click", startGame);
$("playAgainButton").addEventListener("click", startGame);
$("menuButton").addEventListener("click", () => showScreen("menuScreen"));
$("brandButton").addEventListener("click", () => {
  clearInterval(state.timer);
  showScreen("menuScreen");
});

$("soundButton").addEventListener("click", () => {
  state.muted = !state.muted;
  $("soundButton").classList.toggle("muted", state.muted);
  $("soundButton").setAttribute("aria-label", state.muted ? "Unmute sound" : "Mute sound");
});

$("fiftyButton").addEventListener("click", () => {
  if (state.answered || state.fiftyUsed) return;
  state.fiftyUsed = true;
  $("fiftyButton").disabled = true;
  const question = state.questions[state.index];
  const wrongIndexes = question.answers.map((_, i) => i).filter(i => i !== question.correct);
  shuffle(wrongIndexes).slice(0, 2).forEach(index => {
    document.querySelectorAll(".answer-button")[index].classList.add("dimmed");
  });
  showToast("Two answers removed");
});

$("hintButton").addEventListener("click", () => {
  if (state.answered || state.hintUsed) return;
  state.hintUsed = true;
  $("hintButton").disabled = true;
  showToast(state.questions[state.index].hint);
});

loadStats();
