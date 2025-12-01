import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Instructions() {
  const navigate = useNavigate();

  const controls = [
    { key: 'W/A/S/D', action: 'Move player / Aim pitch' },
    { key: 'SPACE', action: 'Swing bat / Throw pitch' },
    { key: '1/2/3', action: 'Select pitch type (Fastball/Curve/Slider)' },
    { key: 'SHIFT', action: 'Run faster (baserunning)' },
    { key: 'C', action: 'Change camera view' },
    { key: 'P/ESC', action: 'Pause game' }
  ];

  const pitchTypes = [
    { name: 'Fastball', speed: '95 MPH', desc: 'Straight and fast' },
    { name: 'Curveball', speed: '78 MPH', desc: 'Drops sharply' },
    { name: 'Slider', speed: '85 MPH', desc: 'Breaks sideways' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-retro-dark p-8 overflow-y-auto"
    >
      <motion.button
        onClick={() => navigate('/')}
        className="font-pixel text-sm text-retro-green hover:text-retro-yellow mb-8 block"
        whileHover={{ x: -5 }}
      >
        ← BACK
      </motion.button>

      <div className="max-w-2xl mx-auto">
        <motion.h1
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="font-pixel text-2xl text-retro-green mb-8 text-center"
        >
          HOW TO PLAY
        </motion.h1>

        {/* Controls */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="font-pixel text-lg text-retro-yellow mb-4">CONTROLS</h2>
          <div className="bg-retro-panel p-4 border-2 border-gray-700">
            {controls.map((control, i) => (
              <div 
                key={i}
                className="flex justify-between py-2 border-b border-gray-700 last:border-0"
              >
                <span className="font-pixel text-xs text-retro-green">{control.key}</span>
                <span className="font-retro text-lg text-gray-300">{control.action}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Pitch types */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="font-pixel text-lg text-retro-yellow mb-4">PITCH TYPES</h2>
          <div className="grid gap-3">
            {pitchTypes.map((pitch, i) => (
              <div 
                key={i}
                className="bg-retro-panel p-4 border-2 border-gray-700 flex items-center justify-between"
              >
                <div>
                  <h3 className="font-pixel text-sm text-retro-green">{pitch.name}</h3>
                  <p className="font-retro text-lg text-gray-400">{pitch.desc}</p>
                </div>
                <span className="font-pixel text-xs text-retro-blue">{pitch.speed}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Tips */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="font-pixel text-lg text-retro-yellow mb-4">BATTING TIPS</h2>
          <div className="bg-retro-panel p-4 border-2 border-gray-700">
            <ul className="font-retro text-lg text-gray-300 space-y-2">
              <li>• Time your swing - watch the pitch!</li>
              <li>• Perfect timing = more power</li>
              <li>• Early swing = pull ball left</li>
              <li>• Late swing = push ball right</li>
              <li>• Watch for the pitch break</li>
            </ul>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}
