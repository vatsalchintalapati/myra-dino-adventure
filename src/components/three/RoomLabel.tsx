import { Text } from '@react-three/drei';
import { WALL_HEIGHT } from '../../data/constants';
import type { Room } from '../../types/game';

interface RoomLabelProps {
  room: Room;
}

export function RoomLabel({ room }: RoomLabelProps) {
  return (
    <group position={[0, WALL_HEIGHT - 1, 0]}>
      {/* Room name */}
      <Text
        position={[0, 0, 0]}
        fontSize={1.2}
        color="#FFD700"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.03}
        outlineColor="#000000"
        material-emissive="#FFD700"
        material-emissiveIntensity={0.3}
      >
        {room.name}
      </Text>
      {/* Room description */}
      <Text
        position={[0, -0.8, 0]}
        fontSize={0.5}
        color="#E8E0F0"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
        material-emissive="#E8E0F0"
        material-emissiveIntensity={0.15}
      >
        {room.description}
      </Text>
    </group>
  );
}
