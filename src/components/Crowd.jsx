import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Crowd() {
  const instancedMeshRef = useRef();
  
  const crowdData = useMemo(() => {
    const data = [];
    const count = 500;
    
    // Generate crowd positions around the stadium
    for (let i = 0; i < count; i++) {
      // Angle around stadium (behind outfield wall)
      const angle = (Math.PI / 2) * (i / count) - Math.PI / 4;
      const radius = 85 + Math.random() * 15;
      const row = Math.floor(Math.random() * 5);
      
      const x = Math.sin(angle) * radius;
      const z = -Math.cos(angle) * radius;
      const y = 2 + row * 2;
      
      // Random colors for crowd
      const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9', '#fd79a8'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      data.push({
        position: [x, y, z],
        color: new THREE.Color(color),
        scale: 0.8 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2
      });
    }
    
    // Add crowd along baselines
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 50; i++) {
        const x = side * (30 + Math.floor(i / 10) * 3);
        const z = 25 + (i % 10) * 2;
        const y = 2 + Math.floor(i / 10) * 2;
        
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        data.push({
          position: [x, y, z],
          color: new THREE.Color(color),
          scale: 0.8 + Math.random() * 0.4,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    
    return data;
  }, []);

  // Simple wave animation
  useFrame((state) => {
    if (!instancedMeshRef.current) return;

    const time = state.clock.elapsedTime;
    const dummy = new THREE.Object3D();
    
    crowdData.forEach((person, i) => {
      dummy.position.set(...person.position);
      dummy.position.y += Math.sin(time * 2 + person.phase) * 0.1;
      dummy.scale.setScalar(person.scale);
      dummy.updateMatrix();
      instancedMeshRef.current.setMatrixAt(i, dummy.matrix);
    });
    
    instancedMeshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {/* Instanced crowd members (simple boxes) */}
      <instancedMesh ref={instancedMeshRef} args={[null, null, crowdData.length]} castShadow>
        <boxGeometry args={[0.5, 1.2, 0.3]} />
        <meshStandardMaterial vertexColors />
      </instancedMesh>

      {/* Stands/bleachers */}
      <Stands />
    </group>
  );
}

function Stands() {
  return (
    <group>
      {/* Outfield bleachers */}
      {Array.from({ length: 5 }).map((_, row) => (
        <mesh
          key={`outfield-${row}`}
          position={[0, row * 2, -90 - row * 3]}
          rotation={[0.2, 0, 0]}
        >
          <boxGeometry args={[100, 0.5, 5]} />
          <meshStandardMaterial color="#555555" />
        </mesh>
      ))}

      {/* Side stands - left */}
      {Array.from({ length: 5 }).map((_, row) => (
        <mesh
          key={`left-${row}`}
          position={[-35 - row * 3, row * 2, 15]}
          rotation={[0, -0.3, 0.1]}
        >
          <boxGeometry args={[5, 0.5, 30]} />
          <meshStandardMaterial color="#555555" />
        </mesh>
      ))}

      {/* Side stands - right */}
      {Array.from({ length: 5 }).map((_, row) => (
        <mesh
          key={`right-${row}`}
          position={[35 + row * 3, row * 2, 15]}
          rotation={[0, 0.3, -0.1]}
        >
          <boxGeometry args={[5, 0.5, 30]} />
          <meshStandardMaterial color="#555555" />
        </mesh>
      ))}
    </group>
  );
}
