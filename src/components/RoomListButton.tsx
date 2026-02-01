import { useState, useRef, useEffect } from 'react';
import { useGameState } from '../hooks/useGameState';
import { ROOM_ORDER } from '../data/rooms';
import { FOSSILS } from '../data/fossils';

export function RoomListButton() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const collectedBones = useGameState((s) => s.collectedBones);
  const currentRoom = useGameState((s) => s.currentRoom);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        open &&
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  function isRoomCompleted(roomId: string): boolean {
    const fossils = FOSSILS[roomId] || [];
    if (fossils.length === 0) return true;
    return fossils.every((f) => collectedBones.includes(f.id));
  }

  function getRoomFossilCount(roomId: string): { collected: number; total: number } {
    const fossils = FOSSILS[roomId] || [];
    const collected = fossils.filter((f) => collectedBones.includes(f.id)).length;
    return { collected, total: fossils.length };
  }

  return (
    <div className="absolute top-4 right-4 z-50">
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-full border-2 border-yellow-500 bg-black/70 text-yellow-400 font-bold text-lg flex items-center justify-center hover:bg-yellow-500/20 transition-colors cursor-pointer"
        title="Room List"
      >
        i
      </button>

      {open && (
        <div
          ref={panelRef}
          className="absolute top-12 right-0 w-72 max-h-[70vh] overflow-y-auto rounded-lg border border-yellow-500/50 bg-black/90 backdrop-blur-sm shadow-2xl"
        >
          <div className="p-3 border-b border-yellow-500/30">
            <h3 className="text-yellow-400 font-bold text-sm">Museum Map</h3>
          </div>

          {ROOM_ORDER.map((wing) => (
            <div key={wing.wing} className="p-2">
              <div className="text-purple-400 font-semibold text-xs uppercase tracking-wider mb-1 px-1">
                {wing.wing}
              </div>
              {wing.rooms.map((roomId) => {
                const completed = isRoomCompleted(roomId);
                const { collected, total } = getRoomFossilCount(roomId);
                const isCurrent = roomId === currentRoom;
                const roomName = roomId
                  .replace(/_/g, ' ')
                  .replace(/\b\w/g, (c) => c.toUpperCase());

                return (
                  <div
                    key={roomId}
                    className={`flex items-center justify-between px-2 py-1 rounded text-sm ${
                      isCurrent
                        ? 'bg-yellow-500/20 text-yellow-300'
                        : completed
                        ? 'text-gray-500'
                        : 'text-gray-300'
                    }`}
                  >
                    <span className={`flex items-center gap-1.5 ${completed ? 'line-through' : ''}`}>
                      {completed && <span className="text-green-400 text-xs">&#10003;</span>}
                      {isCurrent && <span className="text-yellow-400 text-xs">&#9654;</span>}
                      {roomName}
                    </span>
                    {total > 0 && (
                      <span className={`text-xs ${collected === total ? 'text-green-400' : 'text-gray-500'}`}>
                        {collected}/{total}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
