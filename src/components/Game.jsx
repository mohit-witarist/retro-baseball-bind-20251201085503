import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { useGameStore } from '../store/gameStore';
import Stadium from './Stadium';
import Ball from './Ball';
import Pitcher from './Pitcher';
import Batter from './Batter';
import Fielders from './Fielders';
import Crowd from './Crowd';
import Lighting from './Lighting';

export default function Game() {
  const { cameraMode, gamePhase, isPaused } = useGameStore();
  const cameraRef = useRef();
  const controlsRef = useRef();

  // Camera positions for different modes
  const cameraPositions = {
    pitcher: { position: [0, 3, -25], target: [0, 1, 0] },
    batter: { position: [0, 3, 25], target: [0, 1, -20] },
    'follow-ball': { position: [30, 20, 0], target: [0, 0, 0] },
    field: { position: [0, 50, 50], target: [0, 0, 0] }
  };

  useFrame((state, delta) => {
    if (isPaused) return;

    const targetPos = cameraPositions[cameraMode];
    if (cameraRef.current && targetPos) {
      // Smooth camera transition
      cameraRef.current.position.lerp(
        { x: targetPos.position[0], y: targetPos.position[1], z: targetPos.position[2] },
        0.05
      );
    }
  });

  return (
    <>
      {/* Camera */}
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={cameraPositions[cameraMode].position}
        fov={60}
      />
      
      {/* Optional orbit controls for debugging */}
      {/* <OrbitControls ref={controlsRef} enableDamping dampingFactor={0.05} /> */}

      {/* Lighting */}
      <Lighting />

      {/* Stadium */}
      <Stadium />

      {/* Crowd */}
      <Crowd />

      {/* Players */}
      <Pitcher />
      <Batter />
      <Fielders />

      {/* Ball */}
      <Ball />

      {/* Sky gradient */}
      <mesh position={[0, 100, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[500, 500]} />
        <meshBasicMaterial color="#1a1a3e" />
      </mesh>
    </>
  );
}
