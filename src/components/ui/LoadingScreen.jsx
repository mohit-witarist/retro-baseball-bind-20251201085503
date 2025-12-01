import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div className="w-full h-screen bg-retro-dark flex flex-col items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        className="w-16 h-16 border-4 border-retro-green border-t-transparent rounded-full mb-8"
      />
      
      <motion.h2
        className="font-pixel text-xl text-retro-green"
        animate={{ opacity: [1, 0.5, 1] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        LOADING...
      </motion.h2>
      
      <div className="mt-8 flex gap-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="w-4 h-4 bg-retro-green"
            animate={{ scaleY: [1, 2, 1] }}
            transition={{
              repeat: Infinity,
              duration: 0.8,
              delay: i * 0.1
            }}
          />
        ))}
      </div>
      
      <p className="font-retro text-lg text-gray-500 mt-8">
        Preparing the stadium...
      </p>
    </div>
  );
}
