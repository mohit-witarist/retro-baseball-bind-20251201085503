import { motion } from 'framer-motion';

export default function PauseMenu({ onResume, onQuit }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-black/80 flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        className="bg-retro-dark border-4 border-retro-green p-8 text-center"
      >
        <h2 className="font-pixel text-2xl text-retro-yellow mb-8 animate-blink">
          PAUSED
        </h2>
        
        <div className="flex flex-col gap-4">
          <motion.button
            onClick={onResume}
            className="retro-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            RESUME
          </motion.button>
          
          <motion.button
            onClick={onQuit}
            className="retro-btn !border-retro-red !text-retro-red hover:!bg-retro-red hover:!text-retro-dark"
            style={{ boxShadow: '4px 4px 0px #ff0000' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            QUIT TO MENU
          </motion.button>
        </div>
        
        <p className="font-retro text-lg text-gray-500 mt-6">
          Press ESC to resume
        </p>
      </motion.div>
    </motion.div>
  );
}
