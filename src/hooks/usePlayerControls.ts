import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameState } from './useGameState';
import { PLAYER_SPEED, ROOM_SIZE, COLLECT_DISTANCE } from '../data/constants';
import { FOSSILS } from '../data/fossils';
import { OBSTACLES, PIT_ZONES, BRIDGE_ZONES } from '../data/obstacles';

function isInRect(x: number, z: number, minX: number, maxX: number, minZ: number, maxZ: number) {
  return x >= minX && x <= maxX && z >= minZ && z <= maxZ;
}

function collidesWithObstacles(x: number, z: number, roomId: string): boolean {
  const obstacles = OBSTACLES[roomId] || [];
  const playerRadius = 0.4;

  for (const obs of obstacles) {
    if (!obs.solid) continue;

    if (obs.type === 'cylinder') {
      const [ox, , oz] = obs.position;
      const radius = obs.size[0] + playerRadius;
      const dx = x - ox;
      const dz = z - oz;
      if (dx * dx + dz * dz < radius * radius) return true;
    } else {
      // box collision
      const [ox, , oz] = obs.position;
      const halfW = obs.size[0] / 2 + playerRadius;
      const halfD = obs.size[2] / 2 + playerRadius;
      if (Math.abs(x - ox) < halfW && Math.abs(z - oz) < halfD) return true;
    }
  }

  // Pit check: if player is in a pit zone but NOT on a bridge, block movement
  const pits = PIT_ZONES[roomId] || [];
  const bridges = BRIDGE_ZONES[roomId] || [];
  for (const pit of pits) {
    if (isInRect(x, z, pit.minX, pit.maxX, pit.minZ, pit.maxZ)) {
      let onBridge = false;
      for (const bridge of bridges) {
        if (isInRect(x, z, bridge.minX, bridge.maxX, bridge.minZ, bridge.maxZ)) {
          onBridge = true;
          break;
        }
      }
      if (!onBridge) return true;
    }
  }

  return false;
}

export function usePlayerControls() {
  const keys = useRef<Record<string, boolean>>({});
  const { isPaused, currentRoom, collectedBones, collectBone, setPlayerPosition, setPlayerDirection, playerPosition, crumbleTile } = useGameState();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) {
        e.preventDefault();
        keys.current[key] = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const isMoving = useRef(false);

  useFrame(() => {
    if (isPaused) return;

    const k = keys.current;
    let dx = 0;
    let dz = 0;

    if (k['arrowup'] || k['w']) dz -= PLAYER_SPEED;
    if (k['arrowdown'] || k['s']) dz += PLAYER_SPEED;
    if (k['arrowleft'] || k['a']) dx -= PLAYER_SPEED;
    if (k['arrowright'] || k['d']) dx += PLAYER_SPEED;

    const moving = dx !== 0 || dz !== 0;
    isMoving.current = moving;

    if (moving) {
      const angle = Math.atan2(dx, dz);
      setPlayerDirection(angle);

      const half = ROOM_SIZE / 2 - 1;
      let newX = Math.max(-half, Math.min(half, playerPosition[0] + dx));
      let newZ = Math.max(-half, Math.min(half, playerPosition[2] + dz));

      // Obstacle collision - try full move, then axes separately
      if (collidesWithObstacles(newX, newZ, currentRoom)) {
        const tryX = Math.max(-half, Math.min(half, playerPosition[0] + dx));
        const tryZ = playerPosition[2];
        if (!collidesWithObstacles(tryX, tryZ, currentRoom)) {
          newX = tryX;
          newZ = tryZ;
        } else {
          const tryX2 = playerPosition[0];
          const tryZ2 = Math.max(-half, Math.min(half, playerPosition[2] + dz));
          if (!collidesWithObstacles(tryX2, tryZ2, currentRoom)) {
            newX = tryX2;
            newZ = tryZ2;
          } else {
            newX = playerPosition[0];
            newZ = playerPosition[2];
          }
        }
      }

      setPlayerPosition([newX, 0, newZ]);

      // Check crumble tiles
      const obstacles = OBSTACLES[currentRoom] || [];
      for (const obs of obstacles) {
        if (obs.type !== 'crumble_tile') continue;
        const [ox, , oz] = obs.position;
        const halfW = obs.size[0] / 2;
        const halfD = obs.size[2] / 2;
        if (Math.abs(newX - ox) < halfW && Math.abs(newZ - oz) < halfD) {
          crumbleTile(obs.id);
        }
      }

      // Check fossil collection
      const fossils = FOSSILS[currentRoom] || [];
      for (const fossil of fossils) {
        if (collectedBones.includes(fossil.id)) continue;
        const distX = newX - fossil.x;
        const distZ = newZ - fossil.z;
        const dist = Math.sqrt(distX * distX + distZ * distZ);
        if (dist < COLLECT_DISTANCE) {
          collectBone(fossil.id);
          break;
        }
      }
    }
  });

  return isMoving;
}
