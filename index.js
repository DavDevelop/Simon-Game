const buttons = document.querySelectorAll(".buttons-container button");
const text = document.querySelector("h1");
const pageContainer = document.querySelector(".page-container");

const sounds = {
    green: new Audio("./sounds/green.mp3"),
    red: new Audio("./sounds/red.mp3"),
    yellow: new Audio("./sounds/yellow.mp3"),
    blue: new Audio("./sounds/blue.mp3"),
    wrong: new Audio("./sounds/wrong.mp3")
}

const gameState = {
    gameSequence: [],
    userSequence: [],
    level: 0,
    isRunning: false
}

//Start

setStartEventListeners();

function startGame() {

    removeStartEventListeners();
    newLevel();

    gameState.isRunning = true;

    buttons.forEach((button) => {
        button.addEventListener("click", handleUserClick);
    })

}

//GAME LOGIC

function newLevel() {
    gameState.level++;
    gameState.userSequence = [];
    addRandomButtonToSequence();
    showNewButton();
    updateText("level", gameState.level);
}

function addRandomButtonToSequence() {
    gameState.gameSequence.push(buttons[Math.floor(Math.random() * 4)]);
}

function showNewButton() {
    const newButton = gameState.gameSequence.at(-1);
    buttonClick(newButton);
}

function handleUserClick(event) {
    const clickedButton = event.currentTarget;
    buttonClick(clickedButton);
    gameState.userSequence.push(clickedButton);
    controlUserSequence(gameState.userSequence.length - 1);
}

function controlUserSequence(i) {
    if (gameState.userSequence[i] !== gameState.gameSequence[i]){
        buttons.forEach((btn) => btn.removeEventListener("click", handleUserClick));
        setTimeout(gameOver, 500);
        gameState.isRunning = false;
        return;
    }

    if (gameState.userSequence.length === gameState.gameSequence.length) {
        setTimeout(newLevel, 1000);
    }
}

function updateText(type, level){
    if (type === "level") {
        text.textContent = "Level " + level;
    }
    else if (type === "gameOver") {
        text.textContent = "Game Over, Press A or touch the screen to Restart";
    }
}

function gameOver() {
    resetGame();
    backgroundErrorEffect();
    playSound("wrong");
    updateText("gameOver");
    setStartEventListeners();
}

function resetGame() {
    gameState.gameSequence = [];
    gameState.userSequence = [];
    gameState.level = 0;
}

//START EVENTS

function setStartEventListeners() {
    document.addEventListener("keydown", handleEvents);
    document.addEventListener("touchstart", handleEvents);
}

function removeStartEventListeners() {
    document.removeEventListener("keydown", handleEvents);
    document.removeEventListener("touchstart", handleEvents);
}

function handleEvents(event) {
    if(!gameState.isRunning && (!event.key || event.key.toLowerCase() === "a")) {
        setTimeout(startGame, 300);
    }
}

//UI & FEEDBACK

function buttonClick(button) {
    button.classList.add("clicked");
    playSound(button.classList[0]);
    setTimeout(() => {
        button.classList.remove("clicked");
    }, 200)
}

function playSound(type) {
    const audio = sounds[type];
    audio.currentTime = 0;
    audio.play();
}

function backgroundErrorEffect() {
    pageContainer.classList.add("error");
    setTimeout(() => {
        pageContainer.classList.remove("error");
    }, 200)
}

