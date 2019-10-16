let xPlayerName = "Default XPlayer";
let oPlayerName = "Default OPlayer";
let xPlayerToken = "IIII"
let oPlayerToken = "WWWW"

let firstMoveMethod = "random";
let lastLoser = "testLastLoserX";
let  firstMove = "xPlayerName";

// listen for submit button ( <input type="submit"> )
// get form data

const form = document.getElementById('game-setup');
// DOMElement.addEventListener
form.addEventListener('submit', function(e) {
    e.preventDefault();
    const xName = document.getElementById('x-player');
    const oName = document.getElementById('o-player');
    const xToken = document.getElementById('x-token');
    const oToken = document.getElementById('o-token');

    xPlayerName = xName.value;
    oPlayerName = oName.value;
    xPlayerToken = xToken.value;
    oPlayerToken = oToken.value;
    // get only stuff user put in w/o html

    // check is there are valid entries
    if (!xName || !oName || !xToken || !oToken) {
        return;
    }
    // set player names
    // set player tokens
    sessionStorage.setItem("xPlayerName", xPlayerName);
    sessionStorage.setItem("oPlayerName", oPlayerName);
    sessionStorage.setItem("xPlayerToken", xPlayerToken);
    sessionStorage.setItem("oPlayerToken", oPlayerToken);

    window.location.href = 'game.html';
});