import { useRef, useState, useEffect, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore';
import Player from './Player';

export default function Pitcher() {
  const {
    gamePhase,
    throwPitch,
    pitchInProgress,
    isTopInning,
    aiDifficulty,
    isPaused
  } = useGameStore();

  const [selectedPitch, setSelectedPitch] = useState('fastball');
  const [windupProgress, setWindupProgress] = useState(0);
  const [isWindingUp, setIsWindingUp] = useState(false);
  const pitcherRef = useRef();

  const isPlayerControlled = !isTopInning; // Player pitches when away team bats

  // AI pitch selection
  const selectAIPitch = useCallback(() => {
    const pitches = ['fastball', 'curveball', 'slider'];
    const weights = {
      easy: [0.7, 0.15, 0.15],
      normal: [0.5, 0.25, 0.25],
      hard: [0.4, 0.3, 0.3]
    };
    
    const w = weights[aiDifficulty];
    const rand = Math.random();
    
    if (rand < w[0]) return 'fastball';
    if (rand < w[0] + w[1]) return 'curveball';
    return 'slider';
  }, [aiDifficulty]);

  // Handle key presses for pitch selection
  useEffect(() => {
    if (!isPlayerControlled || gamePhase !== 'pitching') return;

    const handleKeyDown = (e) => {
      if (isPaused) return;
      
      if (e.key === '1') setSelectedPitch('fastball');
      if (e.key === '2') setSelectedPitch('curveball');
      if (e.key === '3') setSelectedPitch('slider');
      
      if (e.key === ' ' && !pitchInProgress && !isWindingUp) {
        e.preventDefault();
        setIsWindingUp(true);
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === ' ' && isWindingUp) {
        throwPitch(selectedPitch);
        setIsWindingUp(false);
        setWindupProgress(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isPlayerControlled, gamePhase, selectedPitch, pitchInProgress, isWindingUp, throwPitch, isPaused]);

  // AI pitching logic
  useEffect(() => {
    if (isPlayerControlled || gamePhase !== 'pitching' || pitchInProgress || isPaused) return;

    const delay = {
      easy: 2500,
      normal: 2000,
      hard: 1500
    }[aiDifficulty];

    const timer = setTimeout(() => {
      const pitch = selectAIPitch();
      throwPitch(pitch);
    }, delay + Math.random() * 1000);

    return () => clearTimeout(timer);
  }, [isPlayerControlled, gamePhase, pitchInProgress, aiDifficulty, selectAIPitch, throwPitch, isPaused]);

  // Windup animation
  useFrame((state, delta) => {
    if (isWindingUp && windupProgress < 1) {
      setWindupProgress(Math.min(windupProgress + delta * 2, 1));
    }
  });

  return (
    <group ref={pitcherRef} position={[0, 0, 0]}>
      <Player
        position={[0, 0, 0]}
        color={isTopInning ? '#cc3333' : '#3333cc'}
        animation={isWindingUp ? 'windup' : pitchInProgress ? 'throw' : 'idle'}
        rotation={[0, 0, 0]}
      />
      
      {/* Pitch selection indicator (for player) */}
      {isPlayerControlled && gamePhase === 'pitching' && (
        <group position={[0, 3, 0]}>
          <mesh>
            <planeGeometry args={[2, 0.5]} />
            <meshBasicMaterial color="#000000" transparent opacity={0.7} />
          </mesh>
        </group>
      )}
    </group>
  );
}
