import { OBSTACLES } from '../../data/obstacles';
import type { Obstacle } from '../../data/obstacles';
import { CrumbleTile } from './CrumbleTile';

interface ObstaclesProps {
  roomId: string;
}

function ObstacleMesh({ obstacle }: { obstacle: Obstacle }) {
  if (obstacle.type === 'crumble_tile') {
    return <CrumbleTile obstacle={obstacle} />;
  }

  if (obstacle.type === 'pit') {
    return (
      <mesh position={[...obstacle.position]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[obstacle.size[0], obstacle.size[2]]} />
        <meshStandardMaterial color={obstacle.color} roughness={1} />
      </mesh>
    );
  }

  if (obstacle.type === 'bridge') {
    return (
      <group position={[...obstacle.position]}>
        {/* Bridge surface */}
        <mesh>
          <boxGeometry args={[obstacle.size[0], obstacle.size[1], obstacle.size[2]]} />
          <meshStandardMaterial color={obstacle.color} roughness={0.7} emissive="#5A4738" emissiveIntensity={0.05} />
        </mesh>
        {/* Bridge railings */}
        <mesh position={[-obstacle.size[0] / 2, 0.4, 0]}>
          <boxGeometry args={[0.08, 0.6, obstacle.size[2]]} />
          <meshStandardMaterial color="#6B5344" roughness={0.6} emissive="#4A3728" emissiveIntensity={0.05} />
        </mesh>
        <mesh position={[obstacle.size[0] / 2, 0.4, 0]}>
          <boxGeometry args={[0.08, 0.6, obstacle.size[2]]} />
          <meshStandardMaterial color="#6B5344" roughness={0.6} emissive="#4A3728" emissiveIntensity={0.05} />
        </mesh>
      </group>
    );
  }

  if (obstacle.type === 'cylinder') {
    const rotation: [number, number, number] = obstacle.rotation || [0, 0, 0];
    return (
      <mesh position={[...obstacle.position]} rotation={rotation}>
        <cylinderGeometry args={[obstacle.size[0], obstacle.size[0], obstacle.size[1], 12]} />
        <meshStandardMaterial
          color={obstacle.color}
          roughness={0.6}
          emissive={obstacle.emissive || obstacle.color}
          emissiveIntensity={obstacle.emissiveIntensity || 0.02}
        />
      </mesh>
    );
  }

  // Default: box
  const rotation: [number, number, number] = obstacle.rotation || [0, 0, 0];
  return (
    <mesh position={[...obstacle.position]} rotation={rotation}>
      <boxGeometry args={[obstacle.size[0], obstacle.size[1], obstacle.size[2]]} />
      <meshStandardMaterial
        color={obstacle.color}
        roughness={0.7}
        emissive={obstacle.emissive || obstacle.color}
        emissiveIntensity={obstacle.emissiveIntensity || 0.02}
      />
    </mesh>
  );
}

export function Obstacles({ roomId }: ObstaclesProps) {
  const obstacles = OBSTACLES[roomId] || [];

  return (
    <group>
      {obstacles.map((obs) => (
        <ObstacleMesh key={obs.id} obstacle={obs} />
      ))}
    </group>
  );
}
