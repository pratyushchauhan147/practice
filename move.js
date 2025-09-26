const gamezone = document.querySelector(".gamezone");
const p1Element = document.getElementById("player1");
const p2Element = document.getElementById("player2");
const gameOverElement = document.getElementById("game-over");
const winnerText = document.getElementById("winner-text");

const GRID_SIZE = 20;

// --- STATE MANAGEMENT ---
// Central objects to hold all data about our players and game
let player1, player2, game;

function setupInitialState() {
    player1 = {
        x: 100,
        y: 300,
        dx: GRID_SIZE, // Direction x (moving right)
        dy: 0,        // Direction y
        trail: [],
        element: p1Element
    };

    player2 = {
        x: 700 - GRID_SIZE,
        y: 300,
        dx: -GRID_SIZE, // Direction x (moving left)
        dy: 0,
        trail: [],
        element: p2Element
    };

    game = {
        isOver: false,
        // Slow down the game. Game will only update every `speed` frames.
        speed: 5, 
        tick: 0 // Counter for frames
    };
    
    // Clear previous trails from the DOM
    document.querySelectorAll('.trail').forEach(el => el.remove());
    gameOverElement.style.display = 'none';
    draw(); // Initial draw
}


// --- INPUT HANDLING ---
const keysPressed = {};
document.addEventListener("keydown", (event) => { keysPressed[event.key.toLowerCase()] = true; });
document.addEventListener("keyup", (event) => { delete keysPressed[event.key.toLowerCase()]; });

// --- GAME LOGIC (UPDATE) ---
function update() {
    if (game.isOver) return;

    // Handle Player 1 Input (Arrow Keys)
    if (keysPressed['arrowup'] && player1.dy === 0) {
        player1.dx = 0; player1.dy = -GRID_SIZE;
    } else if (keysPressed['arrowdown'] && player1.dy === 0) {
        player1.dx = 0; player1.dy = GRID_SIZE;
    } else if (keysPressed['arrowleft'] && player1.dx === 0) {
        player1.dx = -GRID_SIZE; player1.dy = 0;
    } else if (keysPressed['arrowright'] && player1.dx === 0) {
        player1.dx = GRID_SIZE; player1.dy = 0;
    }

    // Handle Player 2 Input (WASD)
    if (keysPressed['w'] && player2.dy === 0) {
        player2.dx = 0; player2.dy = -GRID_SIZE;
    } else if (keysPressed['s'] && player2.dy === 0) {
        player2.dx = 0; player2.dy = GRID_SIZE;
    } else if (keysPressed['a'] && player2.dx === 0) {
        player2.dx = -GRID_SIZE; player2.dy = 0;
    } else if (keysPressed['d'] && player2.dx === 0) {
        player2.dx = GRID_SIZE; player2.dy = 0;
    }
    
    // Add current position to the trail *before* moving
    player1.trail.push({ x: player1.x, y: player1.y });
    player2.trail.push({ x: player2.x, y: player2.y });

    // Move players
    player1.x += player1.dx;
    player1.y += player1.dy;
    player2.x += player2.dx;
    player2.y += player2.dy;

    // --- Collision Detection ---
    // 1. Wall collision
    const p1WallCollision = player1.x < 0 || player1.x >= gamezone.clientWidth || player1.y < 0 || player1.y >= gamezone.clientHeight;
    const p2WallCollision = player2.x < 0 || player2.x >= gamezone.clientWidth || player2.y < 0 || player2.y >= gamezone.clientHeight;

    // 2. Trail collision (check against both trails)
    const p1TrailCollision = hasCollided(player1, player1.trail) || hasCollided(player1, player2.trail);
    const p2TrailCollision = hasCollided(player2, player2.trail) || hasCollided(player2, player1.trail);

    if (p1WallCollision || p1TrailCollision) {
        endGame("Player 2 Wins!");
    }
    if (p2WallCollision || p2TrailCollision) {
        endGame("Player 1 Wins!");
    }
}

function hasCollided(player, trail) {
    return trail.some(segment => segment.x === player.x && segment.y === player.y);
}

function endGame(winnerText) {
    game.isOver = true;
    gameOverElement.style.display = 'block';
    document.getElementById('winner-text').textContent = winnerText;
}

// --- RENDERING (DRAW) ---
function draw() {
    // Draw players
    player1.element.style.left = player1.x + 'px';
    player1.element.style.top = player1.y + 'px';
    player2.element.style.left = player2.x + 'px';
    player2.element.style.top = player2.y + 'px';

    // Draw new trail segments
    const lastP1Trail = player1.trail[player1.trail.length - 1];
    if (lastP1Trail) createTrailElement(lastP1Trail.x, lastP1Trail.y, 'trail-p1');

    const lastP2Trail = player2.trail[player2.trail.length - 1];
    if (lastP2Trail) createTrailElement(lastP2Trail.x, lastP2Trail.y, 'trail-p2');
}

function createTrailElement(x, y, className) {
    const el = document.createElement('div');
    el.className = `trail ${className}`;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    gamezone.appendChild(el);
}

// --- GAME LOOP ---
function gameLoop() {
    // Request the next frame. The loop will stop if the game is over.
    if (!game.isOver) {
        requestAnimationFrame(gameLoop);
    }

    // Slow down the game logic update rate.
    game.tick++;
    if (game.tick < game.speed) {
        return;
    }
    game.tick = 0;

    update();
    draw();
}

// --- START THE GAME ---
setupInitialState();
// A brief delay to let players get ready
setTimeout(() => {
    requestAnimationFrame(gameLoop);
}, 1000);
