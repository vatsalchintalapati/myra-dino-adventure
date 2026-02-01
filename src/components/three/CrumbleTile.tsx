import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import type { Obstacle } from '../../data/obstacles';
import { useGameState } from '../../hooks/useGameState';

interface CrumbleTileProps {
  obstacle: Obstacle;
}

export function CrumbleTile({ obstacle }: CrumbleTileProps) {
  const meshRef = useRef<Mesh>(null!);
  const crumbledTiles = useGameState((s) => s.crumbledTiles);
  const isCrumbled = crumbledTiles.includes(obstacle.id);
  const [visible, setVisible] = useState(true);
  const fallStartTime = useRef<number | null>(null);

  useEffect(() => {
    if (isCrumbled && fallStartTime.current === null) {
      fallStartTime.current = -1; // signal to start on next frame
    }
  }, [isCrumbled]);

  useFrame((state) => {
    if (!isCrumbled || !meshRef.current) return;

    if (fallStartTime.current === -1) {
      fallStartTime.current = state.clock.elapsedTime;
    }

    if (fallStartTime.current === null) return;

    const elapsed = state.clock.elapsedTime - fallStartTime.current;

    if (elapsed < 0.3) {
      // Shake
      meshRef.current.position.x = obstacle.position[0] + Math.sin(elapsed * 40) * 0.05;
      meshRef.current.position.z = obstacle.position[2] + Math.cos(elapsed * 40) * 0.05;
    } else if (elapsed < 1.5) {
      // Fall
      const t = (elapsed - 0.3) / 1.2;
      meshRef.current.position.y = obstacle.position[1] - t * 5;
      meshRef.current.rotation.x = t * 0.5;
      meshRef.current.rotation.z = t * 0.3;
      if (meshRef.current.material && 'opacity' in meshRef.current.material) {
        (meshRef.current.material as any).opacity = 1 - t;
      }
    } else if (elapsed < 4.5) {
      // Hidden
      setVisible(false);
    } else {
      // Respawn
      setVisible(true);
      fallStartTime.current = null;
      meshRef.current.position.set(...obstacle.position);
      meshRef.current.rotation.set(0, 0, 0);
      if (meshRef.current.material && 'opacity' in meshRef.current.material) {
        (meshRef.current.material as any).opacity = 1;
      }
    }
  });

  if (!visible) return null;

  return (
    <mesh
      ref={meshRef}
      position={[...obstacle.position]}
    >
      <boxGeometry args={[obstacle.size[0], obstacle.size[1], obstacle.size[2]]} />
      <meshStandardMaterial
        color={obstacle.color}
        roughness={0.8}
        transparent
        opacity={1}
        emissive="#4A3728"
        emissiveIntensity={0.05}
      />
    </mesh>
  );
}
