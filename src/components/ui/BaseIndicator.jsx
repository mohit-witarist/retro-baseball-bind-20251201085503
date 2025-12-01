import { useGameStore } from '../../store/gameStore';

export default function BaseIndicator() {
  const { bases } = useGameStore();

  return (
    <div className="bg-retro-dark/90 border-2 border-gray-600 p-3">
      <p className="font-pixel text-xs text-gray-400 mb-2 text-center">BASES</p>
      
      {/* Diamond shape */}
      <div className="relative w-16 h-16">
        {/* 2nd base */}
        <div 
          className={`absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 border-2 ${
            bases[1] ? 'bg-retro-yellow border-retro-yellow' : 'border-gray-600'
          }`}
        />
        
        {/* 3rd base */}
        <div 
          className={`absolute top-1/2 left-0 -translate-y-1/2 w-4 h-4 rotate-45 border-2 ${
            bases[2] ? 'bg-retro-yellow border-retro-yellow' : 'border-gray-600'
          }`}
        />
        
        {/* 1st base */}
        <div 
          className={`absolute top-1/2 right-0 -translate-y-1/2 w-4 h-4 rotate-45 border-2 ${
            bases[0] ? 'bg-retro-yellow border-retro-yellow' : 'border-gray-600'
          }`}
        />
        
        {/* Home plate */}
        <div 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-white"
          style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 100%, 0% 100%, 0% 25%)' }}
        />
      </div>
    </div>
  );
}
