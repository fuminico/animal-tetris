import React, { useState, useEffect, useCallback } from 'react';

// Import animal face pattern images (single faces)
import giraffeSingle from '../assets/animal_patterns/giraffe_single.png';
import pandaSingle from '../assets/animal_patterns/panda_single.png';
import elephantSingle from '../assets/animal_patterns/elephant_single.png';
import monkeySingle from '../assets/animal_patterns/monkey_single.png';
import lionSingle from '../assets/animal_patterns/lion_single.png';
import penguinSingle from '../assets/animal_patterns/penguin_single.png';
import rabbitSingle from '../assets/animal_patterns/rabbit_single.png';

// Tetris pieces with animal faces (single faces per block)
const PIECES = [
  { shape: [[1,1,1,1]], color: '#FF6B35', pattern: giraffeSingle }, // I - Giraffe
  { shape: [[1,1],[1,1]], color: '#4A4A4A', pattern: pandaSingle }, // O - Panda
  { shape: [[0,1,0],[1,1,1]], color: '#8E44AD', pattern: elephantSingle }, // T - Elephant
  { shape: [[0,1,1],[1,1,0]], color: '#D2691E', pattern: monkeySingle }, // S - Monkey
  { shape: [[1,1,0],[0,1,1]], color: '#FFD700', pattern: lionSingle }, // Z - Lion
  { shape: [[1,0,0],[1,1,1]], color: '#4169E1', pattern: penguinSingle }, // J - Penguin
  { shape: [[0,0,1],[1,1,1]], color: '#FF69B4', pattern: rabbitSingle }, // L - Rabbit
];

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;

