import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import { useGameState } from '../../hooks/useGameState';
import { ROOMS } from '../../data/rooms';
import { FOSSILS } from '../../data/fossils';
import { Lighting } from './Lighting';
import { Room } from './Room';
import { Player } from './Player';
import { Fossil } from './Fossil';
import { Door } from './Door';
import { Obstacles } from './Obstacles';
import { RoomLabel } from './RoomLabel';
import type { Direction } from '../../types/game';

function CameraFollower() {
  const playerPosition = useGameState((s) => s.playerPosition);
  const target = useRef(new Vector3(0, 8, 10));

  useFrame((state) => {
    const px = playerPosition[0];
    const pz = playerPosition[2];
    target.current.set(px, 8, pz + 10);
    state.camera.position.lerp(target.current, 0.05);
    state.camera.lookAt(px, 0.5, pz);
  });

  return null;
}

export function MuseumScene() {
  const currentRoom = useGameState((s) => s.currentRoom);
  const collectedBones = useGameState((s) => s.collectedBones);

  const room = ROOMS[currentRoom];
  const fossils = FOSSILS[currentRoom] || [];
  const exits = room.exits;

  return (
    <>
      <CameraFollower />
      <Lighting />
      <fog attach="fog" args={[room.wallColor, 12, 25]} />

      <Room room={room} roomId={currentRoom} />
      <RoomLabel room={room} />
      <Obstacles roomId={currentRoom} />

      {fossils.map((fossil) => (
        <Fossil
          key={fossil.id}
          fossil={fossil}
          collected={collectedBones.includes(fossil.id)}
        />
      ))}

      {(Object.entries(exits) as [Direction, string][]).map(([dir, target]) => (
        <Door key={dir} direction={dir} targetRoom={target} />
      ))}

      <Player />
    </>
  );
}
