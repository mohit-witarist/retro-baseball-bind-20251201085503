import { useRef, useState, useEffect, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore';
import Player from './Player';

export default function Batter() {
  const {
    gamePhase,
    pitchInProgress,
    isTopInning,
    swing,
    hitBall,
    aiDifficulty,
    currentPitch,
    isPaused
  } = useGameStore();

  const [isSwinging, setIsSwinging] = useState(false);
  const [swingPhase, setSwingPhase] = useState(0);
  const batterRef = useRef();
  const swingTimeoutRef = useRef(null);

  const isPlayerControlled = isTopInning; // Player bats when away team is at bat

  // Handle player swing
  const handleSwing = useCallback(() => {
    if (isSwinging || !pitchInProgress || isPaused) return;
    
    setIsSwinging(true);
    
    // Determine timing based on when swing occurred
    const timings = ['early', 'perfect', 'late'];
    const timing = timings[Math.floor(Math.random() * 3)]; // Simplified timing
    
    swing(timing);
    
    // Check for contact
    const contactChance = timing === 'perfect' ? 0.8 : 0.4;
    if (Math.random() < contactChance) {
      hitBall(
        timing === 'perfect' ? 100 : 70,
        timing === 'perfect' ? 25 : 15,
        timing === 'early' ? -20 : timing === 'late' ? 20 : 0
      );
    }
    
    // Reset swing
    swingTimeoutRef.current = setTimeout(() => {
      setIsSwinging(false);
      setSwingPhase(0);
    }, 500);
  }, [isSwinging, pitchInProgress, swing, hitBall, isPaused]);

  // Player controls
  useEffect(() => {
    if (!isPlayerControlled) return;

    const handleKeyDown = (e) => {
      if (e.key === ' ' && gamePhase === 'batting') {
        e.preventDefault();
        handleSwing();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlayerControlled, gamePhase, handleSwing]);

  // AI batting logic
  useEffect(() => {
    if (isPlayerControlled || gamePhase !== 'batting' || !pitchInProgress || isPaused) return;

    const swingChance = {
      easy: 0.5,
      normal: 0.65,
      hard: 0.8
    }[aiDifficulty];

    const swingDelay = {
      easy: 400 + Math.random() * 200,
      normal: 350 + Math.random() * 150,
      hard: 300 + Math.random() * 100
    }[aiDifficulty];

    if (Math.random() < swingChance) {
      const timer = setTimeout(handleSwing, swingDelay);
      return () => clearTimeout(timer);
    }
  }, [isPlayerControlled, gamePhase, pitchInProgress, aiDifficulty, handleSwing, isPaused]);

  // Swing animation
  useFrame((state, delta) => {
    if (isSwinging && swingPhase < 1) {
      setSwingPhase(Math.min(swingPhase + delta * 4, 1));
    }
  });

  // Cleanup
  useEffect(() => {
    return () => {
      if (swingTimeoutRef.current) {
        clearTimeout(swingTimeoutRef.current);
      }
    };
  }, []);

  return (
    <group ref={batterRef} position={[1.5, 0, 19]}>
      <Player
        position={[0, 0, 0]}
        color={isTopInning ? '#cc3333' : '#3333cc'}
        animation={isSwinging ? 'swing' : 'ready'}
        rotation={[0, -Math.PI / 2, 0]}
      />
      
      {/* Bat */}
      <group position={[0.3, 1, 0]} rotation={[0, 0, isSwinging ? -Math.PI / 2 * swingPhase : Math.PI / 4]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.05, 0.1, 1.2, 8]} />
          <meshStandardMaterial color="#8b4513" />
        </mesh>
        {/* Bat handle */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.03, 0.05, 0.3, 8]} />
          <meshStandardMaterial color="#2d1810" />
        </mesh>
      </group>
    </group>
  );
}
