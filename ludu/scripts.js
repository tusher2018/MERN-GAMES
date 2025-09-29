
// const cube = document.querySelector('.cube');
// let rolling_buttons = document.querySelectorAll('.rolling_button');
// let red_gutis=document.querySelectorAll('.red_color');
// let blue_gutis=document.querySelectorAll('.blue_color');
// let green_gutis=document.querySelectorAll('.green_color');
// let yellow_gutis=document.querySelectorAll('.yellow_color');
// let currentPlayer = 0;
// const totalPlayers = 4;
// let lastX = 0;
// let lastY = 0;
// const players = [
//   { id: 0, name: "Player 1", tokens: [-1, -1, -1, -1], gutis: red_gutis, color: "red" },
//   { id: 1, name: "Player 2", tokens: [-1, -1, -1, -1], gutis: blue_gutis, color: "blue" },
//   { id: 2, name: "Player 3", tokens: [-1, -1, -1, -1], gutis: green_gutis, color: "green" },
//   { id: 3, name: "Player 4", tokens: [-1, -1, -1, -1], gutis: yellow_gutis, color: "yellow" },
// ];
// const totalPositions = 59; // Positions on the board (excluding safe zones).
// const safePositions = [0, 15, 30, 45]; // Safe positions on the board.
// const diceFaceMapping = {
//   '0:0': 1,
//   '0:90': 4,
//   '0:180': 3,
//   '0:270': 2,
//   '90:0': 6,
//   '90:90': 6,
//   '90:180': 6,
//   '90:270': 6,
//   '180:0': 3,
//   '180:90': 2,
//   '180:180': 1,
//   '180:270': 4,
//   '270:0': 5,
//   '270:90': 5,
//   '270:180': 5,
//   '270:270': 5
// };
// function rollDice() {
//   let x=Math.random() * 4;
//   let y=Math.random() * 4;
//   while(x==lastX || y==lastY){
//     x=Math.random() * 4;
//     y=Math.random() * 4;
//   }
//   lastX=x;
//   lastY=y;
//   const randomX = Math.floor(x) * 270;
//   const randomY = Math.floor(y) * 270;
//   cube.style.transform = `rotateX(${randomX}deg) rotateY(${randomY}deg)`;
//   const faceKey = `${randomX % 360}:${randomY % 360}`;
//   let diceValue=diceFaceMapping[`${randomX % 360}:${randomY % 360}`];
//   console.log(diceValue);
//   if(diceValue!=6){
//     rolling_buttons.forEach((button)=>{button.disabled=true});
//     rolling_buttons[currentPlayer].disabled=false;
//   }
// }
// function moveToken(playerId, tokenIndex,diceRoll) {
//   const player = players.find(p => p.id === playerId);
//   const tokenPosition = player.tokens[tokenIndex];
//   if (diceRoll === 6 && tokenPosition === -1) {
//     // Move token from home to start.
//     player.tokens[tokenIndex] = 0;
//   } else if (tokenPosition >= 0) {
//     // Move token forward.
//     let newPosition = tokenPosition + diceRoll;
//     if (newPosition > totalPositions) {
//       newPosition = totalPositions; // Don't go beyond the board.
//     }
//     // Check for safe zones or capturing.
//     if (safePositions.includes(newPosition)) {
//       console.log("Token landed on a safe position.");
//     } else {
//     }
//     player.tokens[tokenIndex] = newPosition;
//   }
//   // Update turn.
//   if (diceRoll !== 6) {
//     currentPlayer = (currentPlayer + 1) % players.length;
//   }
// }
// rolling_buttons.forEach(
//   (button)=>{
//     button.addEventListener(
//       "click",rollDice    
//     );
//   }
// );


const cube = document.querySelector('.cube');
let rolling_buttons = document.querySelectorAll('.rolling_button');
let red_gutis =Array.from( document.querySelectorAll('.red_color'));
let blue_gutis = Array.from(document.querySelectorAll('.blue_color'));
let green_gutis =Array.from( document.querySelectorAll('.green_color'));
let yellow_gutis =Array.from( document.querySelectorAll('.yellow_color'));
let safeAreas = Array.from(document.querySelectorAll('.center_white_board'));
[safeAreas[1], safeAreas[2]] = [safeAreas[2], safeAreas[1]];


