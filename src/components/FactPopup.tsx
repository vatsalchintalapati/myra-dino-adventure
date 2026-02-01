import { useGameState } from '../hooks/useGameState';

export function FactPopup() {
  const currentFact = useGameState((s) => s.currentFact);
  const dismissFact = useGameState((s) => s.dismissFact);

  if (!currentFact) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-gradient-to-b from-[#2D1B4E] to-[#1A1028] border-4 border-yellow-400 rounded-2xl p-8 max-w-md text-center shadow-[0_0_50px_rgba(255,215,0,0.3)] animate-bounceIn">
        <div className="text-6xl mb-4">🦴</div>
        <h2 className="text-yellow-400 text-2xl font-bold mb-4">
          {currentFact.name} Found!
        </h2>
        <p className="text-purple-100 text-base leading-relaxed mb-5">
          {currentFact.fact}
        </p>
        <div className="text-green-300 text-lg font-bold mb-4">
          +10 Points! 🌟
        </div>
        <button
          onClick={dismissFact}
          className="bg-gradient-to-b from-yellow-400 to-orange-500 text-[#2D1B4E] font-bold text-lg px-8 py-3 rounded-full shadow-[0_4px_15px_rgba(255,215,0,0.4)] hover:scale-105 transition-transform cursor-pointer"
        >
          Continue Exploring! 🦖
        </button>
      </div>
    </div>
  );
}
