import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
export default function Hero3D({ still }) {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]} frameloop={still ? 'demand' : 'always'} aria-hidden="true">
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 2, 2]} intensity={2} color="#38bdf8" />
      <directionalLight position={[-3, -2, -1]} intensity={1.4} color="#8b5cf6" />
      <Float speed={still ? 0 : 1.6} rotationIntensity={still ? 0 : 0.8} floatIntensity={still ? 0 : 1.2}>
        <Sphere args={[1.5, 64, 64]}>
          <MeshDistortMaterial color="#2563eb" distort={still ? 0.2 : 0.4} speed={still ? 0 : 1.8} roughness={0.2} metalness={0.8} />
        </Sphere>
      </Float>
    </Canvas>
  );
}
