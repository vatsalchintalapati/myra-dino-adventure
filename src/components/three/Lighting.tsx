import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { PointLight as PointLightType } from 'three';
import { useGameState } from '../../hooks/useGameState';

export function Lighting() {
  const playerLightRef = useRef<PointLightType>(null!);
  const playerPosition = useGameState((s) => s.playerPosition);

  useFrame(() => {
    if (playerLightRef.current) {
      const [px, , pz] = playerPosition;
      playerLightRef.current.position.set(px, 2.5, pz);
    }
  });

  return (
    <>
      {/* Base ambient */}
      <ambientLight intensity={0.4} />

      {/* Main directional light */}
      <directionalLight
        position={[5, 8, 3]}
        intensity={0.8}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* General room light */}
      <pointLight position={[0, 5, 0]} intensity={0.3} color="#FFD700" />

      {/* Warm glow that follows the player */}
      <pointLight
        ref={playerLightRef}
        color="#FFE4B5"
        intensity={1.5}
        distance={10}
      />
    </>
  );
}
