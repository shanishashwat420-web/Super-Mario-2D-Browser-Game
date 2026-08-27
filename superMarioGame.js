 let player = document.querySelector(".player");
let pipe = document.querySelector(".pipe");
let scoreElement = document.querySelector(".score");

let playerX = 100;
let playerY = 70;

let pipeX = 1000;

let jumping = false;
let velocityY = 0;
let gameOver = false;

let score = 0;

const gravity = 0.8;
const jumpPower = 15;
const moveSpeed = 20;


// KEYBOARD
document.addEventListener("keydown", function(e) {

    // JUMP
    if ((e.code === "Space" || e.key === "ArrowUp") && !jumping && !gameOver) {
        jumping = true;
        velocityY = jumpPower;
    }

    // RIGHT MOVE
    if (e.key === "ArrowRight" && !gameOver) {
        playerX += moveSpeed;
    }
});


// COLLISION
function checkCollision() {

    let playerRect = player.getBoundingClientRect();
    let pipeRect = pipe.getBoundingClientRect();

    if (
        playerRect.left < pipeRect.right &&
        playerRect.right > pipeRect.left &&
        playerRect.top < pipeRect.bottom &&
        playerRect.bottom > pipeRect.top
    ) {

        gameOver = true;

        alert("❌ GAME OVER!\n\nYour Score: " + score);
    }
}


// GAME LOOP
function gameLoop() {

    // GAME OVER → GAME STOP
    if (gameOver) {
        return;
    }


    // PIPE MOVEMENT
    pipeX -= 12;

    if (pipeX < -100) {
        pipeX = 1000;
    }

    pipe.style.left = pipeX + "px";


    // PLAYER JUMP
    if (jumping) {

        playerY += velocityY;
        velocityY -= gravity;

        // Ground par wapas
        if (playerY <= 70) {
            playerY = 70;
            velocityY = 0;
            jumping = false;
        }
    }


    // PLAYER POSITION
    player.style.left = playerX + "px";
    player.style.bottom = playerY + "px";


    // CHECK COLLISION
    checkCollision();


    requestAnimationFrame(gameLoop);
}


// SCORE
let scoreTimer;


// GAME START
let startGame = confirm(
    "Super Mario Game\n\nPress OK to START the game!"
);


if (startGame) {

    score = 0;
    scoreElement.innerText = "Score: 0";

    scoreTimer = setInterval(function() {

        if (!gameOver) {
            score++;
            scoreElement.innerText = "Score: " + score;
        }

    }, 100);

    gameLoop();
}