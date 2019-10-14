// gameArray ::: board state
let gameArray = [
    ['','',''],
    ['','',''],
    ['','','']
];
// playToken ::: what gets put in gameArray
let playToken = 'playToken test';
// 
let boxPlayed = 'boxPlayed test'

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
            clickBox(0, 0, playToken);
            chosenNode.innerText = playToken;
            break;
        case 'a2':
            clickBox(0, 1, playToken);
            document.querySelector(`#${chosenIdLiteral}`).innerText = playToken;
            break;
        case 'a3':
            clickBox(0, 2, playToken);
            document.querySelector(`#${chosenIdLiteral}`).innerText = playToken;
            break;
        case 'b1':
            clickBox(1, 0, playToken);
            document.querySelector(`#${chosenIdLiteral}`).innerText = playToken;
            break;
        case 'b2':
            clickBox(1,1,playToken);
            document.querySelector(`#${chosenIdLiteral}`).innerText = playToken;
            break;
        case 'b3':
            clickBox(1,2,playToken);
            document.querySelector(`#${chosenIdLiteral}`).innerText = playToken;
            break;  
        case 'c1':
            clickBox(2,0,playToken);
            document.querySelector(`#${chosenIdLiteral}`).innerText = playToken;
            break;
        case 'c2':
            clickBox(2,1,playToken);
            document.querySelector(`#${chosenIdLiteral}`).innerText = playToken;
            break;
        case 'c3':
            clickBox(2,2,playToken);
            document.querySelector(`#${chosenIdLiteral}`).innerText = playToken;
            break;         
        default:
            console.log('something broke');
    }
}



//win  conditions
let winA = gameArray[0].toString();
let winB = gameArray[1].toString();
let winC = gameArray[2].toString();

// .flat x=1 o=10

let winD = (gameArray[0][0] + gameArray[0][1] + gameArray[0][2]);
let winE = gameArray[0].toString();
let winF = gameArray[0].toString();
let winG = gameArray[0].toString();
let winH = gameArray[0].toString();

gameArray[0][0] = 'x';
gameArray[0][1] = 'x';
gameArray[0][2] = 'x';

// function checkWinCondition(currentArray) {
//     if () {
//         console.log('win');
//     }
// }
// checkWinCondition(gameArray);

// event listeners per div?
function clickCapture(divIdEvent) {}

// test line
 console.log(clickStow(document.querySelector('#c2')));

// test line
// console.log('line 49');