let currentPlayer = 0;
const totalPlayers = 4;
let diceValue;
let lastX = 0;
let lastY = 0;

const totalPositions = 59; // Total positions on the board (excluding safe zones).
const safePositions = [0, 15, 30, 45]; // Safe positions on the board.

const players = [
  { id: 0, name: "Player 1", tokens: [-1, -1, -1, -1], gutis: red_gutis, color: "red" },
  { id: 1, name: "Player 2", tokens: [-1, -1, -1, -1], gutis: yellow_gutis, color: "yellow" },
  { id: 2, name: "Player 3", tokens: [-1, -1, -1, -1], gutis: blue_gutis, color: "blue" },
  { id: 3, name: "Player 4", tokens: [-1, -1, -1, -1], gutis: green_gutis, color: "green" },
];

const diceFaceMapping = {
  '0:0': 1,
  '0:90': 4,
  '0:180': 3,
  '0:270': 2,
  '90:0': 6,
  '90:90': 6,
  '90:180': 6,
  '90:270': 6,
  '180:0': 3,
  '180:90': 2,
  '180:180': 1,
  '180:270': 4,
  '270:0': 5,
  '270:90': 5,
  '270:180': 5,
  '270:270': 5
};



function rollDice() {
  let x = Math.random() * 4;
  let y = Math.random() * 4;

  while (x === lastX || y === lastY) {
    x = Math.random() * 4;
    y = Math.random() * 4;
  }

  lastX = x;
  lastY = y;

  const randomX = Math.floor(x) * 270;
  const randomY = Math.floor(y) * 270;

  cube.style.transform = `rotateX(${randomX}deg) rotateY(${randomY}deg)`;
  const faceKey = `${randomX % 360}:${randomY % 360}`;
  diceValue = diceFaceMapping[faceKey];

  console.log(`Player ${currentPlayer + 1} rolled: ${diceValue}`);

  if (diceValue === 6) {
    console.log("You get an extra turn!");
    enableGutis();

  } else {
   
    if(haveAnyMove()){
      enableGutis();
      currentPlayer = (currentPlayer + 1) % totalPlayers;
      disableRollingButtons(); 
    }else{
      currentPlayer = (currentPlayer + 1) % totalPlayers;
      disableRollingButtons(); 
      enableRollingButton();
    }
  }
}


function moveToSafeArea(playerId, tokenId, position) {
    const player = players[playerId];
    const gutiId = player.gutis[tokenId].id;
    const gutiElement = document.getElementById(gutiId);

    // Check if the position is a safe position
    if (safePositions.includes(position)) {
        const safeArea = document.getElementById(`safe_area_${position}`);

        if (safeArea) {
            // Move the guti to the safe area
            safeArea.appendChild(gutiElement);

            // Optionally add a class or style to indicate safety
            gutiElement.classList.add('safe-token');
            console.log(`Token ${gutiId} moved to safe area ${position}`);
        } else {
            console.error(`Safe area for position ${position} not found`);
        }
    } else {
        console.error(`Position ${position} is not a safe area`);
    }
}




function moveGuti(playerId, tokenId) {
  const player = players[playerId];
  const gutiId = player.gutis[tokenId].id;
  const gutiElement = document.getElementById(gutiId);
  let currentPosition = player.tokens[tokenId];
  if (currentPosition === -1 && diceValue === 6) {
    currentPosition = 0; 
  } else if (currentPosition >= 0) {
    currentPosition += diceValue; 
    if (currentPosition > totalPositions) {
      console.log(`${player.name}'s token ${tokenId + 1} cannot move beyond the board.`);
      return;
    }
  } else {
    console.log(`${player.name}'s token ${tokenId + 1} cannot move.`);
    return;
  }
  player.tokens[tokenId] = currentPosition;
  if (safePositions.includes(currentPosition)) {
    moveToSafeArea(playerId, tokenId, currentPosition); // Move to safe area
    console.log(`${player.name}'s token ${tokenId + 1} landed in a safe area.`);
    return;
  }

  const newPositionElement = document.getElementById(`${currentPosition}`);
  if (newPositionElement) {
    newPositionElement.appendChild(gutiElement); // Move guti to the new position
  } else {
    console.error(`Invalid position: No element found for position ${currentPosition}`);
  }


  checkCollision(currentPosition, playerId, tokenId);

  // Handle turn progression
}

