// holds inner text for turn indicator used in 
const turnToken = ['Your Turn','Not Your Turn'];
// used in for loop below squares[] event listener

// Need to handle currentPlayer to use random or last loser 1st player assignment
//
//
let currentPlayer = Math.floor(Math.random() * 2)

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

// gameArray ::: board state
// separate from page state
// X adds 1 to gameArray. O adds 10 to gameArray.
// A sum of 3 or 30 across, down or diagonal is a win
//      evaluated in checkWinnerB() below as gA(y,z) shorthand
//      used by clickBox() on line 44-46

let gameArray = [
    [0,0,0],
    [0,0,0],
    [0,0,0]
];

// shorthand function to read gameArray. y is column, z is row.
//      used by checkWinnerB() on lines 122-164
function gA(y,z) {
    return gameArray[y][z];
}

// not refactoring
// other properties would be needed if later adding those features
let players = [
{
    mySideToken: ['X',1],
    // score: 0,
    // lostLastGame: false,
},
{
    mySideToken: ['O',10],
    // score: 0,
    // lostLastGame: false,
}
]

// set game tokens chosen by users if item not empty
if (sessionStorage.getItem("xPlayerName")) {
players[0].mySideToken[0] = sessionStorage.getItem("xPlayerToken");
}
if (sessionStorage.getItem("oPlayerToken")) {
players[1].mySideToken[0] = sessionStorage.getItem("oPlayerToken");
}

// playToken ::: what gets put in gameArray and game board on screen 
let playToken = players[currentPlayer].mySideToken;

// takes input from clickStow() and sets token to game array
function clickBox(xVal,yVal,token) {
    gameArray[xVal][yVal] = token;
}

// A play by X sets a 1 to the array, and separately an X to the page.
// A play by O sets a 10 to gameArray, and separately an O to the page.
// calls clickBox() on gameArray index that corresponds to divId
// called by event listener on element of squares[] below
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


// these have become floating commnents

// if x is played then assign playToken 1
// if 0 is played then assign playToken 10
// playCount ++

// if any of these are 3 or 30 then game over
// 3 = x wins ::: 30 = o wins
// if playCount = 9 then draw

// initialize win condition vars
// used in checkWinnerB() to sum lines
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
function checkWinnerB() {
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
            document.querySelector('#o-win-turn').innerText = 'O Wins!';
            document.querySelector('#x-win-turn').innerText = 'X Loses';
            gameWon = true;
            // Unnecessary until firstMoveMethod is implemented
            // sessionStorage.setItem('loser',document.querySelector("#x-player-name").innerText);
            break;
        case (row1 === 3):
        case (row2 === 3):
        case (row3 === 3):
        case (column1 === 3):
        case (column2 === 3):
        case (column3 === 3):
        case (diag1 === 3):
        case (diag2 === 3):
            document.querySelector('#x-win-turn').innerText = 'X Wins!';
            document.querySelector('#o-win-turn').innerText = 'O Loses';
            gameWon = true;
            // Unnecessary until firstMoveMethod is implemented
            // sessionStorage.setItem('loser',document.querySelector('#o-player-name').innerText);
            break;
        case (playCount === 9):
            document.querySelector('#x-win-turn').innerText = 'Draw. There are no winners here.'
            document.querySelector('#o-win-turn').innerText = 'Draw. There are no winners here.'
            break;
    }

}

// used in for loop below for event listener
const squares = document.querySelectorAll('#game-grid > div');


// - loop over the squares node list
// - add click event listener to each square
// - fire clickStow() per squares[div] clicked
for (let i=0; i <= squares.length - 1; i++) {
    squares[i].addEventListener('click', function() {
 
        // set to true by checkWinnerB() to stop this loop when someone's won the game
        // stops plays after game won
        if (gameWon === true) {
            return;
        }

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
            playToken = players[currentPlayer].mySideToken;
            
            
            playCount ++;
            checkWinnerB();
        
            // play counter doesn't need to be shown unless game is altered to an open ended type
            // document.querySelector('#turn-counter').innerText = `Number of Moves is ${playCount}`;
            // increase and print play counter and check for winners or draw
        }, 
// line 182 event listener can only go once per square per game
    { once: true });
}





function resetBoard() {
// removed resetting rowx columnx and diagx vars
// rowx columnx and diagx vars are reset before needed in main script body

    playCount = 0;

    // needs to be handled and with adding score keeper to adjust first player
    // per random or last loser method
    // currentPlayer = 1;
    currentPlayer = Math.floor(Math.random() * 2)

    playToken = players[currentPlayer].mySideToken;

    gameArray = [
        [0,0,0],
        [0,0,0],
        [0,0,0]
    ];

    gameWon = false;
}
// playToken has to be set after players; don't think the rest are sensitive to order
// create a reset button to call resetAll() also

// call resetBoard();
document.querySelector('#reset-board-button').addEventListener('click', function() {
    resetBoard();
    location.reload();
});




// set all variables and session storage to initial values
// called by #reset-button event listener below
function resetAll() {
    sessionStorage.setItem("xPlayerName", "Player X");
    sessionStorage.setItem("oPlayerName", "Player O");
    sessionStorage.setItem("xPlayerToken", "X");
    sessionStorage.setItem("oPlayerToken", "O");
 
// removed resetting rowx columnx and diagx vars
// rowx columnx and diagx vars are reset before needed in main script body

    playCount = 0;

    currentPlayer = Math.floor(Math.random() * 2)

    let players = [
        {
            mySideToken: ['x',1],
            // score: 0,
            // lostLastGame: false,
        },
        {
            mySideToken: ['o',10],
            // score: 0,
            // lostLastGame: false,
        }
        ]

    playToken = players[currentPlayer].mySideToken;

    gameArray = [
        [0,0,0],
        [0,0,0],
        [0,0,0]
    ];

    gameWon = false;
}
// playToken has to be set after players; don't think the rest are sensitive to order
// create a reset button to call resetAll() also

// No errors with resetAll()
// call resetAll();
document.querySelector('#reset-button').addEventListener('click', function() {
    resetAll();
    location.reload();
});

