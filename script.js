function gameBoard() {
    let board = []
    
    for (let i = 0; i < 9; i++) {
        const newSquare = square(i)
        board.push(newSquare);
    }

    const getBoard = () => {
        return board
    }

    const displayBoard = () => {
        for (i = 0; i < 9; i += 3) {
            firstItem = i
            lastItem = firstItem + 3
            const row = board.slice(firstItem, lastItem);
        }
    }
    const placeOnBoard = (piece, selectedSquare) => {
        let square = board.find((s) => s.getContent() == selectedSquare)
        square.changeContent(piece);
    };
    const emptyBoardSquares = () => {
        return board.filter((square) => boardRange.includes(square.getContent()))
    }
    const checkBoardForWinner = () => {
        const isConsecutiveThree = (combo) => {
            if (combo.some(square => square.getContent() === null)) {
                return false
            } else {
                return combo.every((square) => square.getContent() === combo[0].getContent())
            }
        }
        const inARow = () => {
            for (i = 0; i < 9; i += 3) {
                const firstItem = i
                const lastItem = firstItem + 3
                const row = board.slice(firstItem, lastItem);
                if (isConsecutiveThree(row)) {
                    row.forEach((square) => square.changeToWinner());
                    return true
                }
            }
        }

        const inAColumn = () => {
            for (i = 0; i < 3; i++) {
                const squares = [i, i + 3, i + 6]
                const column = board.filter((square, index) => {
                    if (squares.includes(index)) {
                        return square
                    }
                } );
                if (isConsecutiveThree(column)) {
                    column.forEach((square) => square.changeToWinner());
                    return true
                }
            }
        }

        const inADiagonal = () => {
            for (i = 0; i < 3; i += 2) {
                const squares = i == 0 ? [i, i + 4, i + 8] : [i, i + 2, i + 4]
                const diagonal = board.filter((square, index) => {
                    if (squares.includes(index)) {
                        return square
                    }
                } );
                if (isConsecutiveThree(diagonal)) {
                    diagonal.forEach((square) => square.changeToWinner());
                    return true
                }
            }
        }
        if (inARow() || inAColumn() || inADiagonal()) {
            return true
        }
        return  null
    }

    const resetBoard = () => {
        for (const square of board) {
            square.resetSquare()
        }
    }

    const deleteBoard = () => {
        while (target.hasChildNodes()) {
            target.removeChild(target.firstChild);
        }
    };

    const getWinningSquares = (squares) => {
        return squares
    }

    return {
        getBoard,
        displayBoard,
        emptyBoardSquares,
        placeOnBoard,
        checkBoardForWinner,
        getWinningSquares,
        resetBoard,
        deleteBoard
    };
}

function square(position) {
    let content = null;
    let winner = false
    
    const getContent = () => content;

    const changeContent = (newContent) => {
        content = newContent
    }

    const isEmpty = () => {
        if (content === null) {
            return true
        }

        return false
    }

    const resetSquare = () => {
        changeContent(null);
    }

    const changeToWinner = () => {
        winner = true;
    }

    const isWinner = () => {
        return winner
    }

    return {
        getContent,
        changeContent,
        isEmpty,
        resetSquare,
        changeToWinner,
        isWinner
    }
}


function Player() {
    let name = null
    let piece = null

    const setName = (newName) => name = newName;
    const getName = () => name;
    
    const setPiece = (newPiece) => piece = newPiece;
    const getPiece = () => piece;

    return {
        setName,
        getName,
        setPiece,
        getPiece
    }
}

function Game(names) {
    const players = [];
    const board = gameBoard();
    let turn = 0;
    let playerTurn = null;
    let gameFinished = false
    let winner = null;
    

    const setupPlayers = () => {
        const playerOne = Player()
        playerOne.setName(names["player-one-name-input"])
        playerOne.setPiece("X")

        const playerTwo = Player()
        playerTwo.setName(names["player-two-name-input"]);
        playerTwo.setPiece("O");

        players.push(playerOne, playerTwo);
    }

    const turnIndicator = document.createElement("p");
    turnIndicator.classList.add("turn-indicator");

    
    const changeTurn = () => {
        turn += 1

        if ((turn % 2) === 0 ) {
            playerTurn = players[1]
        } else {
            playerTurn = players[0]
        }

        return playerTurn
    }

    const playTurn = (square) => {
        if (square) {
            placePiece(square)
        }
        
        if (turn > 3) {
            if (board.checkBoardForWinner()) {
                winner = playerTurn
                return endGame(winner)
            } else if (turn === 9 && winner == null) {
                return endGame()
            } else {
                changeTurn()
            }
        } else {
            changeTurn()
        }
    }

    const placePiece = (square) => {
        square.changeContent(playerTurn.getPiece());
    }

    const restartGame = () => {
        turn = 0;
        playerTurn = null;
        board.resetBoard();
        playTurn();
    }

    const endGame = () => {
        return gameFinished = true;
    }

    const getGameFinished = () => gameFinished; 

    const getWinner = () => winner;

    const getBoard = () => board.getBoard();

    const getTurn = () => turn;

    const getPlayerTurn = () => playerTurn;

    const getPlayers = () => players;

    return {
        setupPlayers,
        getBoard,
        getTurn,
        getPlayerTurn,
        playTurn,
        getPlayers,
        restartGame,
        getGameFinished,
        getWinner
    }

}

