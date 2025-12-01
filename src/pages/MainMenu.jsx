import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';

export default function MainMenu() {
  const navigate = useNavigate();
  const resetGame = useGameStore(state => state.resetGame);
  
  const menuItems = [
    { label: 'Play Game', path: '/mode-select' },
    { label: 'Instructions', path: '/instructions' },
  ];
  
  const handleMenuClick = (path) => {
    resetGame();
    navigate(path);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-retro-dark flex flex-col items-center justify-center relative overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-retro-green/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse" />
        <div className="absolute w-96 h-96 bg-retro-blue/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" />
      </div>
      
      {/* Baseball animation */}
      <motion.div
        className="absolute"
        animate={{
          x: ['-100vw', '100vw'],
          y: [100, -50, 100],
          rotate: [0, 720]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'linear'
        }}
      >
        <div className="w-8 h-8 bg-white rounded-full relative">
          <div className="absolute inset-1 border-2 border-red-500 rounded-full" 
               style={{ borderStyle: 'dashed' }} />
        </div>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
        className="text-center mb-12 relative z-10"
      >
        <h1 className="font-pixel text-4xl md:text-6xl text-retro-green glow-text mb-4">
          RETRO
        </h1>
        <h2 className="font-pixel text-3xl md:text-5xl text-retro-yellow glow-text mb-2">
          BASEBALL
        </h2>
        <p className="font-retro text-2xl text-retro-blue">3D Edition</p>
      </motion.div>

      {/* Menu items */}
      <motion.div 
        className="flex flex-col gap-4 relative z-10"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {menuItems.map((item, index) => (
          <motion.button
            key={item.label}
            onClick={() => handleMenuClick(item.path)}
            className="retro-btn min-w-[280px]"
            whileHover={{ scale: 1.05, x: 10 }}
            whileTap={{ scale: 0.95 }}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.1 }}
          >
            {item.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 text-center"
      >
        <p className="font-retro text-xl text-gray-500">
          Press START to Play
        </p>
        <p className="font-retro text-sm text-gray-600 mt-2">
          © 2024 Retro Baseball 3D
        </p>
      </motion.div>

      {/* Decorative elements */}
      <div className="absolute top-4 left-4 font-pixel text-xs text-retro-green/50">
        INSERT COIN
      </div>
      <div className="absolute top-4 right-4 font-pixel text-xs text-retro-green/50 animate-blink">
        CREDIT: 99
      </div>
    </motion.div>
  );
}
