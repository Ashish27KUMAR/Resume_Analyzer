import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';

const Starscape = () => {
  const ref = useRef();

  // Slowly rotate the stars and glitters
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 25;
      ref.current.rotation.y -= delta / 30;
    }
  });

  return (
    <group ref={ref}>
      {/* Background static stars */}
      <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      {/* Interactive moving glitter sparkles overlay */}
      <Sparkles count={150} scale={15} size={3} speed={0.2} opacity={0.3} color="#60a5fa" />
    </group>
  );
};

const Hero3D = () => {
  // You can control the overall brightness/opacity of the stars by changing the 'opacity' value in the style below!
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none', opacity: 0.2 }}>
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Starscape />
      </Canvas>
    </div>
  );
};

export default Hero3D;
