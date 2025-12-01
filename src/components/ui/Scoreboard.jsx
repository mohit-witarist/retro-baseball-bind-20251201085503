import { motion } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';

export default function Scoreboard() {
  const { 
    homeScore, 
    awayScore, 
    inning, 
    isTopInning,
    maxInnings,
    gameMode 
  } = useGameStore();

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-retro-dark/95 border-4 border-retro-green px-6 py-3 flex items-center gap-6"
      style={{ boxShadow: '0 0 20px rgba(0, 255, 0, 0.3)' }}
    >
      {/* Away team */}
      <div className="text-center">
        <p className="font-pixel text-xs text-gray-400">AWAY</p>
        <p className="font-pixel text-2xl text-retro-red">{awayScore}</p>
      </div>

      {/* Inning */}
      <div className="text-center px-4 border-x-2 border-gray-700">
        <div className="flex items-center justify-center gap-1 mb-1">
          {isTopInning ? (
            <span className="text-retro-yellow">▲</span>
          ) : (
            <span className="text-retro-yellow">▼</span>
          )}
          <span className="font-retro text-sm text-gray-400">
            {gameMode === 'derby' ? 'DERBY' : `${inning}/${maxInnings}`}
          </span>
        </div>
        <p className="font-pixel text-lg text-retro-green">
          {gameMode === 'derby' ? 'HR' : `INN ${inning}`}
        </p>
      </div>

      {/* Home team */}
      <div className="text-center">
        <p className="font-pixel text-xs text-gray-400">HOME</p>
        <p className="font-pixel text-2xl text-retro-blue">{homeScore}</p>
      </div>
    </motion.div>
  );
}
