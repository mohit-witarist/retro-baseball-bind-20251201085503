import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import Scoreboard from './Scoreboard';
import CountDisplay from './CountDisplay';
import PitchSelector from './PitchSelector';
import BaseIndicator from './BaseIndicator';

export default function GameUI() {
  const { gamePhase, gameMode, isPaused } = useGameStore();

  if (isPaused || gamePhase === 'game-over' || gamePhase === 'menu') {
    return null;
  }

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top bar - Scoreboard */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-center pointer-events-auto">
        <Scoreboard />
      </div>

      {/* Left side - Count and bases */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-4">
        <CountDisplay />
        <BaseIndicator />
      </div>

      {/* Bottom center - Pitch selector (when pitching) */}
      <AnimatePresence>
        {gamePhase === 'pitching' && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-auto"
          >
            <PitchSelector />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instructions overlay */}
      <div className="absolute bottom-4 right-4 text-right">
        <p className="font-retro text-lg text-white/50">
          {gamePhase === 'pitching' && 'SPACE: Throw | 1-2-3: Select Pitch'}
          {gamePhase === 'batting' && 'SPACE: Swing'}
        </p>
        <p className="font-retro text-sm text-white/30">ESC: Pause</p>
      </div>

      {/* Derby mode UI */}
      {gameMode === 'derby' && <DerbyUI />}
    </div>
  );
}

function DerbyUI() {
  const { derbyHomeRuns, derbySwingsLeft } = useGameStore();

  return (
    <div className="absolute top-20 right-4 bg-retro-panel/90 border-2 border-retro-yellow p-4">
      <h3 className="font-pixel text-xs text-retro-yellow mb-2">HOME RUN DERBY</h3>
      <div className="font-pixel text-2xl text-retro-green">{derbyHomeRuns} HR</div>
      <div className="font-retro text-lg text-gray-400 mt-2">
        Swings Left: {derbySwingsLeft}
      </div>
    </div>
  );
}
