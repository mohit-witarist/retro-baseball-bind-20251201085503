import { useGameStore } from '../../store/gameStore';

export default function CountDisplay() {
  const { balls, strikes, outs } = useGameStore();

  return (
    <div className="bg-retro-dark/90 border-2 border-gray-600 p-3 min-w-[100px]">
      {/* Balls */}
      <div className="flex items-center gap-2 mb-2">
        <span className="font-pixel text-xs text-retro-green w-8">B</span>
        <div className="flex gap-1">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={`ball-${i}`}
              className={`w-3 h-3 rounded-full border-2 ${
                i < balls 
                  ? 'bg-retro-green border-retro-green' 
                  : 'border-gray-600'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Strikes */}
      <div className="flex items-center gap-2 mb-2">
        <span className="font-pixel text-xs text-retro-yellow w-8">S</span>
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={`strike-${i}`}
              className={`w-3 h-3 rounded-full border-2 ${
                i < strikes 
                  ? 'bg-retro-yellow border-retro-yellow' 
                  : 'border-gray-600'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Outs */}
      <div className="flex items-center gap-2">
        <span className="font-pixel text-xs text-retro-red w-8">O</span>
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={`out-${i}`}
              className={`w-3 h-3 rounded-full border-2 ${
                i < outs 
                  ? 'bg-retro-red border-retro-red' 
                  : 'border-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
