import { useGameState } from '../hooks/useGameState';
import { ROOMS } from '../data/rooms';
import { TOTAL_BONES } from '../data/constants';

export function HUD() {
  const collectedBones = useGameState((s) => s.collectedBones);
  const score = useGameState((s) => s.score);
  const currentRoom = useGameState((s) => s.currentRoom);

  const room = ROOMS[currentRoom];

  return (
    <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none z-10">
      <div className="bg-gradient-to-b from-[#2D1B4E] to-[#1A1028] border-2 border-yellow-400 rounded-xl px-5 py-2 flex gap-8">
        <span className="text-yellow-400 font-semibold text-lg">
          🦴 Fossils: {collectedBones.length}/{TOTAL_BONES}
        </span>
        <span className="text-green-300 font-semibold text-lg">
          ⭐ Score: {score}
        </span>
        <span className="text-pink-400 font-semibold text-lg">
          📍 {room.name}
        </span>
      </div>
    </div>
  );
}
