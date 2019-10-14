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
    switch (chosenIdLiteral) {
        case 'a1':
            clickBox(0, 0, playToken);
            document.querySelector(`#${chosenIdLiteral}`).innerText = playToken;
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

//
function clickCapture(divIdEvent) {}

// test line
 clickStow(document.querySelector('#c2'));

// test line
// console.log('line 49');