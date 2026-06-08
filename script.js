const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".tab-panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    panels.forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

const stadiums = [
  {
    name: "Mexico City Stadium",
    city: "Mexico City",
    detail: "Historic opening-match venue with a massive football legacy.",
    tags: ["Opening match", "Mexico"],
    image: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "New York New Jersey Stadium",
    city: "East Rutherford",
    detail: "The 2026 final stage, minutes from the New York City skyline.",
    tags: ["Final", "USA"],
    image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Toronto Stadium",
    city: "Toronto",
    detail: "A lakefront Canadian venue built for loud summer matchdays.",
    tags: ["Canada", "Downtown"],
    image: "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Los Angeles Stadium",
    city: "Los Angeles",
    detail: "A futuristic venue for high-profile fixtures on the West Coast.",
    tags: ["USA", "West"],
    image: "https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Dallas Stadium",
    city: "Dallas",
    detail: "A huge indoor setting expected to carry major knockout energy.",
    tags: ["Semi-final", "USA"],
    image: "https://images.unsplash.com/photo-1505842465776-3b4953ca4f44?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Vancouver Stadium",
    city: "Vancouver",
    detail: "Mountain views, waterfront travel routes, and an intimate city buzz.",
    tags: ["Canada", "Pacific"],
    image: "https://images.unsplash.com/photo-1562920618-5eaa7716e5b2?auto=format&fit=crop&w=900&q=80"
  }
];

const cities = [
  {
    name: "Seattle",
    detail: "Attractions: waterfront, Pike Place, live music. Transit tip: light rail is the easiest matchday backbone.",
    tags: ["Fan walks", "Light rail", "Coffee"]
  },
  {
    name: "Guadalajara",
    detail: "Attractions: mariachi plazas, markets, and regional food. Transit tip: plan extra time around stadium approaches.",
    tags: ["Culture", "Food", "Late nights"]
  },
  {
    name: "Miami",
    detail: "Attractions: beaches, arts districts, and Latin American watch parties. Transit tip: rideshare zones will matter.",
    tags: ["Beach", "Music", "Fan zones"]
  },
  {
    name: "Boston",
    detail: "Attractions: history trails and packed sports bars. Transit tip: commuter rail is useful for stadium trips.",
    tags: ["History", "Rail", "Pubs"]
  },
  {
    name: "Kansas City",
    detail: "Attractions: barbecue, jazz, and tailgate culture. Transit tip: shuttle plans are worth checking before matchday.",
    tags: ["Tailgates", "BBQ", "Music"]
  },
  {
    name: "Monterrey",
    detail: "Attractions: mountain views, parks, and modern plazas. Transit tip: use official fan routes when available.",
    tags: ["Mountains", "Parks", "Plazas"]
  }
];

function renderCards(targetId, items, withImages = false) {
  const target = document.getElementById(targetId);
  target.innerHTML = items.map((item) => `
    <article class="info-card">
      ${withImages ? `<img src="${item.image}" alt="${item.name} stadium atmosphere">` : ""}
      <div class="info-card-body">
        <h3>${item.name}</h3>
        ${item.city ? `<p><strong>${item.city}</strong></p>` : ""}
        <p>${item.detail}</p>
        <div class="tag-row">${item.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
      </div>
    </article>
  `).join("");
}

renderCards("stadiumGrid", stadiums, true);
renderCards("cityGrid", cities);

const quizQuestions = [
  {
    question: "How many teams will play in the FIFA World Cup 2026?",
    options: ["32", "40", "48", "56"],
    answer: "48"
  },
  {
    question: "Which three countries are hosting the tournament?",
    options: ["USA, Canada, Mexico", "Brazil, Argentina, Uruguay", "Spain, Portugal, Morocco", "England, Scotland, Wales"],
    answer: "USA, Canada, Mexico"
  },
  {
    question: "Which venue is scheduled to host the final?",
    options: ["Dallas Stadium", "New York New Jersey Stadium", "Toronto Stadium", "Mexico City Stadium"],
    answer: "New York New Jersey Stadium"
  },
  {
    question: "What city hosts the opening match?",
    options: ["Los Angeles", "Miami", "Mexico City", "Vancouver"],
    answer: "Mexico City"
  },
  {
    question: "What is the goal of the Mini Soccer Game?",
    options: ["Collect flags", "Push the ball into the goal", "Guess stadium names", "Trade players"],
    answer: "Push the ball into the goal"
  }
];

let quizIndex = 0;
let quizScore = 0;
let answered = false;

const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizProgress = document.getElementById("quizProgress");
const quizFeedback = document.getElementById("quizFeedback");
const quizScoreEl = document.getElementById("quizScore");
const nextQuestion = document.getElementById("nextQuestion");

