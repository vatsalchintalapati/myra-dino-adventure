import { useEffect, useState } from 'react';
import { useGameState } from '../hooks/useGameState';

const CONFETTI_EMOJIS = ['🦴', '⭐', '🎉', '🦕', '🦖'];

interface ConfettiPiece {
  id: number;
  emoji: string;
  left: number;
  delay: number;
  duration: number;
}

export function VictoryScreen() {
  const score = useGameState((s) => s.score);
  const resetGame = useGameState((s) => s.resetGame);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const pieces: ConfettiPiece[] = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      emoji: CONFETTI_EMOJIS[i % CONFETTI_EMOJIS.length],
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 2,
    }));
    setConfetti(pieces);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#1A0A2E] via-[#2D1B4E] to-[#1A0A2E] flex items-center justify-center z-50">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="fixed text-3xl animate-confetti"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        >
          {piece.emoji}
        </div>
      ))}

      <div className="bg-gradient-to-b from-[#2D1B4E] to-[#1A1028] border-4 border-yellow-400 rounded-3xl p-10 max-w-lg text-center shadow-[0_0_60px_rgba(255,215,0,0.5)] z-10 animate-bounceIn">
        <div className="text-7xl mb-5">🏆</div>
        <h1 className="text-yellow-400 text-3xl font-bold mb-5">
          Amazing Work, Myra!
        </h1>
        <p className="text-green-300 text-xl mb-4">
          You collected ALL 11 dinosaur fossils!
        </p>
        <div className="bg-yellow-400/20 rounded-xl p-5 mb-5">
          <p className="text-yellow-400 text-2xl font-bold">
            Final Score: {score} points!
          </p>
        </div>
        <p className="text-purple-100 text-lg mb-5">
          You're a real palaeontologist now! 🦕
        </p>
        <button
          onClick={resetGame}
          className="bg-gradient-to-b from-green-300 to-green-500 text-[#1A0A2E] font-bold text-xl px-10 py-4 rounded-full shadow-[0_6px_20px_rgba(144,238,144,0.5)] hover:scale-105 transition-transform cursor-pointer"
        >
          Play Again! 🔄
        </button>
      </div>
    </div>
  );
}
