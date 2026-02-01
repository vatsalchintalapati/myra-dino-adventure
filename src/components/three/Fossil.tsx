import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import type { Fossil as FossilType } from '../../types/game';

interface FossilProps {
  fossil: FossilType;
  collected: boolean;
}

// Category-based shape mapping for 57 fossils
function getShapeCategory(id: string): string {
  // Teeth and fangs
  if (['trex_tooth', 'mosasaur_tooth', 'hadrosaur_tooth', 'saber_fang', 'hope_diamond_dino'].includes(id)) return 'tooth';
  // Claws
  if (['raptor_claw', 'herrerasaurus_claw', 'utah_claw', 'megatherium_claw'].includes(id)) return 'claw';
  // Horns / cones
  if (['tricera_horn', 'pterodactyl_crest', 'restored_skull'].includes(id)) return 'horn';
  // Vertebrae / ring bones
  if (['diplo_vertebra', 'argentinosaurus_vert', 'ichthyosaur_eye', 'stromatolite'].includes(id)) return 'vertebra';
  // Wing / flat bones
  if (['ptero_wing', 'quetzalcoatlus_bone', 'plesiosaur_flipper'].includes(id)) return 'wing';
  // Club / heavy bones
  if (['ankylo_club', 'eoraptor_jaw'].includes(id)) return 'club';
  // Long bones
  if (['brachi_femur', 'dig_bone', 'tiktaalik'].includes(id)) return 'femur';
  // Amber specimens
  if (['amber_mosquito', 'amber_lizard', 'amber_flower'].includes(id)) return 'amber';
  // Eggs / round
  if (['egg_fossil', 'raptor_nest', 'mammoth_hair'].includes(id)) return 'egg';
  // Poop / irregular lumps
  if (['gallery_coprolite', 'pumice_stone', 'tar_insect'].includes(id)) return 'lump';
  // Shells / spirals
  if (['gift_ammonite', 'nautilus_fossil', 'glyptodont_shell', 'barnacle_fossil'].includes(id)) return 'shell';
  // Skulls
  if (['allosaurus_skull', 'dire_wolf_skull', 'cave_bear_skull'].includes(id)) return 'skull';
  // Flat imprints / fossils in stone
  if (['fern_fossil', 'archaeopteryx', 'microraptor', 'hand_stencil', 'cave_painting_cast', 'finch_specimens'].includes(id)) return 'imprint';
  // Plates / flat shapes
  if (['stego_plate', 'obsidian_blade'].includes(id)) return 'plate';
  // Crystals / minerals
  if (['selenite_crystal', 'geode', 'gallery_meteorite'].includes(id)) return 'crystal';
  // Cylindrical / logs
  if (['petrified_log', 'petrified_cone', 'oldest_fossil', 'crinoid_fossil'].includes(id)) return 'log';
  // Tools / artifacts
  if (['dig_tool', 'mammoth_tusk'].includes(id)) return 'tool';
  return 'default';
}

