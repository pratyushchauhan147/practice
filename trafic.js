function gameLoop() {
  // Player 1 controls (WASD)
  if (keysPressed['w']) {
    // Move player 1 up
    player1.y -= 5;
  }
  if (keysPressed['s']) {
    // Move player 1 down
    player1.y += 5;
  }
  if (keysPressed['a']) {
    // Move player 1 left
    player1.x -= 5;
  }
  if (keysPressed['d']) {
    // Move player 1 right
    player1.x += 5;
  }

  // Player 2 controls (Arrow Keys)
  if (keysPressed['ArrowUp']) {
    // Move player 2 up
    player2.y -= 5;
  }
  if (keysPressed['ArrowDown']) {
    // Move player 2 down
    player2.y += 5;
  }
  if (keysPressed['ArrowLeft']) {
    // Move player 2 left
    player2.x -= 5;
  }
  if (keysPressed['ArrowRight']) {
    // Move player 2 right
    player2.x += 5;
  }

  // Update the positions of the players on the screen
  updatePlayerPositions();

  // Ask the browser to run this function again on the next frame
  requestAnimationFrame(gameLoop);
}

// Start the game loop!
gameLoop();