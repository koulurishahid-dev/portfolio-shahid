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

/**
 * Unique Custom GLSL Shader:
 * Domain-warped Obsidian Silk + Crimson Singularity Filaments + Anamorphic Horizon Seam.
 * Responds in real time to scroll depth and cursor coordinates.
 */
const SingularityBackdropShader: React.FC<{
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ scrollRef, mouseRef }) => {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uObsidian: { value: new THREE.Color('#09090B') },
      uDeepCrimson: { value: new THREE.Color('#450A0A') },
      uCrimson: { value: new THREE.Color('#DC2626') },
      uEmber: { value: new THREE.Color('#EF4444') },
    }),
    []
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    matRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uScroll.value,
      scrollRef.current,
      0.05
    );
    matRef.current.uniforms.uMouse.value.x = THREE.MathUtils.lerp(
      matRef.current.uniforms.uMouse.value.x,
      mouseRef.current.x,
      0.06
    );
    matRef.current.uniforms.uMouse.value.y = THREE.MathUtils.lerp(
      matRef.current.uniforms.uMouse.value.y,
      mouseRef.current.y,
      0.06
    );
  });

  return (
    <mesh position={[0, 0, -15]} scale={[46, 28, 1]}>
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
          uniform vec2 uMouse;
          uniform vec3 uObsidian;
          uniform vec3 uDeepCrimson;
          uniform vec3 uCrimson;
          uniform vec3 uEmber;
          varying vec2 vUv;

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

          float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
            for (int i = 0; i < 4; i++) {
              v += a * noise(p);
              p = rot * p * 2.02;
              a *= 0.5;
            }
            return v;
          }

          void main() {
            vec2 uv = vUv;
            vec2 centered = uv - 0.5;

            // Subtle gravitational lensing pull toward cursor
            vec2 mouseOffset = uMouse * 0.12;
            vec2 toMouse = centered - mouseOffset;
            float mouseDist = length(toMouse);
            vec2 warpedUv = uv + normalize(toMouse + 0.0001) * (0.018 / (mouseDist + 0.25));

            // Domain-warped flowing obsidian silk
            float t = uTime * 0.075;
            vec2 q = vec2(
              fbm(warpedUv * 2.6 + vec2(t, uScroll * 1.4)),
              fbm(warpedUv * 2.6 + vec2(5.2 - t * 0.7, uScroll * 0.9))
            );
            float f = fbm(warpedUv * 3.4 + q * 1.8 - vec2(0.0, t * 0.5));

            // Glowing crimson filaments along ridge contours
            float ridge = 1.0 - abs(f * 2.0 - 1.0);
            float filament = pow(clamp(ridge, 0.0, 1.0), 4.5);

            // Anamorphic horizontal light seam shifting with scroll
            float seamY = 0.52 - uScroll * 0.14 + sin(uTime * 0.35) * 0.015;
            float anamorphic = exp(-abs(uv.y - seamY) * 28.0) * (0.35 + 0.65 * (1.0 - abs(centered.x) * 1.6));

            // Cursor energy halo
            float cursorHalo = exp(-mouseDist * 4.2) * 0.22;

            vec3 col = uObsidian;
            col = mix(col, uDeepCrimson, smoothstep(0.25, 0.85, f) * 0.65);
            col += uCrimson * filament * 0.28;
            col += uEmber * clamp(anamorphic, 0.0, 1.0) * 0.14;
            col += uCrimson * cursorHalo;

            // Deep cinematic vignette
            float vig = smoothstep(0.95, 0.18, length(centered));
            col *= (0.45 + 0.55 * vig);

            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
};

/**
 * Unique Sculptural Centerpiece:
 * A twisted metallic obsidian Torus-Knot Monolith with a crimson wireframe cage,
 * orbital data rings, and orbiting obsidian glass shards.
 */
