import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, MeshDistortMaterial, Sphere, Float } from '@react-three/drei';
import Tilt from 'react-parallax-tilt';

export default function App() {
  return (
    <div style={{ background: '#070b19', color: 'white', minHeight: '100vh', fontFamily: 'system-ui, sans-serif', overflowX: 'hidden' }}>
      
      {/* 1. Hero Section + Code-Generated 3D Liquid Sphere */}
      <div style={{ position: 'relative', height: '85vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* 3D Canvas Background */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[3, 2, 1]} intensity={2} color="#38bdf8" />
            <directionalLight position={[-3, -2, -1]} intensity={1.5} color="#c084fc" />
            
            <Float speed={2.5} rotationIntensity={1.5} floatIntensity={2}>
              <Sphere args={[1.4, 100, 100]}>
                <MeshDistortMaterial
                  color="#4f46e5"
                  attach="material"
                  distort={0.45} // දියරයක් වගේ ඇදෙන ප්‍රමාණය
                  speed={2.5}    // චලනය වෙන වේගය
                  roughness={0.15}
                  metalness={0.8}
                />
              </Sphere>
            </Float>

            <OrbitControls enableZoom={false} />
          </Canvas>
        </div>

        {/* Hero Text (3D Object එකට උඩින් පේන විදිහට) */}
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', pointerEvents: 'none', padding: '0 20px' }}>
          <span style={{ background: 'rgba(99, 102, 241, 0.2)', border: '1px solid #6366f1', padding: '6px 16px', borderRadius: '20px', fontSize: '14px', color: '#a5b4fc' }}>
            Welcome to my 3D Portfolio
          </span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: '800', margin: '16px 0 8px', background: 'linear-gradient(to right, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Hi, I'm Your Name
          </h1>
          <p style={{ color: '#cbd5e1', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto' }}>
            Full-Stack Developer & Creative Designer crafting modern web experiences.
          </p>
        </div>
      </div>

      {/* 2. 3D Tilt Project Cards Section */}
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px 80px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '40px' }}>Featured Projects</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px' }}>
          
          {/* Card 1 */}
          <Tilt glareEnable={true} glareMaxOpacity={0.25} glareColor="#38bdf8" scale={1.04} tiltMaxAngleX={12} tiltMaxAngleY={12}>
            <div style={{ background: 'rgba(30, 41, 59, 0.6)', backdropFilter: 'blur(10px)', padding: '28px', borderRadius: '18px', border: '1px solid rgba(255, 255, 255, 0.1)', height: '100%' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #38bdf8, #4f46e5)', marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.3rem', marginBottom: '10px' }}>E-Commerce Platform</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.5' }}>
                React, Node.js සහ Stripe පාවිච්චි කරලා හදපු සම්පූර්ණ online shopping වෙබ් අඩවියක්.
              </p>
            </div>
          </Tilt>

          {/* Card 2 */}
          <Tilt glareEnable={true} glareMaxOpacity={0.25} glareColor="#c084fc" scale={1.04} tiltMaxAngleX={12} tiltMaxAngleY={12}>
            <div style={{ background: 'rgba(30, 41, 59, 0.6)', backdropFilter: 'blur(10px)', padding: '28px', borderRadius: '18px', border: '1px solid rgba(255, 255, 255, 0.1)', height: '100%' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #c084fc, #ec4899)', marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.3rem', marginBottom: '10px' }}>AI Chat Application</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.5' }}>
                Real-time messaging සහ AI integration තියෙන modern chat app එකක්.
              </p>
            </div>
          </Tilt>

          {/* Card 3 */}
          <Tilt glareEnable={true} glareMaxOpacity={0.25} glareColor="#34d399" scale={1.04} tiltMaxAngleX={12} tiltMaxAngleY={12}>
            <div style={{ background: 'rgba(30, 41, 59, 0.6)', backdropFilter: 'blur(10px)', padding: '28px', borderRadius: '18px', border: '1px solid rgba(255, 255, 255, 0.1)', height: '100%' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #34d399, #059669)', marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.3rem', marginBottom: '10px' }}>3D Portfolio Website</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.5' }}>
                Three.js සහ React Three Fiber පාවිච්චි කරලා නිර්මාණය කරපු interactive portfolio එක.
              </p>
            </div>
          </Tilt>

        </div>
      </div>
    </div>
  );
}