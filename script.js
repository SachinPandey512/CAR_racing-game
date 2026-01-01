const player = document.getElementById("player");
const game = document.getElementById("game");
const gameOverScreen = document.getElementById("gameOver");
const scoreText = document.getElementById("score");

let playerX = window.innerWidth / 2 - 25;
let speed = 5;
let score = 0;
let gameRunning = true;
let keys = {};

document.addEventListener("keydown", e => keys[e.key.toLowerCase()] = true);
document.addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);

// Create enemy car
function createEnemy() {
  const enemy = document.createElement("div");
  enemy.classList.add("enemy");
  enemy.style.left = (window.innerWidth / 2 - 150 + Math.random() * 200) + "px";
  enemy.style.top = "-100px";
  game.appendChild(enemy);

  let enemySpeed = speed + Math.random() * 3;

  function moveEnemy() {
    if (!gameRunning) return;

    enemy.style.top = enemy.offsetTop + enemySpeed + "px";

    if (enemy.offsetTop > window.innerHeight) {
      enemy.remove();
      score++;
      speed += 0.05;
      scoreText.innerText = "Score: " + score;
    }

    if (checkCollision(player, enemy)) {
      endGame();
    } else {
      requestAnimationFrame(moveEnemy);
    }
  }

  moveEnemy();
}

function checkCollision(a, b) {
  const r1 = a.getBoundingClientRect();
  const r2 = b.getBoundingClientRect();
  return !(
    r1.top > r2.bottom ||
    r1.bottom < r2.top ||
    r1.right < r2.left ||
    r1.left > r2.right
  );
}

function endGame() {
  gameRunning = false;
  gameOverScreen.style.display = "flex";
}

function restartGame() {
  location.reload();
}

// Main game loop
function gameLoop() {
  if (!gameRunning) return;

  if (keys["a"]) playerX -= 6;
  if (keys["d"]) playerX += 6;

  playerX = Math.max(window.innerWidth / 2 - 150, playerX);
  playerX = Math.min(window.innerWidth / 2 + 100, playerX);

  player.style.left = playerX + "px";

  requestAnimationFrame(gameLoop);
}

setInterval(() => {
  if (gameRunning) createEnemy();
}, 1200);

gameLoop();
