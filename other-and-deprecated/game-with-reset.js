function resetAll() {
    // sessionStorage.setItem("xPlayerName", "Player X");
    // sessionStorage.setItem("oPlayerName", "Player O");
    // sessionStorage.setItem("xPlayerToken", "X");
    // sessionStorage.setItem("oPlayerToken", "O");
 
    let turnToken = ['Your Turn','Not Your Turn'];
 
    //const squares = document.querySelectorAll('#game-grid > div');
 
    let row1 = 0;
    let row2 = 0;
    let row3 = 0;
    let column1 = 0;
    let column2 = 0;
    let column3 = 0;
    let diag1 = 0;
    let diag2 = 0;

    let playCount = 0;

    let currentPlayer = 1;

    let draw = false;

    let players = [
    {
        playerName: 'player1',
        isMyTurn: true,
        mySideToken: ['x',1],
        isWinner: false,

    },
    {
        playerName: 'player2',
        isMyTurn: false,
        mySideToken: ['o',10],
        isWinner: false,
    }
    ]

    let playToken = players[currentPlayer].mySideToken;

    let gameArray = [
        [0,0,0],
        [0,0,0],
        [0,0,0]
    ];
}

resetAll();

document.querySelector("#x-player-name").innerText = sessionStorage.getItem("xPlayerName");
document.querySelector("#o-player-name").innerText = sessionStorage.getItem("oPlayerName");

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

let currentPlayer = 1;

let draw = false;


let players = [
{
    playerName: 'player1',
    isMyTurn: true,
    mySideToken: ['x',1],
    isWinner: false,

},
{
    playerName: 'player2',
    isMyTurn: false,
    mySideToken: ['o',10],
    isWinner: false,
}
]

// set game tokens chosen by users
players[0].mySideToken[0] = sessionStorage.getItem("xPlayerToken");
players[1].mySideToken[0] = sessionStorage.getItem("oPlayerToken");

// playToken ::: what gets put in gameArray and game board on screen 
let playToken = players[currentPlayer].mySideToken;

// takes input from clickStow() and sets token to game array
function clickBox(xVal,yVal,token) {
    gameArray[xVal][yVal] = token;
}

// A play by X sets a 1 to the array, and separately an X to the page.
// A play by O sets a 10 to gameArray, and separately an O to the page.

// calls clickBox() on gameArray index that corresponds to divId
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



// if x is played then assign playToken 1
// if 0 is played then assign playToken 10
// playCount ++



// if any of these are 3 or 30 then game over
// 3 = x wins ::: 30 = o wins
// if playCount = 9 then draw

let row1 = 0;
let row2 = 0;
let row3 = 0;
let column1 = 0;
let column2 = 0;
let column3 = 0;
let diag1 = 0;
let diag2 = 0;

let playCount = 0;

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
            document.querySelector('#o-win-turn').innerText = 'O Wins!'
            document.querySelector('#x-win-turn').innerText = 'X Loses'
            console.log('winner is o');
            break;
        case (row1 === 3):
        case (row2 === 3):
        case (row3 === 3):
        case (column1 === 3):
        case (column2 === 3):
        case (column3 === 3):
        case (diag1 === 3):
        case (diag2 === 3):
            document.querySelector('#x-win-turn').innerText = 'X Wins!'
            document.querySelector('#o-win-turn').innerText = 'O Loses'
            console.log('winner is x');
            break;
        case (playCount === 9):
            console.log('draw');
            document.querySelector('#x-win-turn').innerText = 'Draw. There are no winners here.'
            document.querySelector('#o-win-turn').innerText = 'Draw. There are no winners here.'
            break;
    }

}

let turnToken = ['Your Turn','Not Your Turn'];



const squares = document.querySelectorAll('#game-grid > div');

for (let i=0; i <= squares.length - 1; i++) {
    squares[i].addEventListener('click', function() {
        clickStow(this);

        if (currentPlayer === 0) {
            currentPlayer = 1;
            document.querySelector('#o-win-turn').innerText = turnToken[0];
            document.querySelector('#x-win-turn').innerText = turnToken[1]
        } else {
            currentPlayer = 0;
            document.querySelector('#o-win-turn').innerText = turnToken[1];
            document.querySelector('#x-win-turn').innerText = turnToken[0]
        }
        playToken = players[currentPlayer].mySideToken;
        playCount ++;
        checkWinnerB();
        document.querySelector('#turn-counter').innerText = `Number of Moves is ${playCount}`;
    }, { once: true });
}


// console.log(squares)

// - loop over the squares node list
// - add click event listener to each square
// - get the id of the square you clicked on (this.id)
// - Based on 0 or 1, add the move to your game Array

// 


// set all variables and session storage to initial values
function resetAll() {
    sessionStorage.setItem("xPlayerName", "Player X");
    sessionStorage.setItem("oPlayerName", "Player O");
    sessionStorage.setItem("xPlayerToken", "X");
    sessionStorage.setItem("oPlayerToken", "O");
 
    let turnToken = ['Your Turn','Not Your Turn'];
 
    //const squares = document.querySelectorAll('#game-grid > div');
 
    let row1 = 0;
    let row2 = 0;
    let row3 = 0;
    let column1 = 0;
    let column2 = 0;
    let column3 = 0;
    let diag1 = 0;
    let diag2 = 0;

    let playCount = 0;

    let currentPlayer = 1;

    let draw = false;

    let players = [
    {
        playerName: 'player1',
        isMyTurn: true,
        mySideToken: ['x',1],
        isWinner: false,

    },
    {
        playerName: 'player2',
        isMyTurn: false,
        mySideToken: ['o',10],
        isWinner: false,
    }
    ]

    let playToken = players[currentPlayer].mySideToken;

    let gameArray = [
        [0,0,0],
        [0,0,0],
        [0,0,0]
    ];
}

// No errors with resetAll()
// resetAll();
// call resetAll() at the beginning to set all variables
// playToken has to be set after players; don't think the rest are sensitive to order
// create a reset button to call resetAll() also