import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';

export default function ModeSelect() {
  const navigate = useNavigate();
  const { setGameMode, setAIDifficulty, aiDifficulty } = useGameStore();

  const modes = [
    {
      id: 'arcade',
      name: 'Arcade Mode',
      description: '3 innings, fast-paced action!',
      icon: '🎮'
    },
    {
      id: 'full',
      name: 'Full Game',
      description: '9 innings of classic baseball',
      icon: '⚾'
    },
    {
      id: 'derby',
      name: 'Home Run Derby',
      description: 'Swing for the fences!',
      icon: '💥'
    },
    {
      id: 'training',
      name: 'Training Mode',
      description: 'Practice batting & pitching',
      icon: '🎯'
    }
  ];

  const difficulties = ['easy', 'normal', 'hard'];

  const handleModeSelect = (modeId) => {
    setGameMode(modeId);
    navigate('/game');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-retro-dark flex flex-col items-center justify-center p-8"
    >
      {/* Back button */}
      <motion.button
        onClick={() => navigate('/')}
        className="absolute top-4 left-4 font-pixel text-sm text-retro-green hover:text-retro-yellow"
        whileHover={{ x: -5 }}
      >
        ← BACK
      </motion.button>

      <motion.h1
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        className="font-pixel text-2xl md:text-3xl text-retro-green mb-8"
      >
        SELECT MODE
      </motion.h1>

      {/* Difficulty selector */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <p className="font-pixel text-sm text-gray-400 mb-3 text-center">DIFFICULTY</p>
        <div className="flex gap-2">
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() => setAIDifficulty(diff)}
              className={`px-4 py-2 font-pixel text-xs uppercase transition-all ${
                aiDifficulty === diff
                  ? 'bg-retro-green text-retro-dark'
                  : 'bg-retro-panel text-gray-400 hover:text-retro-green'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Mode grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
        {modes.map((mode, index) => (
          <motion.button
            key={mode.id}
            onClick={() => handleModeSelect(mode.id)}
            className="bg-retro-panel border-2 border-gray-700 p-6 text-left hover:border-retro-green transition-all group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            whileHover={{ scale: 1.02, borderColor: '#00ff00' }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="text-4xl mb-3">{mode.icon}</div>
            <h2 className="font-pixel text-sm text-retro-green group-hover:text-retro-yellow mb-2">
              {mode.name}
            </h2>
            <p className="font-retro text-lg text-gray-400">
              {mode.description}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Instructions hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="font-retro text-lg text-gray-500 mt-8"
      >
        Use WASD to move, SPACE to swing/throw
      </motion.p>
    </motion.div>
  );
}