function FossilShape({ id }: { id: string }) {
  const cat = getShapeCategory(id);

  switch (cat) {
    case 'tooth':
      return (
        <mesh rotation={[0, 0, 0.2]}>
          <coneGeometry args={[0.15, 0.7, 8]} />
          <meshStandardMaterial
            color={id === 'saber_fang' ? '#FFFFF0' : id === 'hope_diamond_dino' ? '#4169E1' : '#FFF8F0'}
            roughness={0.4}
          />
        </mesh>
      );
    case 'claw':
      return (
        <group rotation={[0, 0, -0.5]}>
          <mesh>
            <torusGeometry args={[0.25, 0.06, 8, 16, Math.PI * 0.8]} />
            <meshStandardMaterial
              color={id === 'megatherium_claw' ? '#8B7355' : '#4A4A4A'}
              roughness={0.3}
              metalness={0.2}
            />
          </mesh>
        </group>
      );
    case 'horn':
      return (
        <mesh>
          <coneGeometry args={[0.12, 0.8, 6]} />
          <meshStandardMaterial
            color={id === 'pterodactyl_crest' ? '#B8860B' : '#8B7355'}
            roughness={0.5}
          />
        </mesh>
      );
    case 'vertebra':
      return (
        <group>
          <mesh>
            <torusGeometry args={[0.2, 0.1, 8, 16]} />
            <meshStandardMaterial color="#E8D4BE" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.25, 0]}>
            <boxGeometry args={[0.06, 0.3, 0.06]} />
            <meshStandardMaterial color="#D4C4B0" roughness={0.5} />
          </mesh>
        </group>
      );
    case 'wing':
      return (
        <mesh rotation={[0, 0, 0.1]}>
          <boxGeometry args={[0.8, 0.04, 0.2]} />
          <meshStandardMaterial color="#F5E6D3" roughness={0.4} />
        </mesh>
      );
    case 'club':
      return (
        <group>
          <mesh position={[0.2, 0, 0]}>
            <sphereGeometry args={[0.25, 8, 8]} />
            <meshStandardMaterial color="#6B5344" roughness={0.7} flatShading />
          </mesh>
          <mesh position={[-0.15, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.06, 0.08, 0.4, 6]} />
            <meshStandardMaterial color="#8B7355" roughness={0.6} />
          </mesh>
        </group>
      );
    case 'femur':
      return (
        <group>
          <mesh>
            <capsuleGeometry args={[0.08, 0.6, 8, 8]} />
            <meshStandardMaterial color="#F5E6D3" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.38, 0]}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshStandardMaterial color="#E8D4BE" roughness={0.4} />
          </mesh>
        </group>
      );
    case 'amber':
      return (
        <group>
          <mesh>
            <dodecahedronGeometry args={[0.3, 0]} />
            <meshStandardMaterial color="#FFA500" roughness={0.1} transparent opacity={0.75} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.06, 6, 6]} />
            <meshStandardMaterial color={id === 'amber_flower' ? '#8B2252' : '#2A1A0A'} />
          </mesh>
        </group>
      );
    case 'egg':
      return (
        <mesh scale={[1, 1.4, 1]}>
          <sphereGeometry args={[0.25, 12, 12]} />
          <meshStandardMaterial
            color={id === 'mammoth_hair' ? '#8B4513' : '#A89078'}
            roughness={0.7}
          />
        </mesh>
      );
    case 'lump':
      return (
        <mesh>
          <dodecahedronGeometry args={[0.28, 1]} />
          <meshStandardMaterial
            color={id === 'tar_insect' ? '#1A1A0A' : '#3D2817'}
            roughness={0.9}
            flatShading
          />
        </mesh>
      );
    case 'shell':
      return (
        <group>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.2, 0.08, 8, 24, Math.PI * 1.5]} />
            <meshStandardMaterial color="#D4A574" roughness={0.4} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.12, 0.06, 8, 24, Math.PI * 1.5]} />
            <meshStandardMaterial color="#C49464" roughness={0.4} />
          </mesh>
        </group>
      );
    case 'skull':
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.3, 8, 8]} />
            <meshStandardMaterial color="#E8D4BE" roughness={0.6} flatShading />
          </mesh>
          {/* Eye sockets */}
          <mesh position={[-0.12, 0.05, 0.22]}>
            <sphereGeometry args={[0.08, 6, 6]} />
            <meshStandardMaterial color="#1A1A1A" />
          </mesh>
          <mesh position={[0.12, 0.05, 0.22]}>
            <sphereGeometry args={[0.08, 6, 6]} />
            <meshStandardMaterial color="#1A1A1A" />
          </mesh>
          {/* Jaw */}
          <mesh position={[0, -0.2, 0.15]}>
            <boxGeometry args={[0.2, 0.08, 0.15]} />
            <meshStandardMaterial color="#D4C4B0" roughness={0.6} />
          </mesh>
        </group>
      );
    case 'imprint':
      return (
        <group>
          <mesh rotation={[0.3, 0, 0]}>
            <boxGeometry args={[0.5, 0.5, 0.08]} />
            <meshStandardMaterial color="#A89078" roughness={0.8} />
          </mesh>
          {/* Imprint detail */}
          <mesh position={[0, 0, 0.05]} rotation={[0.3, 0, 0]}>
            <boxGeometry args={[0.35, 0.35, 0.02]} />
            <meshStandardMaterial color="#8B7355" roughness={0.6} />
          </mesh>
        </group>
      );
    case 'plate':
      return (
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <octahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial
            color={id === 'obsidian_blade' ? '#1A1A2A' : '#D4C4B0'}
            roughness={id === 'obsidian_blade' ? 0.1 : 0.6}
            metalness={id === 'obsidian_blade' ? 0.8 : 0}
            flatShading
          />
        </mesh>
      );
    case 'crystal':
      return (
        <group>
          <mesh>
            <octahedronGeometry args={[0.3, 0]} />
            <meshStandardMaterial
              color={id === 'geode' ? '#9370DB' : id === 'gallery_meteorite' ? '#4A4A5A' : '#E8E8FF'}
              roughness={0.2}
              metalness={id === 'gallery_meteorite' ? 0.6 : 0.1}
              emissive={id === 'geode' ? '#9370DB' : '#FFFFFF'}
              emissiveIntensity={0.15}
            />
          </mesh>
          <mesh rotation={[0.5, 0.3, 0]} position={[0.15, 0.1, 0]}>
            <octahedronGeometry args={[0.15, 0]} />
            <meshStandardMaterial
              color={id === 'geode' ? '#7B68EE' : '#D4D4FF'}
              roughness={0.2}
            />
          </mesh>
        </group>
      );
    case 'log':
      return (
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.2, 0.2, 0.6, 8]} />
          <meshStandardMaterial
            color={id === 'petrified_log' ? '#8B4513' : id === 'crinoid_fossil' ? '#9B7653' : '#6B5344'}
            roughness={0.7}
          />
        </mesh>
      );
    case 'tool':
      return (
        <group>
          {id === 'mammoth_tusk' ? (
            <mesh rotation={[0, 0, 0.3]}>
              <coneGeometry args={[0.08, 0.9, 8]} />
              <meshStandardMaterial color="#FFFFF0" roughness={0.3} />
            </mesh>
          ) : (
            <>
              {/* Hammer head */}
              <mesh position={[0, 0.2, 0]}>
                <boxGeometry args={[0.3, 0.12, 0.12]} />
                <meshStandardMaterial color="#696969" roughness={0.4} metalness={0.5} />
              </mesh>
              {/* Handle */}
              <mesh position={[0, -0.1, 0]}>
                <cylinderGeometry args={[0.03, 0.03, 0.4, 6]} />
                <meshStandardMaterial color="#8B4513" roughness={0.7} />
              </mesh>
            </>
          )}
        </group>
      );
    default:
      return (
        <mesh>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          <meshStandardMaterial color="#FFD700" />
        </mesh>
      );
  }
}

