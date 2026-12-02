import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

// Custom GLSL Volumetric Obsidian-Crimson Atmospheric Backdrop
const NebulaShaderPlane: React.FC<{ scrollRef: React.MutableRefObject<number> }> = ({ scrollRef }) => {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uColorBg: { value: new THREE.Color('#09090B') },
      uColorCrimson: { value: new THREE.Color('#DC2626') },
      uColorDeep: { value: new THREE.Color('#450A0A') },
    }),
    []
  );

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      matRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uScroll.value,
        scrollRef.current,
        0.05
      );
    }
  });

  return (
    <mesh position={[0, 0, -14]} scale={[42, 26, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        depthWrite={false}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform float uScroll;
          uniform vec3 uColorBg;
          uniform vec3 uColorCrimson;
          uniform vec3 uColorDeep;
          varying vec2 vUv;

          // Simple smooth value noise
          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }
          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            float a = hash(i);
            float b = hash(i + vec2(1.0, 0.0));
            float c = hash(i + vec2(0.0, 1.0));
            float d = hash(i + vec2(1.0, 1.0));
            return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
          }

          void main() {
            vec2 uv = vUv;
            float n = noise(uv * 3.2 + vec2(uTime * 0.06, uScroll * 1.4));
            float n2 = noise(uv * 6.5 - vec2(uTime * 0.04, uScroll * 0.9));
            float fog = smoothstep(0.25, 0.95, n * 0.65 + n2 * 0.35);

            // Radial focal glow shifting gently with scroll
            vec2 center = vec2(0.5 + sin(uScroll * 6.2831) * 0.16, 0.52 - uScroll * 0.1);
            float dist = length(uv - center);
            float vignette = smoothstep(0.85, 0.1, dist);

            vec3 col = mix(uColorBg, uColorDeep, fog * vignette * 0.55);
            col += uColorCrimson * pow(vignette, 2.8) * fog * 0.16;

            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
};

// Heroic Sculptural Astrolabe / Monolith Core
const ObsidianCore: React.FC<{
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  isCompact: boolean;
}> = ({ scrollRef, mouseRef, isCompact }) => {
  const groupRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const s = scrollRef.current;

    if (groupRef.current) {
      // Chapter-aware choreography: shifts X/Y/Z smoothly across the 6 chapters
      const targetX = isCompact
        ? 0
        : Math.sin(s * Math.PI * 2.2) * 2.1 + mouseRef.current.x * 0.35;
      const targetY = Math.cos(s * Math.PI * 1.5) * 0.45 + mouseRef.current.y * 0.25;
      // Recedes slightly during Chapter 04 (Creations, ~0.5-0.7) so project reels dominate
      const creationsDip = Math.exp(-Math.pow((s - 0.58) / 0.16, 2)) * 2.4;
      const targetZ = -1.2 - creationsDip;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.04);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.04);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.04);

      const targetScale = isCompact ? 0.72 : 1.0 + Math.sin(s * Math.PI) * 0.12;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.05)
      );
    }

    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.14 + s * 1.6;
      outerRef.current.rotation.y = t * 0.18 + s * 2.2;
    }

    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.22;
      innerRef.current.rotation.y = -t * 0.26 + s * 1.2;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.32;
      ring1Ref.current.rotation.x = Math.PI / 4 + Math.sin(t * 0.25) * 0.25 + s * 0.8;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.28;
      ring2Ref.current.rotation.y = Math.cos(t * 0.3) * 0.35 + s * 0.6;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = Math.PI / 2 + Math.sin(s * Math.PI) * 0.5;
      ring3Ref.current.rotation.z = t * 0.18;
    }
  });

  return (
    <group ref={groupRef} position={[1.4, 0, -1.2]}>
      {/* Outer Crimson Wireframe Icosahedron */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial color="#DC2626" wireframe transparent opacity={0.28} />
      </mesh>

      {/* Inner Metallic Obsidian Octahedron */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.98, 0]} />
        <meshStandardMaterial
          color="#141418"
          emissive="#7F1D1D"
          emissiveIntensity={0.55}
          roughness={0.2}
          metalness={0.9}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Inner Crimson Singularity */}
      <mesh>
        <sphereGeometry args={[0.26, 20, 20]} />
        <meshBasicMaterial color="#EF4444" transparent opacity={0.85} />
      </mesh>

      {/* Orbital Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.15, 0.012, 12, 96]} />
        <meshBasicMaterial color="#DC2626" transparent opacity={0.55} />
      </mesh>

      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.55, 0.009, 12, 96]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.22} />
      </mesh>

      <mesh ref={ring3Ref}>
        <torusGeometry args={[2.95, 0.008, 12, 96]} />
        <meshBasicMaterial color="#EF4444" transparent opacity={0.32} />
      </mesh>
    </group>
  );
};

// Floating Crimson & Bone-White Ember Particles
const EmberParticles: React.FC<{ count: number; scrollRef: React.MutableRefObject<number> }> = ({
  count,
  scrollRef,
}) => {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const crimson = new THREE.Color('#DC2626');
    const white = new THREE.Color('#E4E4E7');

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution
      const h1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      const h2 = Math.sin(i * 93.9898 + 67.345) * 24634.6345;
      const h3 = Math.sin(i * 45.164 + 12.871) * 19534.1234;
      const r1 = h1 - Math.floor(h1);
      const r2 = h2 - Math.floor(h2);
      const r3 = h3 - Math.floor(h3);

      pos[i * 3] = (r1 - 0.5) * 22;
      pos[i * 3 + 1] = (r2 - 0.5) * 16;
      pos[i * 3 + 2] = (r3 - 0.5) * 16 - 2;

      const c = i % 3 === 0 ? crimson : white;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.025 + scrollRef.current * 0.5;
    pointsRef.current.rotation.x = Math.sin(t * 0.04) * 0.06;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

// Perspective Grid Horizon (Subtle Architectural Floor)
const ObsidianGridFloor: React.FC<{ scrollRef: React.MutableRefObject<number> }> = ({ scrollRef }) => {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.z = ((state.clock.getElapsedTime() * 0.4 + scrollRef.current * 8) % 2);
    }
  });

  return (
    <group position={[0, -3.2, 0]}>
      <gridHelper ref={gridRef} args={[48, 36, '#7F1D1D', '#18181B']} />
    </group>
  );
};

// Scroll-driven Camera Rig
const CameraRig: React.FC<{
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  isCompact: boolean;
}> = ({ scrollRef, mouseRef, isCompact }) => {
  useFrame((state) => {
    const s = scrollRef.current;
    const mx = isCompact ? 0 : mouseRef.current.x * 0.45;
    const my = isCompact ? 0 : mouseRef.current.y * 0.3;

    const targetX = mx + Math.sin(s * Math.PI) * 0.4;
    const targetY = my - s * 0.4;
    const targetZ = (isCompact ? 7.2 : 6.0) - Math.sin(s * Math.PI) * 0.7;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.04);
    state.camera.lookAt(0, 0, -1);
  });

  return null;
};

export const CinematicStage3D: React.FC = () => {
  const scrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [webglOk] = useState(() => (typeof window !== 'undefined' ? checkWebGLSupport() : true));
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener('change', onMotionChange);

    const checkSize = () => setIsCompact(window.innerWidth < 768);
    window.addEventListener('resize', checkSize, { passive: true });

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      motionQuery.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', checkSize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  if (!webglOk || reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[#09090B]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(220,38,38,0.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_75%,rgba(127,29,29,0.12),transparent_50%)]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    >
      <Canvas
        dpr={[1, isCompact ? 1.2 : 1.5]}
        camera={{ position: [0, 0, isCompact ? 7.2 : 6.0], fov: 46 }}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      >
        <color attach="background" args={['#09090B']} />
        <fog attach="fog" args={['#09090B', 7, 22]} />

        <ambientLight intensity={0.45} />
        <pointLight position={[5, 4, 4]} intensity={2.4} color="#DC2626" />
        <pointLight position={[-5, -3, 2]} intensity={1.2} color="#FFFFFF" />

        <CameraRig scrollRef={scrollRef} mouseRef={mouseRef} isCompact={isCompact} />
        <NebulaShaderPlane scrollRef={scrollRef} />
        <ObsidianCore scrollRef={scrollRef} mouseRef={mouseRef} isCompact={isCompact} />
        <EmberParticles count={isCompact ? 180 : 480} scrollRef={scrollRef} />
        {!isCompact && <ObsidianGridFloor scrollRef={scrollRef} />}
      </Canvas>

      {/* Subtle film grain & vignette over WebGL */}
      <div className="absolute inset-0 film-grain opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(9,9,11,0.72)_100%)]" />
    </div>
  );
};