function renderQuiz() {
  const current = quizQuestions[quizIndex];
  answered = false;
  quizQuestion.textContent = current.question;
  quizProgress.textContent = `Question ${quizIndex + 1} of ${quizQuestions.length}`;
  quizFeedback.textContent = "";
  nextQuestion.textContent = quizIndex === quizQuestions.length - 1 ? "Finish Quiz" : "Next Question";
  quizOptions.innerHTML = current.options.map((option) => `<button type="button">${option}</button>`).join("");
  quizOptions.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => chooseAnswer(button, current.answer));
  });
}

function chooseAnswer(button, answer) {
  if (answered) return;
  answered = true;
  const buttons = quizOptions.querySelectorAll("button");
  buttons.forEach((item) => {
    item.disabled = true;
    if (item.textContent === answer) item.classList.add("correct");
  });
  if (button.textContent === answer) {
    quizScore += 1;
    quizScoreEl.textContent = quizScore;
    quizFeedback.textContent = "Goal! Correct answer.";
  } else {
    button.classList.add("wrong");
    quizFeedback.textContent = `Close one. The answer is ${answer}.`;
  }
}

nextQuestion.addEventListener("click", () => {
  if (quizIndex === -1) {
    quizIndex = 0;
    quizScore = 0;
    quizScoreEl.textContent = "0";
    renderQuiz();
    return;
  }

  if (!answered) {
    quizFeedback.textContent = "Pick an answer first.";
    return;
  }
  quizIndex += 1;
  if (quizIndex >= quizQuestions.length) {
    quizFeedback.textContent = `Final score: ${quizScore}/${quizQuestions.length}.`;
    quizQuestion.textContent = quizScore >= 4 ? "You are match-ready." : "Good warm-up. Try another run.";
    quizProgress.textContent = "Quiz complete";
    quizOptions.innerHTML = "";
    nextQuestion.textContent = "Play Again";
    quizIndex = -1;
    quizScore = 0;
    return;
  }
  if (quizIndex === 0) quizScoreEl.textContent = quizScore;
  renderQuiz();
});

renderQuiz();

const championSelect = document.getElementById("championSelect");
const predictionCard = document.getElementById("predictionCard");

championSelect.addEventListener("change", () => {
  const team = championSelect.value;
  if (!team) {
    predictionCard.innerHTML = "<span>Your pick appears here</span><strong>Who lifts the trophy?</strong><p>Select a champion and the hub will lock in your bold call.</p>";
    return;
  }
  predictionCard.innerHTML = `<span>Locked prediction</span><strong>${team}</strong><p>${team} to win it all. That is a proper tournament take.</p>`;
});

const canvas = document.getElementById("soccerGame");
const ctx = canvas.getContext("2d");
const gameScoreEl = document.getElementById("gameScore");
const gameTimerEl = document.getElementById("gameTimer");
const gameStatusEl = document.getElementById("gameStatus");
const startGameBtn = document.getElementById("startGame");
const restartGameBtn = document.getElementById("restartGame");
const keys = {};

let gameRunning = false;
let animationId = null;
let timerId = null;
let timeLeft = 45;
let gameScore = 0;
let celebration = 0;

const player = { x: 95, y: 215, r: 18, speed: 4.6 };
const ball = { x: 175, y: 215, r: 12, vx: 0, vy: 0 };
const goal = { x: 712, y: 154, w: 36, h: 122 };
const defenders = [
  { x: 350, y: 96, r: 18, speed: 1.8, dir: 1, min: 78, max: 342 },
  { x: 510, y: 330, r: 20, speed: 2.2, dir: -1, min: 80, max: 350 },
  { x: 620, y: 160, r: 16, speed: 1.6, dir: 1, min: 120, max: 330 }
];

function resetPositions() {
  player.x = 95;
  player.y = 215;
  ball.x = 175;
  ball.y = 215;
  ball.vx = 0;
  ball.vy = 0;
  defenders[0].y = 96;
  defenders[1].y = 330;
  defenders[2].y = 160;
}

function drawField() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#168044";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 8; i += 1) {
    ctx.fillStyle = i % 2 ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)";
    ctx.fillRect(i * 95, 0, 95, canvas.height);
  }

  ctx.strokeStyle = "rgba(255,255,255,0.78)";
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 20);
  ctx.lineTo(canvas.width / 2, canvas.height - 20);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height / 2, 58, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = celebration > 0 ? "#f6c453" : "#e7f7ff";
  ctx.fillRect(goal.x, goal.y, goal.w, goal.h);
  ctx.strokeStyle = "#ffffff";
  ctx.strokeRect(goal.x, goal.y, goal.w, goal.h);
}

function drawPlayer() {
  ctx.fillStyle = "#1f6feb";
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 18px system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("10", player.x, player.y + 1);
}

function drawBall() {
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#101824";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(ball.x - 8, ball.y);
  ctx.lineTo(ball.x + 8, ball.y);
  ctx.moveTo(ball.x, ball.y - 8);
  ctx.lineTo(ball.x, ball.y + 8);
  ctx.stroke();
}