export function Fossil({ fossil, collected }: FossilProps) {
  const groupRef = useRef<Group>(null!);
  const glowRef = useRef<any>(null!);

  useFrame((state) => {
    if (!groupRef.current || collected) return;
    groupRef.current.position.y = 0.8 + Math.sin(state.clock.elapsedTime * 2 + fossil.x) * 0.15;
    groupRef.current.rotation.y += 0.01;
    if (glowRef.current) {
      glowRef.current.intensity = 1.5 + Math.sin(state.clock.elapsedTime * 3) * 0.5;
    }
  });

  if (collected) return null;

  return (
    <group position={[fossil.x, 0, fossil.z]}>
      {/* Glow light */}
      <pointLight ref={glowRef} position={[0, 1, 0]} color="#FFD700" intensity={1.5} distance={3} />

      {/* Pedestal */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.3, 0.35, 0.3, 8]} />
        <meshStandardMaterial color="#8B7355" roughness={0.8} />
      </mesh>

      {/* Fossil model */}
      <group ref={groupRef} position={[0, 0.8, 0]}>
        <FossilShape id={fossil.id} />
      </group>

      {/* Sparkle ring on ground */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.4, 0.5, 16]} />
        <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.5} transparent opacity={0.5} />
      </mesh>
    </group>
  );
}
