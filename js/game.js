// gameArray ::: board state
let gameArray = [
    [0,0,0],
    [0,0,0],
    [0,0,0]
];

// gameArray access function
function gA(y,z) {
    return gameArray[y][z];
}

let currentPlayer = 0;

let draw = false;
//let currentPlayer = 'test current player';
// let player1 = {
//     playerName: 'player1',
//     isMyTurn: true,
//     mySideToken: ['x',1],
//     isWinner: false,
// }

// let player2 = {
//     playerName: 'player2',
//     isMyTurn: false,
//     mySideToken: ['o',10],
//     isWinner: false;
// }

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

// playToken ::: what gets put in gameArray
let playToken = players[currentPlayer].mySideToken;


// not sure
// let boxPlayed = 'boxPlayed test'

// takes input from clickStow() and sets token to game array
function clickBox(xVal,yVal,token) {
    gameArray[xVal][yVal] = token;
}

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

let row1 = gA(0,0) + gA(0,1) + gA(0,2);
let row2 = gA(1,0) + gA(1,1) + gA(1,2);
let row3 = gA(2,0) + gA(2,1) + gA(2,2);
let column1 = gA(0,0) + gA(1,0) + gA(2,0);
let column2 = gA(1,0) + gA(1,1) + gA(1,2);
let column3 = gA(2,0) + gA(2,1) + gA(2,2);
let diag1 = gA(0,0) + gA(1,1) + gA(2,2);
let diag2 = gA(0,2) + gA(1,1) + gA(2,0);
let playCount = 0;

function checkWinner(lastPlayer) {
    if ( (row1 || row2 || row3 || column1 || column2 || column3 || diag1 || diag2) === (3 || 30) ) {
        lastPlayer.isWinner = true;
        return;
    } else if (playCount >= 9) {
        draw = true;
        return;
    } else {
        return;
    }
}


function catchAndDoMove() {
    // catch event
    // if x's turn set playToken = x
    // if o's turn set playToken = o
    // call clickStow
    clickStow()
    // set currentPlayer to other player
    if (currentPlayer === 0) {
        currentPlayer = 1;
    } else {
        currentPlayer = 0;
    }

    checkWinner();
}


// event listeners per div?
// doesnt exist yet
// function clickCapture(divIdEvent) {}

// test line
 clickStow(document.querySelector('#a1'));


// test line
// console.log('line 49');

const squares = document.querySelectorAll('#game-grid > div');

for (let i=0; i <= squares.length; i++) {
    squares[i].addEventListener('click', function() {
        clickStow(this.id);
    });
}

console.log(squares)

// - loop over the squares node list
// - add click event listener to each square
// - get the id of the square you clicked on (this.id)
// - Based on 0 or 1, add the move to your game Array