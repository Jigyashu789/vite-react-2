import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useRef } from 'react';

// Component for the rotating cylinder
const RotatingCylinder = () => {
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.rotation.x += 0.01;
    }
  });

  return (
    <mesh ref={meshRef} castShadow>
      <cylinderGeometry args={[1, 1, 2, 32]} />
      <meshStandardMaterial color="#468585" emissive="#1b3a4b" emissiveIntensity={0.5} />
    </mesh>
  );
};

// Component for lighting setup
const Lighting = () => (
  <>
    <ambientLight intensity={0.3} />
    <directionalLight position={[5, 5, 5]} intensity={1.2} color={0x9cDBa6} castShadow />
  </>
);

// Component for canvas and controls
const App = () => {
  return (
    <Canvas
      shadows
      camera={{ position: [3, 3, 5], fov: 60 }}
      style={{
        height: '100vh',
        width: '100vw',
      }}
    >
      <OrbitControls enableZoom enablePan enableRotate />
      <Lighting />
      <color attach="background" args={['#F0F0F0']} />
      <RotatingCylinder />
      <gridHelper args={[10, 10]} position={[0, -1, 0]} />
    </Canvas>
  );
};

export default App;


