import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import type { Direction } from '../../types/game';
import { ROOM_SIZE, WALL_HEIGHT, DOOR_ENTER_DISTANCE } from '../../data/constants';
import { useGameState } from '../../hooks/useGameState';

interface DoorProps {
  direction: Direction;
  targetRoom: string;
}

const DOOR_POSITIONS: Record<Direction, { position: [number, number, number]; rotation: [number, number, number] }> = {
  north: { position: [0, WALL_HEIGHT / 4, -ROOM_SIZE / 2 + 0.05], rotation: [0, 0, 0] },
  south: { position: [0, WALL_HEIGHT / 4, ROOM_SIZE / 2 - 0.05], rotation: [0, Math.PI, 0] },
  east: { position: [ROOM_SIZE / 2 - 0.05, WALL_HEIGHT / 4, 0], rotation: [0, -Math.PI / 2, 0] },
  west: { position: [-ROOM_SIZE / 2 + 0.05, WALL_HEIGHT / 4, 0], rotation: [0, Math.PI / 2, 0] },
};

export function Door({ direction }: DoorProps) {
  const frameRef = useRef<Mesh>(null!);
  const glowRef = useRef<any>(null!);
  const cooldownRef = useRef(0);
  const changeRoom = useGameState((s) => s.changeRoom);
  const playerPosition = useGameState((s) => s.playerPosition);

  const config = DOOR_POSITIONS[direction];

  useFrame((state) => {
    if (glowRef.current) {
      glowRef.current.intensity = 1.2 + Math.sin(state.clock.elapsedTime * 2) * 0.5;
    }

    // Auto-enter proximity check
    const now = state.clock.elapsedTime;
    if (now - cooldownRef.current < 0.5) return;

    const [dx, , dz] = [
      playerPosition[0] - config.position[0],
      0,
      playerPosition[2] - config.position[2],
    ];
    const dist = Math.sqrt(dx * dx + dz * dz);
    if (dist < DOOR_ENTER_DISTANCE) {
      cooldownRef.current = now;
      changeRoom(direction);
    }
  });

  return (
    <group position={config.position} rotation={config.rotation}>
      {/* Door frame */}
      <mesh ref={frameRef}>
        <boxGeometry args={[1.4, 2.2, 0.2]} />
        <meshStandardMaterial color="#8B7355" roughness={0.6} emissive="#8B7355" emissiveIntensity={0.15} />
      </mesh>

      {/* Door panel */}
      <mesh position={[0, 0, 0.05]}>
        <boxGeometry args={[1.1, 2, 0.1]} />
        <meshStandardMaterial color="#5A4738" roughness={0.5} emissive="#5A4738" emissiveIntensity={0.1} />
      </mesh>

      {/* Door handle */}
      <mesh position={[0.4, 0, 0.14]}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.8} roughness={0.2} emissive="#FFD700" emissiveIntensity={0.3} />
      </mesh>

      {/* Golden glow */}
      <pointLight ref={glowRef} position={[0, 0, 0.5]} color="#FFD700" intensity={1.2} distance={4} />

      {/* Arrow indicator above door */}
      <mesh position={[0, 1.4, 0.12]}>
        <boxGeometry args={[0.7, 0.35, 0.06]} />
        <meshStandardMaterial color="#D4AF37" emissive="#FFD700" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}
