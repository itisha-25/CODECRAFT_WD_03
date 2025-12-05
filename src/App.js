import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  // Check for winner
  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6] // diagonals
    ];

    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  // Check if board is full
  const isBoardFull = (squares) => {
    return squares.every(square => square !== null);
  };

  // AI move using minimax algorithm
  const minimax = (squares, isMaximizing) => {
    const winner = checkWinner(squares);
    
    if (winner === 'O') return 10;
    if (winner === 'X') return -10;
    if (isBoardFull(squares)) return 0;

    if (isMaximizing) {
      let bestScore = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (squares[i] === null) {
          squares[i] = 'O';
          let score = minimax(squares, false);
          squares[i] = null;
          bestScore = Math.max(score, bestScore);
        }
      }
      return bestScore;
    } else {
      let bestScore = Infinity;
      for (let i = 0; i < 9; i++) {
        if (squares[i] === null) {
          squares[i] = 'X';
          let score = minimax(squares, true);
          squares[i] = null;
          bestScore = Math.min(score, bestScore);
        }
      }
      return bestScore;
    }
  };

  const getBestMove = (squares) => {
    let bestScore = -Infinity;
    let bestMove = null;

    for (let i = 0; i < 9; i++) {
      if (squares[i] === null) {
        squares[i] = 'O';
        let score = minimax(squares, false);
        squares[i] = null;
        if (score > bestScore) {
          bestScore = score;
          bestMove = i;
        }
      }
    }
    return bestMove;
  };

  // Handle player click
  const handleClick = (index) => {
    if (board[index] || !isPlayerTurn || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      setGameOver(true);
      return;
    }

    if (isBoardFull(newBoard)) {
      setGameOver(true);
      return;
    }

    setIsPlayerTurn(false);
  };

  // AI makes move
  useEffect(() => {
    if (!isPlayerTurn && !gameOver) {
      setTimeout(() => {
        const aiMove = getBestMove([...board]);
        if (aiMove !== null) {
          const newBoard = [...board];
          newBoard[aiMove] = 'O';
          setBoard(newBoard);

          const gameWinner = checkWinner(newBoard);
          if (gameWinner) {
            setWinner(gameWinner);
            setGameOver(true);
          } else if (isBoardFull(newBoard)) {
            setGameOver(true);
          } else {
            setIsPlayerTurn(true);
          }
        }
      }, 500);
    }
  }, [isPlayerTurn, board, gameOver]);

  // Reset game
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setWinner(null);
    setGameOver(false);
  };

  return (
    <div className="App">
      <h1>Tic Tac Toe</h1>
      <div className="game-info">
        {!gameOver && (
          <p>{isPlayerTurn ? "Your turn (X)" : "AI is thinking... (O)"}</p>
        )}
        {gameOver && winner && (
          <p className="winner">{winner === 'X' ? 'You Win!' : 'AI Wins!'}</p>
        )}
        {gameOver && !winner && (
          <p className="draw">It's a Draw!</p>
        )}
      </div>
      <div className="board">
        {board.map((cell, index) => (
          <button
            key={index}
            className={`cell ${cell}`}
            onClick={() => handleClick(index)}
            disabled={!isPlayerTurn || gameOver}
          >
            {cell}
          </button>
        ))}
      </div>
      <button className="reset-btn" onClick={resetGame}>
        New Game
      </button>
    </div>
  );
}

export default App;
