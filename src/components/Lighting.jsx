import { useRef } from 'react';

export default function Lighting() {
  const directionalLightRef = useRef();

  return (
    <>
      {/* Ambient light for overall illumination */}
      <ambientLight intensity={0.4} color="#ffffff" />
      
      {/* Main directional light (sun) */}
      <directionalLight
        ref={directionalLightRef}
        position={[50, 100, 50]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={200}
        shadow-camera-left={-100}
        shadow-camera-right={100}
        shadow-camera-top={100}
        shadow-camera-bottom={-100}
        color="#fff8e7"
      />
      
      {/* Stadium lights */}
      <pointLight position={[-50, 40, -50]} intensity={0.8} color="#ffff99" distance={100} />
      <pointLight position={[50, 40, -50]} intensity={0.8} color="#ffff99" distance={100} />
      <pointLight position={[-50, 40, 50]} intensity={0.8} color="#ffff99" distance={100} />
      <pointLight position={[50, 40, 50]} intensity={0.8} color="#ffff99" distance={100} />
      
      {/* Hemisphere light for sky/ground color */}
      <hemisphereLight args={['#87ceeb', '#228b22', 0.3]} />
    </>
  );
}
