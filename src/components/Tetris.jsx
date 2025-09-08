import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button.jsx';

// テトリミノの形状定義
const TETROMINOS = {
  I: {
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ],
    color: 'giraffe'
  },
  O: {
    shape: [
      [1, 1],
      [1, 1]
    ],
    color: 'panda'
  },
  T: {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0]
    ],
    color: 'elephant'
  },
  S: {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0]
    ],
    color: 'monkey'
  },
  Z: {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0]
    ],
    color: 'lion'
  },
  J: {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0]
    ],
    color: 'penguin'
  },
  L: {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0]
    ],
    color: 'rabbit'
  }
};

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;

// 空のボードを作成
const createEmptyBoard = () => {
  return Array(BOARD_HEIGHT).fill().map(() => Array(BOARD_WIDTH).fill(null));
};

// ランダムなテトリミノを取得
const getRandomTetromino = () => {
  const types = Object.keys(TETROMINOS);
  const randomType = types[Math.floor(Math.random() * types.length)];
  return {
    type: randomType,
    shape: TETROMINOS[randomType].shape,
    color: TETROMINOS[randomType].color,
    x: Math.floor(BOARD_WIDTH / 2) - Math.floor(TETROMINOS[randomType].shape[0].length / 2),
    y: 0
  };
};

// テトリミノを回転
const rotateTetromino = (shape) => {
  const rotated = shape[0].map((_, index) =>
    shape.map(row => row[index]).reverse()
  );
  return rotated;
};

// 衝突検出
const isCollision = (board, tetromino, dx = 0, dy = 0) => {
  for (let y = 0; y < tetromino.shape.length; y++) {
    for (let x = 0; x < tetromino.shape[y].length; x++) {
      if (tetromino.shape[y][x]) {
        const newX = tetromino.x + x + dx;
        const newY = tetromino.y + y + dy;
        
        if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
          return true;
        }
        
        if (newY >= 0 && board[newY][newX]) {
          return true;
        }
      }
    }
  }
  return false;
};

// ラインをクリア
const clearLines = (board) => {
  let linesCleared = 0;
  const newBoard = board.filter(row => {
    if (row.every(cell => cell !== null)) {
      linesCleared++;
      return false;
    }
    return true;
  });
  
  while (newBoard.length < BOARD_HEIGHT) {
    newBoard.unshift(Array(BOARD_WIDTH).fill(null));
  }
  
  return { board: newBoard, linesCleared };
};

