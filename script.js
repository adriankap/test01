(function () {
  const PLAYERS = {
    X: "X",
    O: "O",
  };

  const WINNING_COMBINATIONS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  function createInitialState() {
    return {
      board: Array(9).fill(""),
      currentPlayer: PLAYERS.X,
      winner: null,
      winningCombination: [],
      isDraw: false,
      score: {
        X: 0,
        O: 0,
        draws: 0,
      },
    };
  }

  function findWinningCombination(board) {
    return (
      WINNING_COMBINATIONS.find(([first, second, third]) => {
        return board[first] && board[first] === board[second] && board[first] === board[third];
      }) || []
    );
  }

  function getNextPlayer(player) {
    return player === PLAYERS.X ? PLAYERS.O : PLAYERS.X;
  }

  function applyMove(state, cellIndex) {
    if (
      !Number.isInteger(cellIndex) ||
      cellIndex < 0 ||
      cellIndex >= state.board.length ||
      state.board[cellIndex] ||
      state.winner ||
      state.isDraw
    ) {
      return state;
    }

    const board = [...state.board];
    board[cellIndex] = state.currentPlayer;

    const winningCombination = findWinningCombination(board);
    const winner = winningCombination.length > 0 ? state.currentPlayer : null;
    const isDraw = !winner && board.every(Boolean);
    const score = { ...state.score };

    if (winner) {
      score[winner] += 1;
    } else if (isDraw) {
      score.draws += 1;
    }

    return {
      ...state,
      board,
      currentPlayer: winner || isDraw ? state.currentPlayer : getNextPlayer(state.currentPlayer),
      winner,
      winningCombination,
      isDraw,
      score,
    };
  }

  function startNewRound(state) {
    return {
      ...state,
      board: Array(9).fill(""),
      currentPlayer: PLAYERS.X,
      winner: null,
      winningCombination: [],
      isDraw: false,
    };
  }

  function resetScore(state) {
    return {
      ...startNewRound(state),
      score: {
        X: 0,
        O: 0,
        draws: 0,
      },
    };
  }

  function getStatusMessage(state) {
    if (state.winner) {
      return `Player ${state.winner} wins!`;
    }

    if (state.isDraw) {
      return "It's a draw!";
    }

    return `Player ${state.currentPlayer}, make your move.`;
  }

  function initializeGame(documentRef) {
    const cells = Array.from(documentRef.querySelectorAll("[data-cell-index]"));
    const status = documentRef.getElementById("game-status");
    const newRoundButton = documentRef.getElementById("new-round");
    const resetScoreButton = documentRef.getElementById("reset-score");
    const scoreX = documentRef.getElementById("score-x");
    const scoreO = documentRef.getElementById("score-o");
    const scoreDraws = documentRef.getElementById("score-draws");

    let state = createInitialState();

    function render() {
      status.textContent = getStatusMessage(state);
      scoreX.textContent = String(state.score.X);
      scoreO.textContent = String(state.score.O);
      scoreDraws.textContent = String(state.score.draws);

      cells.forEach((cell, index) => {
        const mark = state.board[index];
        cell.textContent = mark;
        cell.disabled = Boolean(mark || state.winner || state.isDraw);
        cell.classList.toggle("mark-o", mark === PLAYERS.O);
        cell.classList.toggle("winning-cell", state.winningCombination.includes(index));
        cell.setAttribute(
          "aria-label",
          mark ? `Cell ${index + 1}, marked ${mark}` : `Cell ${index + 1}, empty`
        );
      });
    }

    cells.forEach((cell) => {
      cell.addEventListener("click", () => {
        state = applyMove(state, Number(cell.dataset.cellIndex));
        render();
      });
    });

    newRoundButton.addEventListener("click", () => {
      state = startNewRound(state);
      render();
    });

    resetScoreButton.addEventListener("click", () => {
      state = resetScore(state);
      render();
    });

    render();
  }

  if (typeof document !== "undefined") {
    initializeGame(document);
  }

  if (typeof module !== "undefined") {
    module.exports = {
      PLAYERS,
      WINNING_COMBINATIONS,
      applyMove,
      createInitialState,
      findWinningCombination,
      getStatusMessage,
      resetScore,
      startNewRound,
    };
  }
})();
