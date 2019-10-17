


// function afterMoveClick() {

//     if (currentPlayer === 0) {
//         currentPlayer = 1;
//     } else {
//         currentPlayer = 0;
//     }

//     checkWinner();
// }


// event listeners per div?
// doesnt exist yet
// function clickCapture(divIdEvent) {}




// test line
// console.log('line 49');


function checkWinner(lastPlayer) {
    if ( (row1 || row2 || row3 || column1 || column2 || column3 || diag1 || diag2) === (3 || 30) ) {
        console.log('winner');
        lastPlayer.isWinner = true;
        return;
    } else if (playCount >= 9) {
        draw = true;
        console.log('loser');
        return;
    } else {
        return;
    }
}

// function cW2() {
//     if ( (row1 || row2 || row3 || column1 || column2 || column3 || diag1 || diag2) === (3 || 30) ) {
//         console.log('winner');
//         return;
//     } else if (playCount >= 9) {
//         draw = true;
//         return;
//     } else {
//         return;
//     }
// }


// //win  conditions
// let winA = gameArray[0].toString();
// let winB = gameArray[1].toString();
// let winC = gameArray[2].toString();

// // .flat x=1 o=10

// let winD = (gameArray[0][0] + gameArray[0][1] + gameArray[0][2]);
// let winE = gameArray[0].toString();
// let winF = gameArray[0].toString();
// let winG = gameArray[0].toString();
// let winH = gameArray[0].toString();




// function checkWinCondition(currentArray) {
//     if () {
//         console.log('win');
//     }
// }
// checkWinCondition(gameArray);


// gameArray ::: 0=blank 1=x 2=o
let gameArray = [
    [0,0,0],
    [0,0,0],
    [0,0,0]
]

// capture click - write a listener per div#id
// which calls a function with input of div#id 
// one function
// com pact it later



function getClick(divId) {
    
}
getClick( ??? ) {

}


// gameArray[0][1] access multidimensioned array ::: line 1 slot 2

// listen for click at each cell
// document.querySelector(".game-grid > div").addEventListener('click', function(e) {
//     // catch div id
//     let clickedBox = document.getElementById(e).getAttribute('id');

//     switch (clickedBox)

//     // display 'press x or o'
//     // listen for x or o pressed
//     // set box

//     gameArray[0][0] = 1;
//     gameArray[0][1] = 1;
//     gameArray[0][2] = 1;
//     gameArray[1][0] = 1;
//     gameArray[1][1] = 1;

// });

// check for win or draw
// IF match (AAA, BBB, CCC, 111, 222, 333, a1-b2-c3, a3-b2-c1) with 1 or 2 
// OR  DEFAULT no more moves
// set winner to last move if win
// DEFAULT set draw
// SHOW win player and line or draw
// SHOW reset button
// switch(winningLine[]) {
//     case 'AAA':
//         winCondition('AAA')
//         break;
//     case 'BBB':
//         winCondition('BBB')
//         break;
//     case 'CCC':
//         winCondition('CCC');
//         break;
// }

// let winningLine = ['AAA','BBB','CCC','111','222','333','A1B2C3','A3B2C1']
// function winCondition(winningLine) {
//     winner = last mover
//     highlight AAA
//     show reset button
// }

// listen for reset button
// reset gameArray


// optional stuff
// set last loser
// everything relating to setup.js