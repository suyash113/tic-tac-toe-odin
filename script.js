const gameBoard = (function () {

    let board    = ["", "", "", "", "", "", "", "", ""]

    const getBoard = () => board;

    const updateBoard = (index, marker) => {
        if (board[index] === "") {
            board[index] = marker;
            return true;
        }
        return false;
    };

    const resetBoard = () => {
        board = ["", "", "", "", "", "", "", "", ""];
    };

    return { getBoard, updateBoard, resetBoard };
})();

const Player = (name, marker) => {
    return { name, marker };
};

const GameController = (function() {
    const playerX = Player("Player X", "X");
    const playerO = Player("Player O", "O");
    let currentPlayer = playerX;
    let gameOver = false;

    const boxes = document.querySelectorAll(".box");
    const statusText = document.querySelector("#status");

    const checkWin = () => {
        const board = gameBoard.getBoard();
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];

        return winPatterns.some(pattern => {
            const [a, b, c] = pattern;
            return board[a] !== "" && board[a] === board[b] && board[a] === board[c];
        });
    };

    const playRound = (index, element) => {
        if (gameOver) return;

        // Try to update the board data
        if (gameBoard.updateBoard(index, currentPlayer.marker)) {
            element.textContent = currentPlayer.marker; // Update Visuals

            if (checkWin()) {
                statusText.textContent = `${currentPlayer.name} Wins!`;
                gameOver = true;
            } else if (!gameBoard.getBoard().includes("")) {
                statusText.textContent = "It's a Tie!";
                gameOver = true;
            } else {
                // Switch Player
                currentPlayer = currentPlayer === playerX ? playerO : playerX;
                statusText.textContent = `${currentPlayer.name}'s Turn`;
            }
        }
    };

    // Add event listeners
    boxes.forEach(box => {
        box.addEventListener("click", (e) => {
            const index = e.target.dataset.index;
            playRound(index, e.target);
        });
    });

    return {
        reset: () => {
            gameBoard.resetBoard();
            boxes.forEach(box => box.textContent = "");
            currentPlayer = playerX;
            gameOver = false;
            statusText.textContent = "Player X's Turn";
        }
    };
})();

// Connect the Reset Button
document.querySelector("#reset-btn").addEventListener("click", GameController.reset);