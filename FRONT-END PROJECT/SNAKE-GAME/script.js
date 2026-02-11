const board = document.querySelector(".board");
const startButton = document.querySelector(".start-btn");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartButton = document.querySelector(".restart-btn");
const highscoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

const blockheight = 50;
const blockwidth = 50;

let highscore = localStorage.getItem("highscore") || 0;
highscoreElement.innerText = highscore;

let score = 0;
let time = "00-00";
let speed = 400;

const cols = Math.floor(board.clientWidth / blockwidth);
const rows = Math.floor(board.clientHeight / blockheight);

const blocks = {};
let snake = [{ x: 1, y: 3 }];
let food = {};
let direction = "right";
let setIntervalid = null;
let setTimerId = null;

/* ---------------- CREATE BOARD ---------------- */

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}

/* ---------------- GENERATE FOOD ---------------- */

function generateFood() {
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
}

/* ---------------- RENDER GAME ---------------- */

function render() {
  let head;

  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }

  // Wall collision
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    gameOver();
    return;
  }

  // Self collision
  if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
    gameOver();
    return;
  }

  // Food eat
  if (head.x === food.x && head.y === food.y) {
    snake.unshift(head);
    score += 10;
    scoreElement.innerText = score;

    if (score > highscore) {
      highscore = score;
      localStorage.setItem("highscore", highscore);
      highscoreElement.innerText = highscore;
    }

    //  SPEED CALCULATION BASED ON SCORE
    speed = Math.max(400 - (score / 10) * 20, 100);
    clearInterval(setIntervalid);
    setIntervalid = setInterval(render, speed);

    generateFood();
  } else {
    snake.unshift(head);
    snake.pop();
  }

  draw();
}

/* ---------------- DRAW ---------------- */

function draw() {
  Object.values(blocks).forEach(block => {
    block.classList.remove("fill", "food");
  });

  blocks[`${food.x}-${food.y}`].classList.add("food");

  snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
}

/* ---------------- GAME OVER ---------------- */

function gameOver() {
  clearInterval(setIntervalid);
  clearInterval(setTimerId);

  modal.style.display = "flex";
  startGameModal.style.display = "none";
  gameOverModal.style.display = "flex";
}

/* ---------------- CONTROLS ---------------- */

addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp" && direction !== "down") {
    direction = "up";
  } else if (event.key === "ArrowDown" && direction !== "up") {
    direction = "down";
  } else if (event.key === "ArrowLeft" && direction !== "right") {
    direction = "left";
  } else if (event.key === "ArrowRight" && direction !== "left") {
    direction = "right";
  }
});

/* ---------------- START GAME ---------------- */

startButton.addEventListener("click", () => {
  modal.style.display = "none";
  startGame();
});

function startGame() {
  score = 0;
  time = "00-00";
  speed = 400;
  direction = "right";
  snake = [{ x: 1, y: 3 }];

  scoreElement.innerText = score;
  timeElement.innerText = time;

  generateFood();

  clearInterval(setIntervalid);
  clearInterval(setTimerId);

  setIntervalid = setInterval(render, speed);

  setTimerId = setInterval(() => {
    let [min, sec] = time.split("-").map(Number);

    if (sec === 59) {
      min += 1;
      sec = 0;
    } else {
      sec += 1;
    }

    time = `${min}-${sec}`;
    timeElement.innerText = time;
  }, 1000);
}

/* ---------------- RESTART ---------------- */

restartButton.addEventListener("click", () => {
  modal.style.display = "none";
  startGame();
});
