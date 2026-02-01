export interface Fossil {
  id: string;
  name: string;
  x: number;
  z: number;
  fact: string;
}

export interface RoomExits {
  north?: string;
  south?: string;
  east?: string;
  west?: string;
}

export interface Room {
  name: string;
  description: string;
  wallColor: string;
  floorColor: string;
  accentColor: string;
  exits: RoomExits;
}

export type Direction = 'north' | 'south' | 'east' | 'west';

export type GameScreen = 'start' | 'playing' | 'victory';
