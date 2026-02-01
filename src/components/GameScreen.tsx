import { Canvas } from '@react-three/fiber';
import { MuseumScene } from './three/MuseumScene';
import { HUD } from './HUD';
import { FactPopup } from './FactPopup';
import { RoomListButton } from './RoomListButton';

export function GameScreen() {
  return (
    <div className="w-screen h-screen relative bg-black">
      <Canvas
        shadows
        camera={{ position: [0, 8, 10], fov: 55 }}
        style={{ width: '100%', height: '100%' }}
      >
        <MuseumScene />
      </Canvas>

      <HUD />
      <FactPopup />
      <RoomListButton />

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-purple-300/60 text-sm pointer-events-none">
        Use <span className="text-yellow-400">Arrow Keys</span> or{' '}
        <span className="text-yellow-400">WASD</span> to move Myra •
        Walk near <span className="text-yellow-400">doors</span> to enter
      </div>
    </div>
  );
}
