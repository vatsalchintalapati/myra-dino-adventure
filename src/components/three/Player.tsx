import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import { useGameState } from '../../hooks/useGameState';
import { usePlayerControls } from '../../hooks/usePlayerControls';

export function Player() {
  const groupRef = useRef<Group>(null!);
  const leftLegRef = useRef<Group>(null!);
  const rightLegRef = useRef<Group>(null!);
  const leftArmRef = useRef<Group>(null!);
  const rightArmRef = useRef<Group>(null!);
  const bodyBounceRef = useRef(0);

  const isMoving = usePlayerControls();
  const { playerPosition, playerDirection } = useGameState();

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    groupRef.current.position.set(playerPosition[0], playerPosition[1], playerPosition[2]);
    groupRef.current.rotation.y = playerDirection;

    if (isMoving.current) {
      bodyBounceRef.current += delta * 8;
      const swing = Math.sin(bodyBounceRef.current) * 0.4;
      const bounce = Math.abs(Math.sin(bodyBounceRef.current)) * 0.05;

      groupRef.current.position.y = bounce;

      if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -swing * 0.6;
      if (rightArmRef.current) rightArmRef.current.rotation.x = swing * 0.6;
    } else {
      if (leftLegRef.current) leftLegRef.current.rotation.x = 0;
      if (rightLegRef.current) rightLegRef.current.rotation.x = 0;
      if (leftArmRef.current) leftArmRef.current.rotation.x = 0;
      if (rightArmRef.current) rightArmRef.current.rotation.x = 0;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Hair */}
      <mesh position={[0, 1.55, 0]}>
        <sphereGeometry args={[0.28, 16, 16]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* Hair sides */}
      <mesh position={[-0.15, 1.2, 0]}>
        <capsuleGeometry args={[0.06, 0.5, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0.15, 1.2, 0]}>
        <capsuleGeometry args={[0.06, 0.5, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.4, 0]}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#C68642" />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.08, 1.42, 0.18]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[0.08, 1.42, 0.18]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>
      {/* Pupils */}
      <mesh position={[-0.08, 1.42, 0.22]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#2D1B1B" />
      </mesh>
      <mesh position={[0.08, 1.42, 0.22]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#2D1B1B" />
      </mesh>

      {/* Smile */}
      <mesh position={[0, 1.34, 0.2]} rotation={[0.3, 0, 0]}>
        <torusGeometry args={[0.06, 0.015, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>

      {/* Dress / Body */}
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.18, 0.28, 0.6, 8]} />
        <meshStandardMaterial color="#FF6B9D" />
      </mesh>
      {/* Dress decoration dots */}
      <mesh position={[-0.1, 0.85, 0.2]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      <mesh position={[0.1, 0.75, 0.18]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.25, 1.0, 0]}>
        <mesh position={[0, -0.15, 0]}>
          <capsuleGeometry args={[0.05, 0.25, 8, 8]} />
          <meshStandardMaterial color="#C68642" />
        </mesh>
      </group>

      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.25, 1.0, 0]}>
        <mesh position={[0, -0.15, 0]}>
          <capsuleGeometry args={[0.05, 0.25, 8, 8]} />
          <meshStandardMaterial color="#C68642" />
        </mesh>
      </group>

      {/* Left Leg */}
      <group ref={leftLegRef} position={[-0.1, 0.55, 0]}>
        <mesh position={[0, -0.15, 0]}>
          <capsuleGeometry args={[0.06, 0.2, 8, 8]} />
          <meshStandardMaterial color="#C68642" />
        </mesh>
        {/* Shoe */}
        <mesh position={[0, -0.3, 0.03]}>
          <boxGeometry args={[0.12, 0.06, 0.16]} />
          <meshStandardMaterial color="#4A3728" />
        </mesh>
      </group>

      {/* Right Leg */}
      <group ref={rightLegRef} position={[0.1, 0.55, 0]}>
        <mesh position={[0, -0.15, 0]}>
          <capsuleGeometry args={[0.06, 0.2, 8, 8]} />
          <meshStandardMaterial color="#C68642" />
        </mesh>
        {/* Shoe */}
        <mesh position={[0, -0.3, 0.03]}>
          <boxGeometry args={[0.12, 0.06, 0.16]} />
          <meshStandardMaterial color="#4A3728" />
        </mesh>
      </group>
    </group>
  );
}