const Tetris = () => {
  const [board, setBoard] = useState(Array(BOARD_HEIGHT).fill().map(() => Array(BOARD_WIDTH).fill(null)));
  const [currentPiece, setCurrentPiece] = useState(null);
  const [nextPiece, setNextPiece] = useState(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lines, setLines] = useState(0);
  const [gameRunning, setGameRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Generate random piece
  const generatePiece = useCallback(() => {
    return PIECES[Math.floor(Math.random() * PIECES.length)];
  }, []);

  // Initialize game
  const initGame = useCallback(() => {
    const newBoard = Array(BOARD_HEIGHT).fill().map(() => Array(BOARD_WIDTH).fill(null));
    setBoard(newBoard);
    setCurrentPiece(generatePiece());
    setNextPiece(generatePiece());
    setPosition({ x: Math.floor(BOARD_WIDTH / 2) - 1, y: 0 });
    setScore(0);
    setLevel(1);
    setLines(0);
    setGameOver(false);
    setIsPaused(false);
  }, [generatePiece]);

  // Check collision
  const checkCollision = useCallback((piece, pos, boardState) => {
    if (!piece) return true;
    
    for (let y = 0; y < piece.shape.length; y++) {
      for (let x = 0; x < piece.shape[y].length; x++) {
        if (piece.shape[y][x]) {
          const newX = pos.x + x;
          const newY = pos.y + y;
          
          if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
            return true;
          }
          
          if (newY >= 0 && boardState[newY][newX]) {
            return true;
          }
        }
      }
    }
    return false;
  }, []);

  // Rotate piece
  const rotatePiece = useCallback((piece) => {
    const rotated = piece.shape[0].map((_, index) =>
      piece.shape.map(row => row[index]).reverse()
    );
    return { ...piece, shape: rotated };
  }, []);

  // Clear completed lines
  const clearLines = useCallback((boardState) => {
    const newBoard = boardState.filter(row => row.some(cell => cell === null));
    const clearedLines = BOARD_HEIGHT - newBoard.length;
    
    while (newBoard.length < BOARD_HEIGHT) {
      newBoard.unshift(Array(BOARD_WIDTH).fill(null));
    }
    
    return { board: newBoard, clearedLines };
  }, []);

  // Place piece on board
  const placePiece = useCallback(() => {
    if (!currentPiece) return;
    
    const newBoard = board.map(row => [...row]);
    
    for (let y = 0; y < currentPiece.shape.length; y++) {
      for (let x = 0; x < currentPiece.shape[y].length; x++) {
        if (currentPiece.shape[y][x]) {
          const boardY = position.y + y;
          const boardX = position.x + x;
          if (boardY >= 0) {
            newBoard[boardY][boardX] = currentPiece;
          }
        }
      }
    }
    
    const { board: clearedBoard, clearedLines } = clearLines(newBoard);
    setBoard(clearedBoard);
    
    if (clearedLines > 0) {
      setLines(prev => prev + clearedLines);
      setScore(prev => prev + clearedLines * 100 * level);
      setLevel(Math.floor((lines + clearedLines) / 10) + 1);
    }
    
    // Check game over
    if (position.y <= 0) {
      setGameOver(true);
      setGameRunning(false);
      return;
    }
    
    setCurrentPiece(nextPiece);
    setNextPiece(generatePiece());
    setPosition({ x: Math.floor(BOARD_WIDTH / 2) - 1, y: 0 });
  }, [board, currentPiece, position, nextPiece, generatePiece, clearLines, level, lines]);

  // Hard drop function - drops piece to bottom immediately
  const hardDrop = useCallback(() => {
    if (!currentPiece || gameOver || isPaused) return;
    
    let dropDistance = 0;
    while (!checkCollision(currentPiece, { x: position.x, y: position.y + dropDistance + 1 }, board)) {
      dropDistance++;
    }
    
    // Calculate final position
    const finalPosition = { x: position.x, y: position.y + dropDistance };
    
    // Directly place the piece at the final position without state updates
    const newBoard = board.map(row => [...row]);
    
    for (let y = 0; y < currentPiece.shape.length; y++) {
      for (let x = 0; x < currentPiece.shape[y].length; x++) {
        if (currentPiece.shape[y][x]) {
          const boardY = finalPosition.y + y;
          const boardX = finalPosition.x + x;
          if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
            newBoard[boardY][boardX] = currentPiece;
          }
        }
      }
    }
    
    const { board: clearedBoard, clearedLines } = clearLines(newBoard);
    setBoard(clearedBoard);
    
    if (clearedLines > 0) {
      setLines(prev => prev + clearedLines);
      setScore(prev => prev + clearedLines * 100 * level);
      setLevel(Math.floor((lines + clearedLines) / 10) + 1);
    }
    
    // Check game over
    if (finalPosition.y <= 0) {
      setGameOver(true);
      setGameRunning(false);
      return;
    }
    
    // Generate next piece
    setCurrentPiece(nextPiece);
    setNextPiece(generatePiece());
    setPosition({ x: Math.floor(BOARD_WIDTH / 2) - 1, y: 0 });
  }, [currentPiece, position, board, checkCollision, nextPiece, generatePiece, clearLines, level, lines, gameOver, isPaused]);

  // Move piece
  const movePiece = useCallback((dx, dy) => {
    if (!currentPiece || gameOver || isPaused) return;
    
    const newPos = { x: position.x + dx, y: position.y + dy };
    
    if (!checkCollision(currentPiece, newPos, board)) {
      setPosition(newPos);
    } else if (dy > 0) {
      placePiece();
    }
  }, [currentPiece, position, board, checkCollision, placePiece, gameOver, isPaused]);

  // Handle key press
  const handleKeyPress = useCallback((event) => {
    if (!gameRunning || gameOver || isPaused) return;
    
    // Prevent default behavior for arrow keys to stop page scrolling
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(event.key)) {
      event.preventDefault();
    }
    
    switch (event.key) {
      case 'ArrowLeft':
        movePiece(-1, 0);
        break;
      case 'ArrowRight':
        movePiece(1, 0);
        break;
      case 'ArrowDown':
        hardDrop(); // Changed to hard drop
        break;
      case 'ArrowUp':
      case ' ':
        const rotated = rotatePiece(currentPiece);
        if (!checkCollision(rotated, position, board)) {
          setCurrentPiece(rotated);
        }
        break;
    }
  }, [gameRunning, gameOver, isPaused, movePiece, hardDrop, currentPiece, position, board, rotatePiece, checkCollision]);

  // Game loop
  useEffect(() => {
    if (!gameRunning || gameOver || isPaused) return;
    
    const interval = setInterval(() => {
      movePiece(0, 1);
    }, Math.max(100, 1000 - (level - 1) * 100));
    
    return () => clearInterval(interval);
  }, [gameRunning, gameOver, isPaused, movePiece, level]);

  // Event listeners
  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  // Start game
  const startGame = () => {
    initGame();
    setGameRunning(true);
  };

  // Toggle pause
  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  // Render board with current piece
  const renderBoard = () => {
    const displayBoard = board.map(row => [...row]);
    
    // Add current piece to display
    if (currentPiece && !gameOver) {
      for (let y = 0; y < currentPiece.shape.length; y++) {
        for (let x = 0; x < currentPiece.shape[y].length; x++) {
          if (currentPiece.shape[y][x]) {
            const boardY = position.y + y;
            const boardX = position.x + x;
            if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
              displayBoard[boardY][boardX] = currentPiece;
            }
          }
        }
      }
    }
    
    return displayBoard.map((row, y) => (
      <div key={y} className="flex">
        {row.map((cell, x) => (
          <div
            key={x}
            className="w-6 h-6 border border-gray-300 flex items-center justify-center"
            style={{
              backgroundColor: cell ? cell.color : 'transparent',
              backgroundImage: cell ? `url(${cell.pattern})` : 'none',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        ))}
      </div>
    ));
  };

  // Render next piece preview
  const renderNextPiece = () => {
    if (!nextPiece) return null;
    
    return (
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(4, 1fr)` }}>
        {Array(4).fill().map((_, y) => 
          Array(4).fill().map((_, x) => {
            const hasBlock = nextPiece.shape[y] && nextPiece.shape[y][x];
            return (
              <div
                key={`${y}-${x}`}
                className="w-4 h-4 border border-gray-200"
                style={{
                  backgroundColor: hasBlock ? nextPiece.color : 'transparent',
                  backgroundImage: hasBlock ? `url(${nextPiece.pattern})` : 'none',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            );
          })
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col lg:flex-row items-start justify-center min-h-screen gap-8 p-4">
      {/* Game Board */}
      <div className="relative">
        <div className="bg-gray-800 p-4 rounded-lg shadow-2xl">
          {!gameRunning ? (
            <div className="w-60 h-96 bg-gray-700 rounded flex flex-col items-center justify-center text-white">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold mb-2 text-yellow-400">⭐ ようこそ！ ⭐</h2>
                <p className="text-sm mb-2">矢印キーで操作してください</p>
                <p className="text-xs text-gray-300">可愛い動物の顔を揃えよう！</p>
              </div>
              <button
                onClick={startGame}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-bold transition-colors"
              >
                🚀 ゲーム開始
              </button>
            </div>
          ) : (
            <div className="relative">
              {renderBoard()}
              {gameOver && (
                <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-xl font-bold mb-4">ゲームオーバー！</h3>
                    <p className="mb-4">スコア: {score}</p>
                    <button
                      onClick={startGame}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                    >
                      もう一度プレイ
                    </button>
                  </div>
                </div>
              )}
              {isPaused && (
                <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-xl font-bold">一時停止中</h3>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Side Panel - Vertical Layout */}
      <div className="flex flex-col gap-4 lg:w-48">
        {/* Score Panel */}
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
          <h3 className="text-lg font-bold text-purple-600 mb-2 flex items-center">
            🏆 スコア
          </h3>
          <div className="text-2xl font-bold text-green-600">{score}</div>
          <div className="text-sm text-gray-600 mt-2">
            📊 レベル: {level}
          </div>
          <div className="text-sm text-gray-600">
            📏 ライン: {lines}
          </div>
        </div>

        {/* Next Piece Panel */}
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
          <h3 className="text-lg font-bold text-purple-600 mb-2 flex items-center">
            👾 次のブロック
          </h3>
          <div className="flex justify-center">
            {renderNextPiece()}
          </div>
        </div>

        {/* Controls Panel */}
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
          <h3 className="text-lg font-bold text-purple-600 mb-3 flex items-center">
            🎮 操作
          </h3>
          
          <div className="space-y-2 mb-4">
            {gameRunning && (
              <button
                onClick={togglePause}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded font-bold transition-colors"
              >
                ⏸️ 一時停止
              </button>
            )}
            <button
              onClick={startGame}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-bold transition-colors"
            >
              🆕 新しいゲーム
            </button>
          </div>

          <div className="text-sm text-gray-700">
            <div className="font-semibold mb-2">🎯 操作方法:</div>
            <div className="space-y-1">
              <div>← → 移動</div>
              <div>↓ 一気に落下</div>
              <div>↑ 回転</div>
              <div>🎯 ラインを消してスコアアップ！</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tetris;

