const playBoard = document.querySelector(".play-board");

let foodX = 40, foodY = 40;

const initGame = () => {
    let htmlMarkup = `<div class="food" style="grid-area: ${foodY} / ${foodY}"></div>`
    playBoard.innerHTML = htmlMarkup;
}
initGame();