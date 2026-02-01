import { create } from 'zustand';
import type { Direction, GameScreen } from '../types/game';
import { ROOMS } from '../data/rooms';
import { FOSSILS } from '../data/fossils';
import { POINTS_PER_BONE, TOTAL_BONES } from '../data/constants';

interface GameState {
  screen: GameScreen;
  currentRoom: string;
  collectedBones: string[];
  score: number;
  isPaused: boolean;
  currentFact: { name: string; fact: string; id: string } | null;
  playerPosition: [number, number, number];
  playerDirection: number;
  crumbledTiles: string[];

  startGame: () => void;
  resetGame: () => void;
  changeRoom: (direction: Direction) => void;
  collectBone: (boneId: string) => void;
  dismissFact: () => void;
  setPlayerPosition: (pos: [number, number, number]) => void;
  setPlayerDirection: (dir: number) => void;
  crumbleTile: (id: string) => void;
}

function getSpawnPosition(direction: Direction): [number, number, number] {
  switch (direction) {
    case 'north': return [0, 0, 9];
    case 'south': return [0, 0, -9];
    case 'east': return [-9, 0, 0];
    case 'west': return [9, 0, 0];
  }
}

export const useGameState = create<GameState>((set, get) => ({
  screen: 'start',
  currentRoom: 'museum_entrance',
  collectedBones: [],
  score: 0,
  isPaused: false,
  currentFact: null,
  playerPosition: [0, 0, 0],
  playerDirection: 0,
  crumbledTiles: [],

  startGame: () => set({ screen: 'playing', currentRoom: 'museum_entrance', playerPosition: [0, 0, 0], crumbledTiles: [] }),

  resetGame: () => set({
    screen: 'start',
    currentRoom: 'museum_entrance',
    collectedBones: [],
    score: 0,
    isPaused: false,
    currentFact: null,
    playerPosition: [0, 0, 0],
    playerDirection: 0,
    crumbledTiles: [],
  }),

  changeRoom: (direction: Direction) => {
    const { currentRoom } = get();
    const room = ROOMS[currentRoom];
    const nextRoomId = room.exits[direction];
    if (!nextRoomId) return;
    const spawnPos = getSpawnPosition(direction);
    set({ currentRoom: nextRoomId, playerPosition: spawnPos, crumbledTiles: [] });
  },

  collectBone: (boneId: string) => {
    const { collectedBones, score, currentRoom } = get();
    if (collectedBones.includes(boneId)) return;
    const fossils = FOSSILS[currentRoom] || [];
    const fossil = fossils.find(f => f.id === boneId);
    if (!fossil) return;
    const newCollected = [...collectedBones, boneId];
    const newScore = score + POINTS_PER_BONE;
    set({
      collectedBones: newCollected,
      score: newScore,
      isPaused: true,
      currentFact: { name: fossil.name, fact: fossil.fact, id: fossil.id },
    });
  },

  dismissFact: () => {
    const { collectedBones } = get();
    if (collectedBones.length >= TOTAL_BONES) {
      set({ isPaused: false, currentFact: null, screen: 'victory' });
    } else {
      set({ isPaused: false, currentFact: null });
    }
  },

  setPlayerPosition: (pos) => set({ playerPosition: pos }),
  setPlayerDirection: (dir) => set({ playerDirection: dir }),
  crumbleTile: (id: string) => {
    const { crumbledTiles } = get();
    if (!crumbledTiles.includes(id)) {
      set({ crumbledTiles: [...crumbledTiles, id] });
    }
  },
}));
