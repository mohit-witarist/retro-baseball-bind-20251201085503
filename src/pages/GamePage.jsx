import { Suspense, useEffect, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import Game from '../components/Game';
import GameUI from '../components/ui/GameUI';
import PauseMenu from '../components/ui/PauseMenu';
import GameOverScreen from '../components/ui/GameOverScreen';
import LoadingScreen from '../components/ui/LoadingScreen';

export default function GamePage() {
  const navigate = useNavigate();
  const { gamePhase, isPaused, setPaused, startGame } = useGameStore();

  useEffect(() => {
    startGame();
  }, [startGame]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
      setPaused(!isPaused);
    }
  }, [isPaused, setPaused]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="w-full h-screen relative bg-black">
      <Suspense fallback={<LoadingScreen />}>
        <Canvas
          shadows
          camera={{ position: [0, 10, 20], fov: 60 }}
          gl={{ antialias: true }}
        >
          <Physics gravity={[0, -30, 0]} defaultContactMaterial={{ restitution: 0.5 }}>
            <Game />
          </Physics>
        </Canvas>
      </Suspense>

      {/* Game UI Overlay */}
      <GameUI />

      {/* Pause Menu */}
      {isPaused && <PauseMenu onResume={() => setPaused(false)} onQuit={() => navigate('/')} />}

      {/* Game Over Screen */}
      {gamePhase === 'game-over' && <GameOverScreen onRestart={startGame} onQuit={() => navigate('/')} />}
    </div>
  );
}
