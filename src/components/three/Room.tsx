import { ROOM_SIZE, WALL_HEIGHT } from '../../data/constants';
import type { Room as RoomType } from '../../types/game';

interface RoomProps {
  room: RoomType;
  roomId: string;
}

export function Room({ room }: RoomProps) {
  const half = ROOM_SIZE / 2;

  return (
    <group>
      {/* Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[ROOM_SIZE, ROOM_SIZE]} />
        <meshStandardMaterial color={room.floorColor} roughness={0.8} />
      </mesh>

      {/* Floor grid lines */}
      {Array.from({ length: 13 }, (_, i) => {
        const pos = -6 + i;
        return (
          <group key={i}>
            <mesh position={[pos * 2, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.02, ROOM_SIZE]} />
              <meshStandardMaterial color="white" transparent opacity={0.04} />
            </mesh>
            <mesh position={[0, 0.005, pos * 2]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
              <planeGeometry args={[0.02, ROOM_SIZE]} />
              <meshStandardMaterial color="white" transparent opacity={0.04} />
            </mesh>
          </group>
        );
      })}

      {/* Ceiling */}
      <mesh position={[0, WALL_HEIGHT, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[ROOM_SIZE, ROOM_SIZE]} />
        <meshStandardMaterial color={room.wallColor} roughness={0.9} />
      </mesh>

      {/* North Wall */}
      <mesh position={[0, WALL_HEIGHT / 2, -half]}>
        <planeGeometry args={[ROOM_SIZE, WALL_HEIGHT]} />
        <meshStandardMaterial color={room.wallColor} roughness={0.7} />
      </mesh>

      {/* South Wall */}
      <mesh position={[0, WALL_HEIGHT / 2, half]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[ROOM_SIZE, WALL_HEIGHT]} />
        <meshStandardMaterial color={room.wallColor} roughness={0.7} />
      </mesh>

      {/* East Wall */}
      <mesh position={[half, WALL_HEIGHT / 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[ROOM_SIZE, WALL_HEIGHT]} />
        <meshStandardMaterial color={room.wallColor} roughness={0.7} />
      </mesh>

      {/* West Wall */}
      <mesh position={[-half, WALL_HEIGHT / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[ROOM_SIZE, WALL_HEIGHT]} />
        <meshStandardMaterial color={room.wallColor} roughness={0.7} />
      </mesh>

      {/* Baseboard trim - emissive so slightly visible in dark */}
      <mesh position={[0, 0.05, -half + 0.05]}>
        <boxGeometry args={[ROOM_SIZE, 0.1, 0.1]} />
        <meshStandardMaterial color={room.accentColor} emissive={room.accentColor} emissiveIntensity={0.08} />
      </mesh>
      <mesh position={[0, 0.05, half - 0.05]}>
        <boxGeometry args={[ROOM_SIZE, 0.1, 0.1]} />
        <meshStandardMaterial color={room.accentColor} emissive={room.accentColor} emissiveIntensity={0.08} />
      </mesh>
      <mesh position={[-half + 0.05, 0.05, 0]}>
        <boxGeometry args={[0.1, 0.1, ROOM_SIZE]} />
        <meshStandardMaterial color={room.accentColor} emissive={room.accentColor} emissiveIntensity={0.08} />
      </mesh>
      <mesh position={[half - 0.05, 0.05, 0]}>
        <boxGeometry args={[0.1, 0.1, ROOM_SIZE]} />
        <meshStandardMaterial color={room.accentColor} emissive={room.accentColor} emissiveIntensity={0.08} />
      </mesh>
    </group>
  );
}
