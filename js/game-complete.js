// holds inner text for turn indicator used in 
const turnToken = ['Your Turn','Not Your Turn'];
// used in for loop below squares[] event listener

// Player X if currentPlayer is 0, Player O otherwise
let currentPlayer = Math.floor(Math.random() * 2)

// set whos' turn on screen for first turn
if (currentPlayer === 0) {
    document.querySelector('#o-win-turn').innerText = turnToken[1];
    document.querySelector('#x-win-turn').innerText = turnToken[0];
} else {
    document.querySelector('#x-win-turn').innerText = turnToken[1];
    document.querySelector('#o-win-turn').innerText = turnToken[0];
}

// if sessionStorage item is not empty, get & show player names as set on game setup page
if (sessionStorage.getItem('xPlayerName')) {
    document.querySelector("#x-player-name").innerText = sessionStorage.getItem("xPlayerName");
}
if (sessionStorage.getItem('oPlayerName')) {
    document.querySelector("#o-player-name").innerText = sessionStorage.getItem("oPlayerName");
}

// gameArray ::: board state separate from page state
// Player X adds 1 to gameArray. Player O adds 10 to gameArray.
// A sum of 3 or 30 across, down or diagonal is a win
//      evaluated in checkWinner() below as gA(y,z) shorthand
//      used by clickBox() on line 44-46
let gameArray = [
    [0,0,0],
    [0,0,0],
    [0,0,0]
];

// shorthand function to read gameArray. y is column, z is row.
//      used by checkWinner() on lines 122-164
function gA(y,z) {
    return gameArray[y][z];
}

// used for setting values to gameArray and to on-screen boxes
// first positions (currently 'X' and 'O') are used for holding user chosen tokens
let players = [['X',1],['O',10]];

// set game tokens chosen by users if item not empty
if (sessionStorage.getItem("xPlayerToken")) {
players[0][0] = sessionStorage.getItem("xPlayerToken");
}
if (sessionStorage.getItem("oPlayerToken")) {
players[1][0] = sessionStorage.getItem("oPlayerToken");
}


// playToken ::: what gets put in gameArray and game board on screen 
// needs to be set AFTER players[]
let playToken = players[currentPlayer];

// takes input from clickStow() and sets token to game array
function clickBox(xVal,yVal,token) {
    gameArray[xVal][yVal] = token;
}

// A play by X sets a 1 to the array, and separately an X to the page.
// A play by O sets a 10 to gameArray, and separately an O to the page.
// calls clickBox() on gameArray index that corresponds to divId
// called by event listener on element of squares[] below - line 197
function clickStow(divId) {
    let chosenIdLiteral = divId.getAttribute('id');
    let chosenNode = document.querySelector(`#${chosenIdLiteral}`);
    switch (chosenIdLiteral) {
        case 'a1':
            clickBox(0, 0, playToken[1]);
            chosenNode.innerText = playToken[0];
            break;
        case 'a2':
            clickBox(0, 1, playToken[1]);
            chosenNode.innerText = playToken[0];
            break;
        case 'a3':
            clickBox(0, 2, playToken[1]);
            chosenNode.innerText = playToken[0];
            break;
        case 'b1':
            clickBox(1, 0, playToken[1]);
            chosenNode.innerText = playToken[0];
            break;
        case 'b2':
            clickBox(1,1,playToken[1]);
            chosenNode.innerText = playToken[0];
            break;
        case 'b3':
            clickBox(1,2,playToken[1]);
            chosenNode.innerText = playToken[0];
            break;  
        case 'c1':
            clickBox(2,0,playToken[1]);
            chosenNode.innerText = playToken[0];
            break;
        case 'c2':
            clickBox(2,1,playToken[1]);
            chosenNode.innerText = playToken[0];
            break;
        case 'c3':
            clickBox(2,2,playToken[1]);
            chosenNode.innerText = playToken[0];
            break;         
        default:
            console.log('something broke');
    }
}


// initialize win condition vars
// used in checkWinner() to sum lines
let row1 = 0;
let row2 = 0;
let row3 = 0;
let column1 = 0;
let column2 = 0;
let column3 = 0;
let diag1 = 0;
let diag2 = 0;

// initialize move counter
// needed to determine draw
// does not really need to be displayed to the page unless
// game is changed, but presently is
let playCount = 0;

