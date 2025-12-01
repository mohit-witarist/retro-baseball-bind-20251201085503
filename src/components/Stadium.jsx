import { useRef } from 'react';
import { usePlane, useBox } from '@react-three/cannon';

export default function Stadium() {
  // Ground plane with physics
  const [groundRef] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    type: 'Static'
  }));

  return (
    <group>
      {/* Main field grass */}
      <mesh ref={groundRef} receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#2d5016" />
      </mesh>

      {/* Infield dirt */}
      <InfieldDirt />

      {/* Base paths */}
      <BasePaths />

      {/* Bases */}
      <Bases />

      {/* Pitcher's mound */}
      <PitchersMound />

      {/* Home plate area */}
      <HomePlate />

      {/* Outfield wall */}
      <OutfieldWall />

      {/* Foul lines */}
      <FoulLines />

      {/* Dugouts */}
      <Dugouts />

      {/* Scoreboard */}
      <Scoreboard />
    </group>
  );
}

function InfieldDirt() {
  return (
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, Math.PI / 4, 0]} receiveShadow>
      <circleGeometry args={[30, 4]} />
      <meshStandardMaterial color="#8b6914" />
    </mesh>
  );
}

function BasePaths() {
  const pathWidth = 1.5;
  const pathLength = 27; // ~90 feet scaled

  return (
    <group>
      {/* Home to 1st */}
      <mesh position={[13.5, 0.02, 13.5]} rotation={[-Math.PI / 2, -Math.PI / 4, 0]} receiveShadow>
        <planeGeometry args={[pathWidth, pathLength]} />
        <meshStandardMaterial color="#c4a464" />
      </mesh>
      
      {/* 1st to 2nd */}
      <mesh position={[13.5, 0.02, -13.5]} rotation={[-Math.PI / 2, Math.PI / 4, 0]} receiveShadow>
        <planeGeometry args={[pathWidth, pathLength]} />
        <meshStandardMaterial color="#c4a464" />
      </mesh>
      
      {/* 2nd to 3rd */}
      <mesh position={[-13.5, 0.02, -13.5]} rotation={[-Math.PI / 2, -Math.PI / 4, 0]} receiveShadow>
        <planeGeometry args={[pathWidth, pathLength]} />
        <meshStandardMaterial color="#c4a464" />
      </mesh>
      
      {/* 3rd to Home */}
      <mesh position={[-13.5, 0.02, 13.5]} rotation={[-Math.PI / 2, Math.PI / 4, 0]} receiveShadow>
        <planeGeometry args={[pathWidth, pathLength]} />
        <meshStandardMaterial color="#c4a464" />
      </mesh>
    </group>
  );
}

function Bases() {
  const baseSize = 1.2;

  return (
    <group>
      {/* 1st Base */}
      <mesh position={[19, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[baseSize, 0.2, baseSize]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      {/* 2nd Base */}
      <mesh position={[0, 0.1, -19]} castShadow receiveShadow>
        <boxGeometry args={[baseSize, 0.2, baseSize]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      {/* 3rd Base */}
      <mesh position={[-19, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[baseSize, 0.2, baseSize]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function HomePlate() {
  return (
    <group position={[0, 0.05, 19]}>
      {/* Home plate */}
      <mesh receiveShadow>
        <cylinderGeometry args={[0.8, 0.8, 0.1, 5]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      {/* Batter's boxes */}
      <mesh position={[-2, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.8, 3.5]} />
        <meshStandardMaterial color="#c4a464" transparent opacity={0.8} />
      </mesh>
      <mesh position={[2, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.8, 3.5]} />
        <meshStandardMaterial color="#c4a464" transparent opacity={0.8} />
      </mesh>
      
      {/* Catcher's box */}
      <mesh position={[0, 0, 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4, 2]} />
        <meshStandardMaterial color="#c4a464" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

function PitchersMound() {
  return (
    <group position={[0, 0, 0]}>
      {/* Mound */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[3, 4, 0.6, 16]} />
        <meshStandardMaterial color="#8b6914" />
      </mesh>
      
      {/* Rubber */}
      <mesh position={[0, 0.62, 0]} castShadow>
        <boxGeometry args={[0.5, 0.1, 0.15]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function OutfieldWall() {
  const wallHeight = 8;
  const wallThickness = 1;
  const wallRadius = 80;

  return (
    <group>
      {/* Curved outfield wall using segments */}
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (Math.PI / 2) * (i / 19) - Math.PI / 4;
        const x = Math.sin(angle) * wallRadius;
        const z = -Math.cos(angle) * wallRadius;
        const rotation = -angle;

        return (
          <mesh
            key={i}
            position={[x, wallHeight / 2, z]}
            rotation={[0, rotation, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[wallRadius * Math.PI / 20, wallHeight, wallThickness]} />
            <meshStandardMaterial color="#1a4d1a" />
          </mesh>
        );
      })}

      {/* Foul poles */}
      <mesh position={[56, 15, -56]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 30, 8]} />
        <meshStandardMaterial color="#ffff00" />
      </mesh>
      <mesh position={[-56, 15, -56]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 30, 8]} />
        <meshStandardMaterial color="#ffff00" />
      </mesh>
    </group>
  );
}

function FoulLines() {
  return (
    <group>
      {/* Left field line */}
      <mesh position={[-35, 0.02, -17]} rotation={[-Math.PI / 2, 0, -Math.PI / 4]}>
        <planeGeometry args={[0.2, 100]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      {/* Right field line */}
      <mesh position={[35, 0.02, -17]} rotation={[-Math.PI / 2, 0, Math.PI / 4]}>
        <planeGeometry args={[0.2, 100]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function Dugouts() {
  const dugoutWidth = 15;
  const dugoutDepth = 4;
  const dugoutHeight = 3;

  return (
    <group>
      {/* Home dugout */}
      <group position={[-25, 0, 25]}>
        <mesh position={[0, dugoutHeight / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[dugoutWidth, dugoutHeight, dugoutDepth]} />
          <meshStandardMaterial color="#333366" />
        </mesh>
        {/* Roof */}
        <mesh position={[0, dugoutHeight + 0.2, -1]} castShadow>
          <boxGeometry args={[dugoutWidth + 1, 0.4, dugoutDepth + 2]} />
          <meshStandardMaterial color="#222244" />
        </mesh>
      </group>

      {/* Away dugout */}
      <group position={[25, 0, 25]}>
        <mesh position={[0, dugoutHeight / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[dugoutWidth, dugoutHeight, dugoutDepth]} />
          <meshStandardMaterial color="#663333" />
        </mesh>
        <mesh position={[0, dugoutHeight + 0.2, -1]} castShadow>
          <boxGeometry args={[dugoutWidth + 1, 0.4, dugoutDepth + 2]} />
          <meshStandardMaterial color="#442222" />
        </mesh>
      </group>
    </group>
  );
}

function Scoreboard() {
  return (
    <group position={[0, 20, -85]}>
      {/* Main board */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[40, 20, 2]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
      
      {/* Frame */}
      <mesh position={[0, 0, 1.1]}>
        <boxGeometry args={[42, 22, 0.2]} />
        <meshStandardMaterial color="#444444" />
      </mesh>
      
      {/* Screen glow effect */}
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#00ff00" distance={20} />
    </group>
  );
}