function drawDefenders() {
  defenders.forEach((defender) => {
    ctx.fillStyle = "#f05d5e";
    ctx.beginPath();
    ctx.arc(defender.x, defender.y, defender.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "900 14px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("D", defender.x, defender.y);
  });
}

function drawCelebration() {
  if (celebration <= 0) return;
  const bursts = 12;
  for (let i = 0; i < bursts; i += 1) {
    const angle = (Math.PI * 2 * i) / bursts;
    const length = 34 + (30 - celebration) * 2;
    ctx.strokeStyle = i % 2 ? "#f6c453" : "#b7f455";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(650, 92);
    ctx.lineTo(650 + Math.cos(angle) * length, 92 + Math.sin(angle) * length);
    ctx.stroke();
  }
  ctx.fillStyle = "#fff";
  ctx.font = "900 34px system-ui";
  ctx.textAlign = "center";
  ctx.fillText("GOAL!", 650, 96);
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function updateGame() {
  if (!gameRunning) return;

  let dx = 0;
  let dy = 0;
  if (keys.ArrowUp) dy -= player.speed;
  if (keys.ArrowDown) dy += player.speed;
  if (keys.ArrowLeft) dx -= player.speed;
  if (keys.ArrowRight) dx += player.speed;
  if (dx && dy) {
    dx *= 0.72;
    dy *= 0.72;
  }
  player.x = clamp(player.x + dx, 32, canvas.width - 52);
  player.y = clamp(player.y + dy, 32, canvas.height - 32);

  if (distance(player, ball) < player.r + ball.r) {
    const angle = Math.atan2(ball.y - player.y, ball.x - player.x);
    ball.vx += Math.cos(angle) * 1.25 + dx * 0.16;
    ball.vy += Math.sin(angle) * 1.25 + dy * 0.16;
  }

  ball.x += ball.vx;
  ball.y += ball.vy;
  ball.vx *= 0.985;
  ball.vy *= 0.985;

  if (ball.x < 32 || ball.x > canvas.width - 32) ball.vx *= -0.72;
  if (ball.y < 32 || ball.y > canvas.height - 32) ball.vy *= -0.72;
  ball.x = clamp(ball.x, 32, canvas.width - 32);
  ball.y = clamp(ball.y, 32, canvas.height - 32);

  defenders.forEach((defender) => {
    defender.y += defender.speed * defender.dir;
    if (defender.y < defender.min || defender.y > defender.max) defender.dir *= -1;
    if (distance(defender, player) < defender.r + player.r) {
      gameStatusEl.textContent = "Tackled";
      resetPositions();
    }
    if (distance(defender, ball) < defender.r + ball.r) {
      ball.vx *= -0.9;
      ball.vy += defender.dir * 2.3;
    }
  });

  if (ball.x + ball.r > goal.x && ball.y > goal.y && ball.y < goal.y + goal.h) {
    gameScore += 1;
    gameScoreEl.textContent = gameScore;
    gameStatusEl.textContent = "GOAL!";
    celebration = 30;
    canvas.classList.add("celebrate");
    setTimeout(() => canvas.classList.remove("celebrate"), 650);
    resetPositions();
  }

  if (celebration > 0) celebration -= 1;
}

function drawGame() {
  drawField();
  drawDefenders();
  drawBall();
  drawPlayer();
  drawCelebration();
}

function loop() {
  updateGame();
  drawGame();
  if (gameRunning) animationId = requestAnimationFrame(loop);
}

function startGame() {
  if (gameRunning) return;
  if (timeLeft <= 0) restartGame();
  gameRunning = true;
  gameStatusEl.textContent = "Playing";
  timerId = setInterval(() => {
    timeLeft -= 1;
    gameTimerEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      gameRunning = false;
      gameStatusEl.textContent = "Full time";
      clearInterval(timerId);
    }
  }, 1000);
  loop();
}

function restartGame() {
  gameRunning = false;
  cancelAnimationFrame(animationId);
  clearInterval(timerId);
  timeLeft = 45;
  gameScore = 0;
  celebration = 0;
  gameScoreEl.textContent = "0";
  gameTimerEl.textContent = "45";
  gameStatusEl.textContent = "Ready";
  resetPositions();
  drawGame();
}

window.addEventListener("keydown", (event) => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    keys[event.key] = true;
  }
});

window.addEventListener("keyup", (event) => {
  keys[event.key] = false;
});

document.querySelectorAll("[data-move]").forEach((button) => {
  const key = `Arrow${button.dataset.move[0].toUpperCase()}${button.dataset.move.slice(1)}`;
  button.addEventListener("pointerdown", () => {
    keys[key] = true;
  });
  button.addEventListener("pointerup", () => {
    keys[key] = false;
  });
  button.addEventListener("pointerleave", () => {
    keys[key] = false;
  });
});

startGameBtn.addEventListener("click", startGame);
restartGameBtn.addEventListener("click", restartGame);
drawGame();
