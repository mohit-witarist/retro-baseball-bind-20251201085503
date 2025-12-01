import { motion } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';

export default function GameOverScreen({ onRestart, onQuit }) {
  const { 
    homeScore, 
    awayScore, 
    homeTeamStats, 
    awayTeamStats,
    gameMode,
    derbyHomeRuns
  } = useGameStore();

  const homeWins = homeScore > awayScore;
  const isDerby = gameMode === 'derby';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-black/90 flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.5, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', bounce: 0.4 }}
        className="bg-retro-dark border-4 border-retro-yellow p-8 text-center max-w-md"
      >
        <motion.h2
          className="font-pixel text-3xl text-retro-yellow mb-4"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
        >
          GAME OVER
        </motion.h2>

        {isDerby ? (
          <div className="mb-6">
            <p className="font-retro text-xl text-gray-400 mb-2">TOTAL HOME RUNS</p>
            <p className="font-pixel text-5xl text-retro-green glow-text">{derbyHomeRuns}</p>
          </div>
        ) : (
          <>
            <motion.p
              className={`font-pixel text-xl mb-4 ${homeWins ? 'text-retro-blue' : 'text-retro-red'}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {homeWins ? 'HOME TEAM WINS!' : 'AWAY TEAM WINS!'}
            </motion.p>

            {/* Final Score */}
            <div className="flex justify-center gap-8 mb-6">
              <div>
                <p className="font-pixel text-xs text-gray-400">AWAY</p>
                <p className="font-pixel text-4xl text-retro-red">{awayScore}</p>
              </div>
              <div className="font-pixel text-2xl text-gray-600 self-center">-</div>
              <div>
                <p className="font-pixel text-xs text-gray-400">HOME</p>
                <p className="font-pixel text-4xl text-retro-blue">{homeScore}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6 text-left">
              <div className="bg-retro-panel p-3">
                <p className="font-pixel text-xs text-retro-red mb-2">AWAY STATS</p>
                <p className="font-retro text-lg text-gray-300">Hits: {awayTeamStats.hits}</p>
                <p className="font-retro text-lg text-gray-300">Runs: {awayTeamStats.runs}</p>
              </div>
              <div className="bg-retro-panel p-3">
                <p className="font-pixel text-xs text-retro-blue mb-2">HOME STATS</p>
                <p className="font-retro text-lg text-gray-300">Hits: {homeTeamStats.hits}</p>
                <p className="font-retro text-lg text-gray-300">Runs: {homeTeamStats.runs}</p>
              </div>
            </div>
          </>
        )}

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <motion.button
            onClick={onRestart}
            className="retro-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            PLAY AGAIN
          </motion.button>
          
          <motion.button
            onClick={onQuit}
            className="retro-btn !border-gray-500 !text-gray-400 hover:!bg-gray-500 hover:!text-retro-dark"
            style={{ boxShadow: '4px 4px 0px #666666' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            MAIN MENU
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
