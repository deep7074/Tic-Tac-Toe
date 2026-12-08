const board = Array(9).fill(null);
let currentPlayer = "X";
let gameActive = true;

const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function playMove(cell, index) {
    if (!gameActive || board[index]) return;

    board[index] = currentPlayer;
    cell.innerText = currentPlayer;

    if (checkWinner()) {
        showResultScreen(`Player ${currentPlayer} wins!`);
        gameActive = false;
    } else if (board.every(cell => cell !== null)) {
        showResultScreen("It's a draw!");
        gameActive = false;
    } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        document.getElementById("status").innerText = `Player ${currentPlayer}'s turn`;
    }
}

function checkWinner() {
    return winningCombos.some(combo => 
        combo.every(index => board[index] === currentPlayer)
    );
}

function showResultScreen(message) {
    const resultScreen = document.getElementById("resultScreen");
    const resultMessage = document.getElementById("resultMessage");

    resultMessage.innerText = message;
    resultScreen.style.visibility = "visible";
}

function resetGame() {
    board.fill(null);
    document.querySelectorAll(".cell").forEach(cell => (cell.innerText = ""));
    currentPlayer = "X";
    gameActive = true;
    document.getElementById("status").innerText = "Player X's turn";
}

function startNewGame() {
    resetGame();
    document.getElementById("resultScreen").style.visibility = "hidden";
}