const Tetris = () => {
  const [board, setBoard] = useState(createEmptyBoard());
  const [currentTetromino, setCurrentTetromino] = useState(getRandomTetromino());
  const [nextTetromino, setNextTetromino] = useState(getRandomTetromino());
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lines, setLines] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // テトリミノを固定
  const placeTetromino = useCallback(() => {
    const newBoard = board.map(row => [...row]);
    
    for (let y = 0; y < currentTetromino.shape.length; y++) {
      for (let x = 0; x < currentTetromino.shape[y].length; x++) {
        if (currentTetromino.shape[y][x]) {
          const boardY = currentTetromino.y + y;
          const boardX = currentTetromino.x + x;
          if (boardY >= 0) {
            newBoard[boardY][boardX] = currentTetromino.color;
          }
        }
      }
    }
    
    const { board: clearedBoard, linesCleared } = clearLines(newBoard);
    setBoard(clearedBoard);
    setLines(prev => prev + linesCleared);
    setScore(prev => prev + linesCleared * 100 * level);
    
    // 効果音再生（ライン消去時）
    if (linesCleared > 0) {
      const audio = new Audio('/src/assets/sounds/clear.wav');
      audio.play().catch(() => {});
    }
    
    setCurrentTetromino(nextTetromino);
    setNextTetromino(getRandomTetromino());
    
    // ゲームオーバー判定
    if (isCollision(clearedBoard, nextTetromino)) {
      setGameOver(true);
      const audio = new Audio('/src/assets/sounds/gameover.wav');
      audio.play().catch(() => {});
    }
  }, [board, currentTetromino, nextTetromino, level]);

  // テトリミノを下に移動
  const moveDown = useCallback(() => {
    if (!isCollision(board, currentTetromino, 0, 1)) {
      setCurrentTetromino(prev => ({ ...prev, y: prev.y + 1 }));
    } else {
      placeTetromino();
    }
  }, [board, currentTetromino, placeTetromino]);

  // キーボード操作
  const handleKeyPress = useCallback((event) => {
    if (gameOver || isPaused || !gameStarted) return;
    
    switch (event.key) {
      case 'ArrowLeft':
        if (!isCollision(board, currentTetromino, -1, 0)) {
          setCurrentTetromino(prev => ({ ...prev, x: prev.x - 1 }));
        }
        break;
      case 'ArrowRight':
        if (!isCollision(board, currentTetromino, 1, 0)) {
          setCurrentTetromino(prev => ({ ...prev, x: prev.x + 1 }));
        }
        break;
      case 'ArrowDown':
        moveDown();
        break;
      case 'ArrowUp':
      case ' ':
        const rotated = rotateTetromino(currentTetromino.shape);
        const rotatedTetromino = { ...currentTetromino, shape: rotated };
        if (!isCollision(board, rotatedTetromino)) {
          setCurrentTetromino(rotatedTetromino);
          const audio = new Audio('/src/assets/sounds/rotate.wav');
          audio.play().catch(() => {});
        }
        break;
    }
  }, [board, currentTetromino, gameOver, isPaused, gameStarted, moveDown]);

  // ゲームループ
  useEffect(() => {
    if (!gameStarted || gameOver || isPaused) return;
    
    const interval = setInterval(() => {
      moveDown();
    }, Math.max(100, 1000 - (level - 1) * 100));
    
    return () => clearInterval(interval);
  }, [gameStarted, gameOver, isPaused, level, moveDown]);

  // キーボードイベントリスナー
  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  // レベルアップ
  useEffect(() => {
    setLevel(Math.floor(lines / 10) + 1);
  }, [lines]);

  // ゲーム開始
  const startGame = () => {
    setGameStarted(true);
    setGameOver(false);
    setIsPaused(false);
    setBoard(createEmptyBoard());
    setCurrentTetromino(getRandomTetromino());
    setNextTetromino(getRandomTetromino());
    setScore(0);
    setLevel(1);
    setLines(0);
  };

  // ゲーム一時停止
  const togglePause = () => {
    if (gameStarted && !gameOver) {
      setIsPaused(!isPaused);
    }
  };

  // ボードとテトリミノを描画
  const renderBoard = () => {
    const displayBoard = board.map(row => [...row]);
    
    // 現在のテトリミノを描画
    if (gameStarted && !gameOver) {
      for (let y = 0; y < currentTetromino.shape.length; y++) {
        for (let x = 0; x < currentTetromino.shape[y].length; x++) {
          if (currentTetromino.shape[y][x]) {
            const boardY = currentTetromino.y + y;
            const boardX = currentTetromino.x + x;
            if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
              displayBoard[boardY][boardX] = currentTetromino.color;
            }
          }
        }
      }
    }
    
    return displayBoard;
  };

  const displayBoard = renderBoard();

  return (
    <div className="tetris-container flex flex-col items-center min-h-screen bg-gradient-to-br from-pink-100 via-blue-100 to-green-100 p-4">
      <h1 className="game-title text-4xl md:text-6xl font-bold text-center mb-6 text-purple-800">
        🐾 Animal Tetris 🐾
      </h1>
      
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* ゲームボード */}
        <div className="game-board relative">
          <div className="grid grid-cols-10 gap-1 p-4 bg-white/90 rounded-xl shadow-2xl border-4 border-purple-300 backdrop-blur-sm">
            {displayBoard.map((row, y) =>
              row.map((cell, x) => (
                <div
                  key={`${y}-${x}`}
                  className={`w-8 h-8 border border-gray-300 rounded-sm transition-all duration-200 ${
                    cell ? `bg-${cell} falling-block` : 'bg-gray-100/50'
                  }`}
                />
              ))
            )}
          </div>
          
          {/* ゲームオーバー・一時停止オーバーレイ */}
          {(gameOver || isPaused || !gameStarted) && (
            <div className="game-over-overlay absolute inset-0 bg-black/60 flex items-center justify-center rounded-xl">
              <div className="text-center text-white bg-white/10 p-8 rounded-2xl backdrop-blur-md border border-white/20">
                {gameOver && (
                  <>
                    <h2 className="text-3xl font-bold mb-4 animate-bounce">🎮 Game Over! 🎮</h2>
                    <p className="text-xl mb-4 score-display">Final Score: {score}</p>
                    <p className="text-lg mb-6">Level: {level} | Lines: {lines}</p>
                    <Button onClick={startGame} className="game-button bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-full shadow-lg">
                      🎯 Play Again
                    </Button>
                  </>
                )}
                {isPaused && !gameOver && (
                  <>
                    <h2 className="text-3xl font-bold mb-4 animate-pulse">⏸️ Paused</h2>
                    <Button onClick={togglePause} className="game-button bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-full shadow-lg">
                      ▶️ Resume
                    </Button>
                  </>
                )}
                {!gameStarted && !gameOver && (
                  <>
                    <h2 className="text-3xl font-bold mb-4 animate-bounce">🌟 Welcome! 🌟</h2>
                    <p className="mb-4 text-lg">Use arrow keys to play</p>
                    <p className="mb-6 text-sm opacity-80">Match cute animal patterns!</p>
                    <Button onClick={startGame} className="game-button bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-full shadow-lg">
                      🚀 Start Game
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
        
        {/* サイドパネル */}
        <div className="side-panel flex flex-col gap-4">
          {/* スコア表示 */}
          <div className="bg-white/90 p-6 rounded-xl shadow-2xl border-2 border-pink-300 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🏆</span>
              <h3 className="text-xl font-bold text-purple-800">Score</h3>
            </div>
            <p className="text-3xl font-bold text-green-600 score-display">{score.toLocaleString()}</p>
            <div className="mt-3 space-y-1">
              <p className="text-sm text-gray-600 flex items-center gap-1">
                <span>📊</span> Level: <span className="font-semibold text-blue-600">{level}</span>
              </p>
              <p className="text-sm text-gray-600 flex items-center gap-1">
                <span>📏</span> Lines: <span className="font-semibold text-purple-600">{lines}</span>
              </p>
            </div>
          </div>
          
          {/* 次のテトリミノ */}
          <div className="bg-white/90 p-6 rounded-xl shadow-2xl border-2 border-blue-300 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🔮</span>
              <h3 className="text-xl font-bold text-purple-800">Next</h3>
            </div>
            <div className="next-block flex justify-center">
              <div className="grid gap-1 p-2 bg-gray-100/50 rounded-lg" style={{ gridTemplateColumns: `repeat(${nextTetromino.shape[0].length}, 1fr)` }}>
                {nextTetromino.shape.map((row, y) =>
                  row.map((cell, x) => (
                    <div
                      key={`${y}-${x}`}
                      className={`w-6 h-6 border border-gray-300 rounded-sm transition-all duration-200 ${
                        cell ? `bg-${nextTetromino.color}` : 'bg-transparent'
                      }`}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
          
          {/* コントロールボタン */}
          <div className="bg-white/90 p-6 rounded-xl shadow-2xl border-2 border-yellow-300 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🎮</span>
              <h3 className="text-xl font-bold text-purple-800">Controls</h3>
            </div>
            <div className="flex flex-col gap-3">
              {gameStarted && !gameOver && (
                <Button 
                  onClick={togglePause}
                  className={`game-button font-bold py-2 px-4 rounded-full shadow-lg transition-all duration-300 ${
                    isPaused 
                      ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700' 
                      : 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700'
                  } text-white`}
                >
                  {isPaused ? '▶️ Resume' : '⏸️ Pause'}
                </Button>
              )}
              <Button 
                onClick={startGame}
                className="game-button bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-2 px-4 rounded-full shadow-lg"
              >
                🆕 New Game
              </Button>
            </div>
            <div className="mt-4 p-3 bg-gray-100/50 rounded-lg">
              <h4 className="font-semibold text-sm text-gray-700 mb-2">🕹️ How to Play:</h4>
              <div className="text-xs text-gray-600 space-y-1">
                <p className="flex items-center gap-1"><span>⬅️➡️</span> Move</p>
                <p className="flex items-center gap-1"><span>⬇️</span> Soft Drop</p>
                <p className="flex items-center gap-1"><span>⬆️</span> Rotate</p>
                <p className="flex items-center gap-1"><span>🎯</span> Clear lines to score!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tetris;

