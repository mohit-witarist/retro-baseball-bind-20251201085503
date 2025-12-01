import { useMemo } from 'react';
import Player from './Player';
import { useGameStore } from '../store/gameStore';

export default function Fielders() {
  const { isTopInning } = useGameStore();
  
  const teamColor = isTopInning ? '#3333cc' : '#cc3333';

  const fielderPositions = useMemo(() => [
    { name: 'Catcher', position: [0, 0, 21], rotation: [0, Math.PI, 0] },
    { name: '1st Base', position: [17, 0, 2], rotation: [0, -Math.PI / 4, 0] },
    { name: '2nd Base', position: [8, 0, -10], rotation: [0, Math.PI / 6, 0] },
    { name: 'Shortstop', position: [-8, 0, -10], rotation: [0, -Math.PI / 6, 0] },
    { name: '3rd Base', position: [-17, 0, 2], rotation: [0, Math.PI / 4, 0] },
    { name: 'Left Field', position: [-35, 0, -40], rotation: [0, Math.PI / 8, 0] },
    { name: 'Center Field', position: [0, 0, -50], rotation: [0, 0, 0] },
    { name: 'Right Field', position: [35, 0, -40], rotation: [0, -Math.PI / 8, 0] },
  ], []);

  return (
    <group>
      {fielderPositions.map((fielder, index) => (
        <Player
          key={fielder.name}
          position={fielder.position}
          color={teamColor}
          animation="idle"
          rotation={fielder.rotation}
        />
      ))}
    </group>
  );
}