function ScreenController() {
    preGame()

    function preGame(names) {
        const main = document.querySelector("main");
        main.replaceChildren();

        if (names) {
            startGame({"player-one-name-input": names[0], "player-two-name-input": names[1]});
        }else {
            getNames();
        }
    }

    function askToKeepNames(game, gameUI) {
        gameUI.main.replaceChildren()
        keepNamesForm(game, gameUI);
    }

    function getNames() {
        const main = document.querySelector("main");
        main.replaceChildren();

        getNamesForm();        
    }

    function getNamesForm() {
        const main = document.querySelector("main");
        let names = null

        form = document.createElement("form");
        form.name = "get-names-form"
        form.action = ""
        form.method = "GET"
        form.addEventListener("submit", (e) => {
            e.preventDefault()
            const formData = new FormData(e.target);
            const formValues = Object.fromEntries(formData);
            names = formValues;
            startGame(formValues)
        })

        const formContent = document.createElement("div");
        formContent.classList.add("form-content-container");
        form.append(formContent);

        const firstInputDiv = document.createElement("div");
        firstInputDiv.classList.add("name-input-container");
        formContent.append(firstInputDiv);

        const playerOneNameInputLabel = document.createElement("label");
        playerOneNameInputLabel.htmlFor = "player-one-name"
        playerOneNameInputLabel.textContent = `Player 1's name:`

        const playerOneNameInput = document.createElement("input");
        setAttributes(playerOneNameInput, {
            type: "text",
            id: "player-one-name",
            name: "player-one-name-input",
            required: true
        });

        firstInputDiv.append(playerOneNameInputLabel, playerOneNameInput)

        const secondInputDiv = document.createElement("div");
        secondInputDiv.classList.add("name-input-container");
        formContent.append(secondInputDiv);

        const playerTwoNameInputLabel = document.createElement("label");
        playerTwoNameInputLabel.htmlFor = "player-two-name"
        playerTwoNameInputLabel.textContent = `Player 2's name:`

        const playerTwoNameInput = document.createElement("input");
        setAttributes(playerTwoNameInput, {
            type: "text",
            id: "player-two-name",
            name: "player-two-name-input",
            required: true
        });

        secondInputDiv.append(playerTwoNameInputLabel, playerTwoNameInput)

        const submitDiv = document.createElement("div");

        const submitBtn = document.createElement("button");
        submitBtn.id = "submit-btn";
        submitBtn.type = "submit";
        submitBtn.textContent = "Submit";

        submitDiv.append(submitBtn);

        formContent.append(submitDiv);

        main.append(form);
    }

    function keepNamesForm(game, gameUI) {
        form = document.createElement("form");
        form.name = "keep-names-form"
        form.action = ""
        form.method = "GET"
        form.addEventListener("submit", (e) => {
            e.preventDefault()
            const formData = new FormData(e.target);
            const formValues = Object.fromEntries(formData);
            if (formValues["keep-names"] === "true") {
                const names = [game.getPlayers()[0].getName(), game.getPlayers()[1].getName()];
                preGame(names)
            } else {
                preGame()
            }
        })
        
        const formContent = document.createElement("div");
        formContent.classList.add("keep-names-form-container")
        form.append(formContent);

        const formFieldset = document.createElement("fieldset");
        formContent.append(formFieldset);

        const fieldsetLegend = document.createElement("legend");
        fieldsetLegend.textContent = "Keep the same names?";
        formFieldset.append(fieldsetLegend);

        const inputDiv = document.createElement("div");
        inputDiv.classList.add("radio-options-container");
        formFieldset.append(inputDiv);

        const yesInput = document.createElement("input");
        setAttributes(yesInput, {
            type: "radio",
            id: "keep-yes",
            name: "keep-names",
            value: true,
            required: true
        });

        const yesLabel = document.createElement("label");
        yesLabel.htmlFor = "keep-yes";
        yesLabel.textContent = "Yes";

        const yesContainer = document.createElement("div");
        yesContainer.classList.add("radio-button-container");

        const noInput = document.createElement("input");
        setAttributes(noInput, {
            type: "radio",
            id: "keep-no",
            name: "keep-names",
            value: false,
            required: true
        });

        yesContainer.append(yesInput, yesLabel);

        const noLabel = document.createElement("label");
        noLabel.htmlFor = "keep-no";
        noLabel.textContent = "No";

        const noContainer = document.createElement("div");
        noContainer.classList.add("radio-button-container");
        noContainer.append(noInput, noLabel);

        inputDiv.append(yesContainer, noContainer);

        const submitDiv = document.createElement("div");

        const submitBtn = document.createElement("button");
        submitBtn.id = "submit-btn";
        submitBtn.type = "submit";
        submitBtn.textContent = "Submit";

        submitDiv.append(submitBtn);

        formContent.append(submitDiv);

        gameUI.main.append(form);
    }
    
    function startGame(names) {
        const game = Game(names);
        game.setupPlayers();
        const board = game.getBoard();
        const gameUI = UI();
        gameUI.restartBtn.addEventListener("click", () => {
            game.restartGame();
            updateScreen(game, board, gameUI);
        });
        
        game.playTurn();
        updateScreen(game, board, gameUI);

        return game
    }

    function UI() {
        const main = document.querySelector("main");
        main.replaceChildren();

        const gameContainer = createElement("section", "game-container");

        const gameInfo = createElement("div", "game-info");
        const gameBoardContainer = createElement("div", "game-board-container");

        const restartBtn = createElement("button", "restart-btn");
        restartBtn.textContent = "Restart Game";

        gameContainer.append(gameInfo, gameBoardContainer);
        main.append(gameContainer);

        return {
            main,
            gameContainer,
            gameInfo,
            gameBoardContainer,
            restartBtn
        }

    }


    function updateScreen(game, board, gameUI) {
        const player = game.getPlayerTurn()

        gameUI.gameBoardContainer.replaceChildren()

        updateText(game, player, gameUI)

        const boardEl = updateBoardDisplay(game, board, gameUI)
        gameUI.gameBoardContainer.appendChild(boardEl)

        if (game.getTurn() > 1) {
            gameUI.main.append(gameUI.restartBtn);
        }

        if (game.getGameFinished()) {
            gameUI.main.removeChild(gameUI.restartBtn);
            createPlayAgainBtn(game, gameUI);
        }
    }

    function createPlayAgainBtn(game, gameUI) {
        const playAgainBtn = createElement("button", "play-button");
        playAgainBtn.addEventListener("click", () => {
            askToKeepNames(game, gameUI);
        });
        playAgainBtn.textContent = "Play Again";
        gameUI.main.append(playAgainBtn);
    }

    function updateBoardDisplay(game, board, gameUI) {
        const boardEl = document.createElement("div");
        boardEl.classList.add("game-board");

        updateSquaresDisplay(game, board, boardEl, gameUI);

        return boardEl
    }

    function updateSquaresDisplay(game, board, boardEl, gameUI) {
        for (let i = 0; i < board.length; i++) {
            const squareEl = document.createElement("div");
            squareEl.classList.add("square")
            if (board[i].isEmpty() && !game.getGameFinished()) {
                squareEl.classList.add("empty")
                squareEl.addEventListener("click", () => {
                    playTurn(game, board, board[i], gameUI);
                })
            } else {
                squareEl.classList.add("occupied")
                squareEl.textContent = board[i].getContent()

                if (game.getGameFinished() && board[i].isWinner()) {
                    squareEl.classList.add("winning-square");
                }
            }
            boardEl.appendChild(squareEl)
        }
    }

    function updateText(game, player, gameUI) {

        const finishedGame = () => {
            gameUI.gameInfo.removeChild(gameUI.gameInfo.firstChild);

            const playerIndicator = document.querySelector(".player-indicator");
            
            if (game.getWinner()) {
                playerIndicator.textContent = `${game.getWinner().getName()} WINS!`
            } else {
                playerIndicator.textContent = "IT'S A TIE!"
            }
        }

        const ongoingGame = () => {
            gameUI.gameInfo.replaceChildren();

            const turnCount = document.createElement("h2");
            turnCount.classList.add("turnCount");
            turnCount.textContent = `Turn #${game.getTurn()}`

            const playerIndicator = document.createElement("h2");
            playerIndicator.classList.add("player-indicator");
            playerIndicator.textContent = `${player.getName()}'s turn! (${player.getPiece()}'s)`

            gameUI.gameInfo.append(turnCount, playerIndicator);
        }

        if (game.getGameFinished()) {
            return finishedGame();
        } else {
            return ongoingGame();
        }
        
    }

    function playTurn(game, board, square, gameUI) {
        game.playTurn(square)
        updateScreen(game, board, gameUI)
    }
}

function gameInitializer() {
    const main = document.querySelector("main");
    const startScreen = createElement("div", "start-screen");
    main.append(startScreen)
    const playBtn = createElement("button", "play-button");
    playBtn.addEventListener("click", ScreenController);
    playBtn.textContent = "PLAY"
    startScreen.append(playBtn)
}

function createElement (type, elementClass) {
    element = document.createElement(`${type}`)
    element.classList.add(`${elementClass}`)
    return element
}

function setAttributes(el, attribs) {
    Object.entries(attribs).forEach(([key, value]) => {
        el.setAttribute(key, value);
    });
}

const newGame = gameInitializer()
