import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function PortalCore({ isTransitioning, reducedMotion, particleCount, pointerRef }) {
  const portalGroup = useRef(null);
  const outerRing = useRef(null);
  const midRing = useRef(null);
  const innerRing = useRef(null);
  const shardsGroup = useRef(null);
  const particlesRef = useRef(null);
  const { camera } = useThree();

  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.4 + Math.random() * 8.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      arr[i * 3] = Math.cos(theta) * Math.cos(phi) * radius;
      arr[i * 3 + 1] = Math.sin(phi) * radius * 0.72;
      arr[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * radius - 2.5;
    }
    return arr;
  }, [particleCount]);

  const floatingShards = useMemo(
    () => [
      { pos: [-3.1, 1.35, -1.2], scale: 0.24, speed: 0.55 },
      { pos: [3.2, -1.1, -1.5], scale: 0.28, speed: 0.48 },
      { pos: [-2.4, -1.6, -0.6], scale: 0.19, speed: 0.65 },
      { pos: [2.5, 1.65, -0.9], scale: 0.22, speed: 0.52 },
      { pos: [0.2, 2.4, -2.1], scale: 0.16, speed: 0.6 },
      { pos: [-0.4, -2.35, -1.8], scale: 0.18, speed: 0.5 },
    ],
    []
  );

  useFrame((state, delta) => {
    if (typeof document !== 'undefined' && document.hidden) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const speedMult = isTransitioning ? 3.2 : 1;

    if (!reducedMotion) {
      if (outerRing.current) {
        outerRing.current.rotation.z += dt * 0.22 * speedMult;
        outerRing.current.rotation.x = Math.sin(t * 0.35) * 0.12;
      }
      if (midRing.current) {
        midRing.current.rotation.z -= dt * 0.34 * speedMult;
        midRing.current.rotation.y = Math.cos(t * 0.4) * 0.15;
      }
      if (innerRing.current) {
        innerRing.current.rotation.z += dt * 0.52 * speedMult;
      }
      if (shardsGroup.current) {
        shardsGroup.current.rotation.y += dt * 0.09;
        shardsGroup.current.children.forEach((child, idx) => {
          child.rotation.x += dt * 0.45;
          child.rotation.y += dt * 0.35;
          child.position.y += Math.sin(t * 1.1 + idx) * 0.0018;
        });
      }
      if (particlesRef.current) {
        particlesRef.current.rotation.z += dt * 0.04 * speedMult;
      }
    }

    // Mouse-based subtle parallax & portal zoom-in transition
    const targetX = isTransitioning ? 0 : pointerRef.current.x * 0.42;
    const targetY = isTransitioning ? 0 : pointerRef.current.y * 0.28;
    const targetZ = isTransitioning ? 0.85 : 6.4;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, dt * 3.2);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, dt * 3.2);
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      targetZ,
      dt * (isTransitioning ? 2.8 : 2.5)
    );
    camera.lookAt(0, 0, 0);

    if (portalGroup.current && isTransitioning) {
      const nextScale = THREE.MathUtils.lerp(portalGroup.current.scale.x, 1.35, dt * 2.4);
      portalGroup.current.scale.setScalar(nextScale);
    }
  });

  return (
    <>
      <color attach="background" args={['#07080C']} />
      <fog attach="fog" args={['#07080C', 5.5, 16]} />

      <ambientLight intensity={0.45} />
      <pointLight position={[0, 0, 3.5]} intensity={2.4} color="#398BFF" distance={14} />
      <pointLight position={[-4, 3, 2]} intensity={1.6} color="#8657F5" distance={14} />
      <pointLight position={[4, -2, 2]} intensity={1.1} color="#C7CBD5" distance={12} />

      <group ref={portalGroup}>
        {/* Outer Metallic Portal Ring */}
        <mesh ref={outerRing}>
          <torusGeometry args={[2.18, 0.055, 24, 120]} />
          <meshStandardMaterial
            color="#C7CBD5"
            metalness={0.9}
            roughness={0.22}
            emissive="#1b2640"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Mid Electric Blue Ring */}
        <mesh ref={midRing}>
          <torusGeometry args={[1.86, 0.032, 20, 100]} />
          <meshStandardMaterial
            color="#398BFF"
            metalness={0.75}
            roughness={0.2}
            emissive="#398BFF"
            emissiveIntensity={0.85}
          />
        </mesh>

        {/* Inner Cosmic Violet Ring */}
        <mesh ref={innerRing}>
          <torusGeometry args={[1.54, 0.022, 16, 90]} />
          <meshStandardMaterial
            color="#8657F5"
            metalness={0.7}
            roughness={0.24}
            emissive="#8657F5"
            emissiveIntensity={0.95}
          />
        </mesh>

        {/* Subtle Portal Core Halo */}
        <mesh position={[0, 0, -0.1]}>
          <ringGeometry args={[1.1, 1.52, 64]} />
          <meshBasicMaterial
            color="#398BFF"
            transparent
            opacity={0.09}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Floating Metallic Elements */}
      <group ref={shardsGroup}>
        {floatingShards.map((shard, index) => (
          <mesh key={index} position={shard.pos} scale={shard.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? '#C7CBD5' : '#8657F5'}
              metalness={0.88}
              roughness={0.2}
              emissive={index % 2 === 0 ? '#11131B' : '#398BFF'}
              emissiveIntensity={0.25}
            />
          </mesh>
        ))}
      </group>

      {/* Cosmic Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#C7CBD5"
          size={0.032}
          transparent
          opacity={0.72}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function PortalScene({
  supportsWebGL,
  reducedMotion,
  particleCount,
  isTransitioning,
}) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  if (!supportsWebGL) {
    return (
      <div className="portal-fallback" aria-hidden="true">
        <div className="portal-fallback-ring" />
      </div>
    );
  }

  return (
    <>
      <div className="portal-canvas-wrap" aria-hidden="true">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.4], fov: 46 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <PortalCore
            isTransitioning={isTransitioning}
            reducedMotion={reducedMotion}
            particleCount={particleCount}
            pointerRef={pointerRef}
          />
        </Canvas>
      </div>
      <div className="portal-vignette" aria-hidden="true" />
    </>
  );
}

