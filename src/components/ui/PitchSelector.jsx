import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';

export default function PitchSelector() {
  const { isTopInning, isPaused } = useGameStore();
  const [selectedPitch, setSelectedPitch] = useState(0);
  
  const isPlayerPitching = !isTopInning;

  const pitches = [
    { name: 'Fastball', speed: '95 MPH', key: '1', color: 'text-retro-red' },
    { name: 'Curveball', speed: '78 MPH', key: '2', color: 'text-retro-blue' },
    { name: 'Slider', speed: '85 MPH', key: '3', color: 'text-retro-green' }
  ];

  useEffect(() => {
    if (!isPlayerPitching) return;

    const handleKey = (e) => {
      if (isPaused) return;
      if (e.key === '1') setSelectedPitch(0);
      if (e.key === '2') setSelectedPitch(1);
      if (e.key === '3') setSelectedPitch(2);
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isPlayerPitching, isPaused]);

  if (!isPlayerPitching) {
    return (
      <div className="bg-retro-dark/90 border-2 border-gray-600 px-4 py-2">
        <p className="font-retro text-lg text-gray-400">AI is pitching...</p>
      </div>
    );
  }

  return (
    <div className="bg-retro-dark/90 border-2 border-retro-green p-4">
      <p className="font-pixel text-xs text-gray-400 mb-3 text-center">SELECT PITCH</p>
      <div className="flex gap-3">
        {pitches.map((pitch, i) => (
          <motion.button
            key={pitch.name}
            onClick={() => setSelectedPitch(i)}
            className={`px-4 py-2 border-2 transition-all ${
              selectedPitch === i
                ? 'border-retro-green bg-retro-green/20'
                : 'border-gray-600 hover:border-gray-400'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="font-pixel text-xs text-gray-500">[{pitch.key}]</span>
            <p className={`font-pixel text-xs ${pitch.color}`}>{pitch.name}</p>
            <p className="font-retro text-sm text-gray-400">{pitch.speed}</p>
          </motion.button>
        ))}
      </div>
      <p className="font-retro text-sm text-center text-gray-500 mt-3">
        Hold SPACE to wind up, release to throw
      </p>
    </div>
  );
}