const KineticSculpture: React.FC<{
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  isCompact: boolean;
}> = ({ scrollRef, mouseRef, isCompact }) => {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const shardsRef = useRef<THREE.Group>(null);

  const shardTransforms = useMemo(() => {
    const count = isCompact ? 8 : 16;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const h1 = Math.sin(i * 19.31 + 3.17) * 43758.5453;
      const r1 = h1 - Math.floor(h1);
      const radius = 2.65 + r1 * 1.25;
      const y = (r1 - 0.5) * 2.2;
      return {
        position: [Math.cos(angle) * radius, y, Math.sin(angle) * radius] as [number, number, number],
        rotation: [r1 * Math.PI, angle, r1 * 1.4] as [number, number, number],
        scale: 0.09 + r1 * 0.11,
      };
    });
  }, [isCompact]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const s = scrollRef.current;

    if (groupRef.current) {
      const targetX = isCompact
        ? 0
        : Math.sin(s * Math.PI * 2.1) * 2.15 + mouseRef.current.x * 0.35;
      const targetY = Math.cos(s * Math.PI * 1.4) * 0.4 + mouseRef.current.y * 0.25;
      const creationsDip = Math.exp(-Math.pow((s - 0.58) / 0.16, 2)) * 2.5;
      const targetZ = -1.3 - creationsDip;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.04);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.04);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.04);

      const targetScale = isCompact ? 0.68 : 0.96 + Math.sin(s * Math.PI) * 0.1;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.05)
      );
    }

    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.16 + s * 2.0;
      knotRef.current.rotation.y = t * 0.22 + s * 2.6;
    }

    if (cageRef.current) {
      cageRef.current.rotation.x = t * 0.16 + s * 2.0;
      cageRef.current.rotation.y = t * 0.22 + s * 2.6;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.28;
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.25) * 0.2 + s * 0.9;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.22;
      ringBRef.current.rotation.y = Math.cos(t * 0.28) * 0.35 + s * 0.7;
    }

    if (shardsRef.current) {
      shardsRef.current.rotation.y = -t * 0.08 + s * 1.4;
      shardsRef.current.rotation.z = Math.sin(t * 0.12) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[1.4, 0, -1.3]}>
      {/* Metallic Obsidian Twisted Torus-Knot */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[0.92, 0.26, 140, 24, 2, 3]} />
        <meshStandardMaterial
          color="#141418"
          emissive="#7F1D1D"
          emissiveIntensity={0.45}
          roughness={0.14}
          metalness={0.95}
        />
      </mesh>

      {/* Crimson Wireframe Aura Cage */}
      <mesh ref={cageRef} scale={1.035}>
        <torusKnotGeometry args={[0.92, 0.26, 72, 12, 2, 3]} />
        <meshBasicMaterial color="#DC2626" wireframe transparent opacity={0.28} />
      </mesh>

      {/* Segmented Orbital Rings */}
      <mesh ref={ringARef}>
        <torusGeometry args={[2.15, 0.011, 12, 96]} />
        <meshBasicMaterial color="#EF4444" transparent opacity={0.5} />
      </mesh>

      <mesh ref={ringBRef}>
        <torusGeometry args={[2.55, 0.008, 12, 96]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.22} />
      </mesh>

      {/* Orbiting Obsidian Glass Shards */}
      <group ref={shardsRef}>
        {shardTransforms.map((shard, idx) => (
          <mesh
            key={idx}
            position={shard.position}
            rotation={shard.rotation}
            scale={[shard.scale * 0.45, shard.scale * 1.9, shard.scale * 0.18]}
          >
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#DC2626' : '#18181B'}
              emissive={idx % 3 === 0 ? '#991B1B' : '#27272A'}
              emissiveIntensity={0.5}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/**
 * Dual-Depth Ember Particle Field
 */
const DepthEmberField: React.FC<{
  count: number;
  scrollRef: React.MutableRefObject<number>;
}> = ({ count, scrollRef }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const crimson = new THREE.Color('#DC2626');
    const ember = new THREE.Color('#EF4444');
    const bone = new THREE.Color('#E4E4E7');

    for (let i = 0; i < count; i++) {
      const h1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      const h2 = Math.sin(i * 93.9898 + 67.345) * 24634.6345;
      const h3 = Math.sin(i * 45.164 + 12.871) * 19534.1234;
      const r1 = h1 - Math.floor(h1);
      const r2 = h2 - Math.floor(h2);
      const r3 = h3 - Math.floor(h3);

      pos[i * 3] = (r1 - 0.5) * 24;
      pos[i * 3 + 1] = (r2 - 0.5) * 18;
      pos[i * 3 + 2] = (r3 - 0.5) * 16 - 2;

      const c = i % 4 === 0 ? crimson : i % 7 === 0 ? ember : bone;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.02 + scrollRef.current * 0.45;
    pointsRef.current.rotation.x = Math.sin(t * 0.035) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.042}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

/**
 * Cursor-Tracking Dynamic Spotlight + Scroll Camera Rig
 */
const CameraAndLightRig: React.FC<{
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  isCompact: boolean;
}> = ({ scrollRef, mouseRef, isCompact }) => {
  const cursorLightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const s = scrollRef.current;
    const mx = isCompact ? 0 : mouseRef.current.x * 0.45;
    const my = isCompact ? 0 : mouseRef.current.y * 0.3;

    const targetX = mx + Math.sin(s * Math.PI) * 0.35;
    const targetY = my - s * 0.35;
    const targetZ = (isCompact ? 7.4 : 6.1) - Math.sin(s * Math.PI) * 0.65;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.04);
    state.camera.lookAt(0, 0, -1);

    if (cursorLightRef.current && !isCompact) {
      cursorLightRef.current.position.x = THREE.MathUtils.lerp(
        cursorLightRef.current.position.x,
        mouseRef.current.x * 5.0,
        0.08
      );
      cursorLightRef.current.position.y = THREE.MathUtils.lerp(
        cursorLightRef.current.position.y,
        mouseRef.current.y * 3.5,
        0.08
      );
    }
  });

  return (
    <pointLight
      ref={cursorLightRef}
      position={[2, 2, 3.5]}
      intensity={3.2}
      distance={16}
      color="#EF4444"
    />
  );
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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(220,38,38,0.16),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_75%,rgba(127,29,29,0.14),transparent_50%)]" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={[1, isCompact ? 1.2 : 1.5]}
        camera={{ position: [0, 0, isCompact ? 7.4 : 6.1], fov: 46 }}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      >
        <color attach="background" args={['#09090B']} />
        <fog attach="fog" args={['#09090B', 8, 22]} />

        <ambientLight intensity={0.4} />
        <pointLight position={[-6, -4, 2]} intensity={1.4} color="#FFFFFF" />
        <pointLight position={[0, 6, -4]} intensity={1.8} color="#DC2626" />

        <CameraAndLightRig scrollRef={scrollRef} mouseRef={mouseRef} isCompact={isCompact} />
        <SingularityBackdropShader scrollRef={scrollRef} mouseRef={mouseRef} />
        <KineticSculpture scrollRef={scrollRef} mouseRef={mouseRef} isCompact={isCompact} />
        <DepthEmberField count={isCompact ? 180 : 480} scrollRef={scrollRef} />
      </Canvas>

      {/* Subtle anamorphic film grain & edge vignette */}
      <div className="absolute inset-0 film-grain opacity-75" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_42%,rgba(9,9,11,0.75)_100%)]" />
    </div>
  );
};
