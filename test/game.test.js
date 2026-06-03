const assert = require("node:assert/strict");
const test = require("node:test");

const {
  applyMove,
  createInitialState,
  getStatusMessage,
  resetScore,
  startNewRound,
} = require("../script");

function playMoves(moves) {
  return moves.reduce((state, move) => applyMove(state, move), createInitialState());
}

test("players alternate turns and claimed cells cannot be overwritten", () => {
  const firstMove = applyMove(createInitialState(), 0);
  const blockedMove = applyMove(firstMove, 0);
  const secondMove = applyMove(blockedMove, 4);

  assert.deepEqual(secondMove.board, ["X", "", "", "", "O", "", "", "", ""]);
  assert.equal(secondMove.currentPlayer, "X");
});

test("detects an X win, records the score, and disables later moves", () => {
  const state = playMoves([0, 3, 1, 4, 2]);
  const ignoredMove = applyMove(state, 5);

  assert.equal(state.winner, "X");
  assert.deepEqual(state.winningCombination, [0, 1, 2]);
  assert.equal(state.score.X, 1);
  assert.equal(getStatusMessage(state), "Player X wins!");
  assert.deepEqual(ignoredMove.board, state.board);
});

test("detects a draw and increments draw score", () => {
  const state = playMoves([0, 1, 2, 4, 3, 5, 7, 6, 8]);

  assert.equal(state.winner, null);
  assert.equal(state.isDraw, true);
  assert.equal(state.score.draws, 1);
  assert.equal(getStatusMessage(state), "It's a draw!");
});

test("new round preserves score while reset score clears everything", () => {
  const wonState = playMoves([0, 3, 1, 4, 2]);
  const newRound = startNewRound(wonState);
  const reset = resetScore(wonState);

  assert.deepEqual(newRound.board, Array(9).fill(""));
  assert.equal(newRound.score.X, 1);
  assert.equal(newRound.currentPlayer, "X");
  assert.deepEqual(reset.score, { X: 0, O: 0, draws: 0 });
  assert.deepEqual(reset.board, Array(9).fill(""));
});
