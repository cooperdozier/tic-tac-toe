let xPlayerName = "Player X";
let oPlayerName = "Player O";
let xPlayerToken = "X"
let oPlayerToken = "O"

// store form element dom node as formHandle
const formHandle = document.getElementById('game-setup');

// DOMElement.addEventListener
// listen for submit button and get form data
formHandle.addEventListener('submit', function(e) {
    e.preventDefault();
    const xName = document.getElementById('x-player');
    const oName = document.getElementById('o-player');
    const xToken = document.getElementById('x-token');
    const oToken = document.getElementById('o-token');

    // get only stuff user put in w/o html
    xPlayerName = xName.value;
    oPlayerName = oName.value;
    xPlayerToken = xToken.value;
    oPlayerToken = oToken.value;

    // check is there are non-empty entries
    if (!xName || !oName || !xToken || !oToken) {
        return;
    }

    // set player names and tokens
    sessionStorage.setItem("xPlayerName", xPlayerName);
    sessionStorage.setItem("oPlayerName", oPlayerName);
    sessionStorage.setItem("xPlayerToken", xPlayerToken);
    sessionStorage.setItem("oPlayerToken", oPlayerToken);

    window.location.href = 'game.html';
});