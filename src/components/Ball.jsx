import { useRef, useEffect, useState } from 'react';
import { useSphere } from '@react-three/cannon';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore';
import * as THREE from 'three';

export default function Ball() {
  const {
    pitchInProgress,
    currentPitch,
    pitchSpeed,
    ballInPlay,
    gamePhase,
    updateBallPosition,
    completePitch,
    ballLanded,
    batContact
  } = useGameStore();

  const [ref, api] = useSphere(() => ({
    mass: 0.145, // Baseball mass in kg
    position: [0, 1.5, 0],
    args: [0.15], // Ball radius
    material: { restitution: 0.5, friction: 0.3 },
    onCollide: (e) => handleCollision(e)
  }));

  const velocityRef = useRef([0, 0, 0]);
  const positionRef = useRef([0, 1.5, 0]);
  const [isVisible, setIsVisible] = useState(true);

  // Subscribe to physics updates
  useEffect(() => {
    const unsubVel = api.velocity.subscribe((v) => (velocityRef.current = v));
    const unsubPos = api.position.subscribe((p) => {
      positionRef.current = p;
      updateBallPosition(p, velocityRef.current);
    });
    return () => {
      unsubVel();
      unsubPos();
    };
  }, [api, updateBallPosition]);

  // Handle pitch throw
  useEffect(() => {
    if (pitchInProgress && currentPitch) {
      setIsVisible(true);
      
      // Reset ball position to pitcher's hand
      api.position.set(0, 1.8, 0);
      
      // Calculate pitch trajectory based on type
      const pitchVelocities = {
        fastball: { x: 0, y: 0, z: 35 },
        curveball: { x: 0, y: 5, z: 28 },
        slider: { x: 5, y: 2, z: 30 }
      };
      
      const velocity = pitchVelocities[currentPitch];
      
      setTimeout(() => {
        api.velocity.set(velocity.x, velocity.y, velocity.z);
        
        // Add spin for breaking balls
        if (currentPitch === 'curveball') {
          api.angularVelocity.set(20, 0, 0);
        } else if (currentPitch === 'slider') {
          api.angularVelocity.set(0, 15, 10);
        }
      }, 100);
    }
  }, [pitchInProgress, currentPitch, api]);

  // Handle bat contact
  useEffect(() => {
    if (batContact && ballInPlay) {
      // Apply hit velocity based on swing timing
      const hitPower = Math.random() * 20 + 25;
      const launchAngle = Math.random() * 30 + 15;
      const direction = (Math.random() - 0.5) * 60;
      
      const vx = hitPower * Math.sin(direction * Math.PI / 180);
      const vy = hitPower * Math.sin(launchAngle * Math.PI / 180);
      const vz = -hitPower * Math.cos(direction * Math.PI / 180);
      
      api.velocity.set(vx, vy, vz);
      api.angularVelocity.set(
        Math.random() * 20 - 10,
        Math.random() * 20 - 10,
        Math.random() * 20 - 10
      );
    }
  }, [batContact, ballInPlay, api]);

  const handleCollision = (event) => {
    const pos = positionRef.current;
    
    // Check if ball hit ground
    if (pos[1] < 0.5 && ballInPlay) {
      // Determine zone based on position
      const distance = Math.sqrt(pos[0] ** 2 + pos[2] ** 2);
      
      if (distance > 80) {
        ballLanded('homerun');
      } else if (Math.abs(pos[0]) > Math.abs(pos[2]) * 1.5) {
        ballLanded('foul');
      } else {
        const hitTypes = ['single', 'double', 'triple'];
        const hitIndex = Math.min(Math.floor(distance / 30), 2);
        ballLanded(hitTypes[hitIndex]);
      }
    }
  };

  // Check for strike zone
  useFrame(() => {
    if (pitchInProgress && !batContact) {
      const pos = positionRef.current;
      
      // Ball reached home plate area
      if (pos[2] > 18 && pos[2] < 22) {
        const inStrikeZone = 
          pos[0] > -0.5 && pos[0] < 0.5 &&
          pos[1] > 0.8 && pos[1] < 2.2;
        
        if (pos[2] > 21) {
          completePitch(inStrikeZone ? 'strike' : 'ball');
          // Reset ball
          api.position.set(0, 1.8, 0);
          api.velocity.set(0, 0, 0);
        }
      }
    }
  });

  // Reset ball when game phase changes
  useEffect(() => {
    if (gamePhase === 'pitching') {
      api.position.set(0, 1.8, 0);
      api.velocity.set(0, 0, 0);
      api.angularVelocity.set(0, 0, 0);
      setIsVisible(true);
    }
  }, [gamePhase, api]);

  if (!isVisible) return null;

  return (
    <mesh ref={ref} castShadow>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshStandardMaterial color="#ffffff" roughness={0.4} />
      {/* Baseball seams (simplified) */}
      <mesh>
        <torusGeometry args={[0.12, 0.01, 8, 16]} />
        <meshStandardMaterial color="#cc0000" />
      </mesh>
    </mesh>
  );
}
