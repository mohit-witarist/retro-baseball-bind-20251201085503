import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function Player({ position, color, animation, rotation = [0, 0, 0] }) {
  const groupRef = useRef();
  const animationRef = useRef(0);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    animationRef.current += delta;

    // Simple idle animation
    if (animation === 'idle') {
      groupRef.current.position.y = Math.sin(animationRef.current * 2) * 0.02;
    }
    
    // Ready stance (slight sway)
    if (animation === 'ready') {
      groupRef.current.rotation.z = Math.sin(animationRef.current * 3) * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Body (simple voxel-style) */}
      <mesh position={[0, 1.2, 0]} castShadow>
        <boxGeometry args={[0.6, 0.8, 0.4]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.9, 0]} castShadow>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial color="#ffcc99" />
      </mesh>

      {/* Cap */}
      <mesh position={[0, 2.15, 0.05]} castShadow>
        <boxGeometry args={[0.45, 0.1, 0.5]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 2.1, 0.3]} castShadow>
        <boxGeometry args={[0.35, 0.05, 0.2]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.45, 1.2, 0]} castShadow>
        <boxGeometry args={[0.2, 0.6, 0.2]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0.45, 1.2, 0]} castShadow>
        <boxGeometry args={[0.2, 0.6, 0.2]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.15, 0.4, 0]} castShadow>
        <boxGeometry args={[0.2, 0.8, 0.25]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[0.15, 0.4, 0]} castShadow>
        <boxGeometry args={[0.2, 0.8, 0.25]} />
        <meshStandardMaterial color="#333333" />
      </mesh>

      {/* Number on back */}
      <mesh position={[0, 1.2, -0.21]}>
        <planeGeometry args={[0.3, 0.3]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}