// set to true when game is won
// checked at the top of loop of event listeners to stop further plays
let gameWon = false;

// check each win condition and for draw
// prints win/draw messages to page
function checkWinner() {
    row1 = gA(0,0) + gA(0,1) + gA(0,2);
    row2 = gA(1,0) + gA(1,1) + gA(1,2);
    row3 = gA(2,0) + gA(2,1) + gA(2,2);
    column1 = gA(0,0) + gA(1,0) + gA(2,0);
    column2 = gA(0,1) + gA(1,1) + gA(2,1);
    column3 = gA(0,2) + gA(1,2) + gA(2,2);
    diag1 = gA(0,0) + gA(1,1) + gA(2,2);
    diag2 = gA(0,2) + gA(1,1) + gA(2,0);

    switch (true) {
        case (row1 === 30):
        case (row2 === 30):
        case (row3 === 30):
        case (column1 === 30):
        case (column2 === 30):
        case (column3 === 30):
        case (diag1 === 30):
        case (diag2 === 30):
            document.querySelector('#o-win-turn').innerText = players[1][0] + ' Wins!';
            document.querySelector('#x-win-turn').innerText = players[0][0] + ' Loses';
            gameWon = true;
            break;
        case (row1 === 3):
        case (row2 === 3):
        case (row3 === 3):
        case (column1 === 3):
        case (column2 === 3):
        case (column3 === 3):
        case (diag1 === 3):
        case (diag2 === 3):
            document.querySelector('#x-win-turn').innerText = players[0][0] + ' Wins!';
            document.querySelector('#o-win-turn').innerText = players[1][0] + ' Loses';
            gameWon = true;
            break;
        case (playCount === 9):
            document.querySelector('#x-win-turn').innerText = 'Draw. There are no winners here.'
            document.querySelector('#o-win-turn').innerText = 'Draw. There are no winners here.'
            break;
    }

}

// used in for loop below for event listener
const squares = document.querySelectorAll('#game-grid > div');

// loop over squares nodeList
squares.forEach(function(i) { 

    // - add click event listener to each square
    // fires after every move
    i.addEventListener('click', function() {
 
        // set to true by checkWinner() to stop this loop when someone's won the game
        // stops plays after game won
        if (gameWon === true) {
            return;
        }

        // - fire clickStow() per squares[div] clicked
        clickStow(this);

        // - switch currentPlayer 0 to 1 or 1 to 0 && exchange whos turn indicator on page 
            if (currentPlayer === 0) {
                currentPlayer = 1;
                document.querySelector('#o-win-turn').innerText = turnToken[0];
                document.querySelector('#x-win-turn').innerText = turnToken[1];
            } else {
                currentPlayer = 0;
                document.querySelector('#o-win-turn').innerText = turnToken[1];
                document.querySelector('#x-win-turn').innerText = turnToken[0];
            }
        
            // give next player's mySideToken to playToken
            playToken = players[currentPlayer];
            
            // increase counter used for announcing draw games
            playCount ++;

            // call checkWinner() after every move
            checkWinner();
        }, 
// line 182 event listener can only go once per square per game
    { once: true });
    // end squares eventListener
}); // end .forEach()

// reset game but not Player Names or Tokens
// used by resetAll() below
function resetBoard() {
    playCount = 0;
    currentPlayer = Math.floor(Math.random() * 2)
    playToken = players[currentPlayer];
    // playToken has to be set after players; don't think the rest are sensitive to order
    // players are set in resetAll() below
    gameArray = [
        [0,0,0],
        [0,0,0],
        [0,0,0]
    ];
    gameWon = false;
}

// call resetBoard() when 'Play Again' div is clicked
document.querySelector('#reset-board-button').addEventListener('click', function() {
    resetBoard();
    location.reload();
});

// set most variables and session storage to initial values
// called by #reset-button event listener below
function resetAll() {
    sessionStorage.setItem("xPlayerName", "Player X");
    sessionStorage.setItem("oPlayerName", "Player O");
    sessionStorage.setItem("xPlayerToken", "X");
    sessionStorage.setItem("oPlayerToken", "O");
    players = [['X',1],['O',10]]
}

// call resetAll() on click 'Reset' div
document.querySelector('#reset-button').addEventListener('click', function() {
    resetAll();
    // resetBoard() must be after players because playToken needs to be set after players
    resetBoard();
    location.reload();
});