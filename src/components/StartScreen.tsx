import { useGameState } from '../hooks/useGameState';

export function StartScreen() {
  const startGame = useGameState((s) => s.startGame);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#1A0A2E] via-[#2D1B4E] to-[#1A0A2E] p-4">
      <div className="text-center bg-gradient-to-b from-[#2D1B4E] to-[#1A1028] border-4 border-yellow-400 rounded-3xl p-10 max-w-lg shadow-[0_0_60px_rgba(255,215,0,0.3)]">
        <div className="text-7xl mb-5 animate-bounce">🦖</div>
        <h1 className="text-yellow-400 text-4xl font-bold mb-2 drop-shadow-lg">
          Myra's Dino Adventure!
        </h1>
        <p className="text-purple-200 text-lg mb-2">🌟 A 3D Bone-Hunting Museum Quest 🌟</p>

        <div className="bg-black/30 rounded-2xl p-5 my-5">
          <p className="text-green-300 text-base mb-2">
            Hello Myra! Welcome to the Natural History Museum!
          </p>
          <p className="text-purple-100 text-sm leading-relaxed">
            Explore the 3D rooms and collect all the dinosaur fossils. Each fossil teaches you an amazing fact!
          </p>
        </div>

        <div className="text-pink-200 text-sm mb-5 space-y-1">
          <p>🎮 Use <strong>Arrow Keys</strong> or <strong>WASD</strong> to move</p>
          <p>🦴 Walk over fossils to collect them</p>
          <p>🚪 Walk near doors to explore new rooms</p>
          <p>🔦 Your light reveals the way - explore the dark!</p>
        </div>

        <button
          onClick={startGame}
          className="bg-gradient-to-b from-pink-400 to-pink-600 text-white font-bold text-xl px-10 py-4 rounded-full shadow-[0_6px_20px_rgba(255,107,157,0.5)] hover:scale-105 transition-transform cursor-pointer"
        >
          Start Exploring! 🦕
        </button>
      </div>
    </div>
  );
}