function checkCollision(position, currentPlayerId, currentTokenId) {
  const currentPlayer = players[currentPlayerId];
  const currentToken = currentPlayer.gutis[currentTokenId].id;

  // Get all tokens at the current position
  const tokensOnPosition = Array.from(document.getElementById(`${position}`).children);

  tokensOnPosition.forEach((tokenElement) => {
    const tokenOwnerId = getPlayerIdByToken(tokenElement.id);

    // Ensure the token is not the current player's token
    if (tokenOwnerId !== currentPlayerId) {
      console.log(`Collision detected: ${currentPlayer.name}'s token captured ${players[tokenOwnerId].name}'s token.`);
      moveTokenToStart(tokenOwnerId, tokenElement.id);
    }
  });
}

function moveTokenToStart(playerId, tokenId) {
  const player = players[playerId];
  const tokenIndex = player.gutis.findIndex((guti) => guti.id === tokenId);

  if (tokenIndex !== -1) {
    // Set the token's position to -1 (home)
    player.tokens[tokenIndex] = -1;

    // Get the home base element
    const homeBase = document.getElementById(`home_${playerId}`);
    const tokenElement = document.getElementById(tokenId);

    if (homeBase && tokenElement) {
      homeBase.appendChild(tokenElement); // Move token back to home base
      console.log(`${players[playerId].name}'s token ${tokenId} moved back to the starting position.`);
    } else {
      console.error("Error: Home base or token element not found.");
    }
  }
}


function getPlayerIdByToken(tokenId) {
  for (let playerId in players) {
    if (players[playerId].gutis.some((guti) => guti.id === tokenId)) {
      return parseInt(playerId, 10);
    }
  }
  return null; // Token owner not found
}





players.forEach((player,playerId) => {
  player.gutis.forEach((guti, tokenIndex) => {
    guti.addEventListener("click", () => {
      moveGuti(playerId, tokenIndex);
      disabledGutis();
      enableRollingButton();
    });
  });
});


rolling_buttons.forEach((button) => {
  button.addEventListener("click", rollDice);
});





function haveAnyMove() {
  const player = players[currentPlayer];
  
  // Loop through each token of the current player
  for (let i = 0; i < player.tokens.length; i++) {
    const tokenPosition = player.tokens[i];

    // If the token is not in the home position (-1) and the player has moved beyond the home
    if (tokenPosition !== -1) {
      return true; // Player can move any token that is already on the board
    }
  }

  // If no token is on the board, the player cannot move
  return false;
}






function disableRollingButtons() {
  rolling_buttons.forEach(button => {
    button.disabled = true;
  });
}
function enableRollingButton() {
  rolling_buttons.forEach((button, index) => {
    button.disabled = index !== currentPlayer;
  });
}

function disabledGutis() {
  red_gutis.forEach(guti => guti.classList.add('disabled'));
  blue_gutis.forEach(guti => guti.classList.add('disabled'));
  green_gutis.forEach(guti => guti.classList.add('disabled'));
  yellow_gutis.forEach(guti => guti.classList.add('disabled'));
}

function enableGutis() {
  const currentPlayerGutis = players[currentPlayer].gutis;
  currentPlayerGutis.forEach((guti, tokenIndex) => {
    const tokenPosition = players[currentPlayer].tokens[tokenIndex];
    guti.classList.remove('disabled');
  });
}


// Initialize the game
disableRollingButtons();
enableRollingButton();
disabledGutis();





