import { Suspense, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
} from '@react-three/drei';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './ArcaneCube.css';

export type ArcaneCubeProps = {
  className?: string;
  autoRotate?: boolean;
  interactive?: boolean;
  showLabel?: boolean;
};

function ShinyMetal({
  color,
  metalness = 0.95,
  roughness = 0.1,
  clearcoat = 1,
  clearcoatRoughness = 0.06,
  emissive = '#000000',
  emissiveIntensity = 0,
}: {
  color: string;
  metalness?: number;
  roughness?: number;
  clearcoat?: number;
  clearcoatRoughness?: number;
  emissive?: string;
  emissiveIntensity?: number;
}) {
  return (
    <meshPhysicalMaterial
      color={color}
      metalness={metalness}
      roughness={roughness}
      clearcoat={clearcoat}
      clearcoatRoughness={clearcoatRoughness}
      envMapIntensity={1.65}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
    />
  );
}

function Beam({
  position,
  rotation,
  length,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  length: number;
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={[length, 0.145, 0.145]} />
      <ShinyMetal color="#0c0c0e" metalness={0.92} roughness={0.11} />
    </mesh>
  );
}

function CubeFrame() {
  const s = 1.28;
  const bars: ReactNode[] = [];
  for (const y of [-s, s]) {
    for (const z of [-s, s]) {
      bars.push(
        <Beam key={`x-${y}-${z}`} position={[0, y, z]} rotation={[0, 0, 0]} length={s * 2} />
      );
    }
  }
  for (const x of [-s, s]) {
    for (const z of [-s, s]) {
      bars.push(
        <Beam
          key={`y-${x}-${z}`}
          position={[x, 0, z]}
          rotation={[0, 0, Math.PI / 2]}
          length={s * 2}
        />
      );
    }
  }
  for (const x of [-s, s]) {
    for (const y of [-s, s]) {
      bars.push(
        <Beam
          key={`z-${x}-${y}`}
          position={[x, y, 0]}
          rotation={[0, Math.PI / 2, 0]}
          length={s * 2}
        />
      );
    }
  }
  return <group>{bars}</group>;
}

function FaceRims() {
  const rotations: [number, number, number][] = [
    [0, 0, 0],
    [Math.PI / 2, 0, 0],
    [0, Math.PI / 2, 0],
  ];
  return (
    <group>
      {rotations.map((rotation, i) => (
        <group key={i} rotation={rotation}>
          <mesh position={[0, 0, 1.285]} castShadow receiveShadow>
            <torusGeometry args={[0.94, 0.105, 18, 96]} />
            <ShinyMetal color="#131316" metalness={0.94} roughness={0.12} />
          </mesh>
          <mesh position={[0, 0, 1.298]}>
            <torusGeometry args={[0.82, 0.022, 10, 96]} />
            <ShinyMetal
              color="#d8b25c"
              metalness={1}
              roughness={0.07}
              emissive="#96763a"
              emissiveIntensity={0.2}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CornerStuds() {
  const points: [number, number, number][] = [];
  for (const x of [-1.26, 1.26]) {
    for (const y of [-1.26, 1.26]) {
      for (const z of [-1.26, 1.26]) {
        points.push([x, y, z]);
      }
    }
  }
  return (
    <group>
      {points.map((p, i) => (
        <mesh key={i} position={p} castShadow>
          <dodecahedronGeometry args={[0.195, 0]} />
          <ShinyMetal
            color="#c6a45b"
            metalness={0.98}
            roughness={0.08}
            emissive="#6f521e"
            emissiveIntensity={0.12}
          />
        </mesh>
      ))}
    </group>
  );
}

function InnerMechanism({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  const c = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!animate) return;
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.08;
    }
    if (a.current) a.current.rotation.z += delta * 0.24;
    if (b.current) b.current.rotation.x -= delta * 0.19;
    if (c.current) c.current.rotation.y += delta * 0.16;
  });

  return (
    <group ref={group}>
      <mesh ref={a} castShadow>
        <torusGeometry args={[0.76, 0.078, 16, 96]} />
        <ShinyMetal
          color="#c6a45b"
          metalness={1}
          roughness={0.07}
          emissive="#7a581c"
          emissiveIntensity={0.22}
        />
      </mesh>
      <mesh ref={b} rotation={[Math.PI / 2, 0.35, 0]} castShadow>
        <torusGeometry args={[0.69, 0.068, 16, 96]} />
        <ShinyMetal color="#e8d9b5" metalness={1} roughness={0.06} />
      </mesh>
      <mesh ref={c} rotation={[0.6, Math.PI / 2, 0.2]} castShadow>
        <torusGeometry args={[0.61, 0.058, 16, 96]} />
        <ShinyMetal color="#96763a" metalness={0.98} roughness={0.09} />
      </mesh>
      <mesh castShadow>
        <icosahedronGeometry args={[0.39, 2]} />
        <meshPhysicalMaterial
          color="#c6a45b"
          metalness={0.85}
          roughness={0.06}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={1.8}
          emissive="#9c6e21"
          emissiveIntensity={0.42}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.14, 32, 32]} />
        <meshBasicMaterial color="#ffe5a3" />
      </mesh>
    </group>
  );
}

function ArcaneCubeModel({
  autoRotate,
  prefersReducedMotion,
}: {
  autoRotate: boolean;
  prefersReducedMotion: boolean;
}) {
  const root = useRef<THREE.Group>(null);
  const shouldRotate = autoRotate && !prefersReducedMotion;

  useFrame((state, delta) => {
    if (!root.current || !shouldRotate) return;
    root.current.rotation.y += delta * 0.18;
    root.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.09;
    root.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.055;
  });

  const strutPositions: [number, number, number][] = [
    [0.75, 0.75, 0.75],
    [-0.75, 0.75, 0.75],
    [0.75, -0.75, 0.75],
    [0.75, 0.75, -0.75],
  ];

  return (
    <Float
      speed={prefersReducedMotion ? 0 : 1.1}
      rotationIntensity={prefersReducedMotion ? 0 : 0.08}
      floatIntensity={prefersReducedMotion ? 0 : 0.12}
    >
      <group ref={root} scale={0.96} position={[0, 0.14, 0]}>
        <CubeFrame />
        <FaceRims />
        <CornerStuds />
        <InnerMechanism animate={!prefersReducedMotion} />
        {strutPositions.map((p, i) => (
          <mesh key={i} position={p} rotation={[0.7, 0.7, 0.7]}>
            <boxGeometry args={[0.08, 0.08, 1.05]} />
            <ShinyMetal color="#c6a45b" metalness={0.96} roughness={0.09} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function ArcaneCube({
  className = '',
  autoRotate = true,
  interactive = true,
  showLabel = false,
}: ArcaneCubeProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className={`arcane-cube ${className}`.trim()}>
      <Canvas
        camera={{ position: [4.2, 2.95, 5.35], fov: 42 }}
        dpr={[1, 1.75]}
        shadows
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <Suspense fallback={null}>
          {/* Procedural studio reflections so glossy black & gold gleam cleanly */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={3.4}
              color="#fff4d6"
              position={[4, 5, 4]}
              scale={[6, 2.2, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.8}
              color="#e8d9b5"
              position={[-5, 2, 3]}
              scale={[5, 2.5, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={2.5}
              color="#c6a45b"
              position={[0, 6, -3]}
              scale={6}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.0}
              color="#96763a"
              position={[0, -4, 4]}
              scale={[8, 2, 1]}
              target={[0, 0, 0]}
            />
          </Environment>

          <ambientLight intensity={0.45} />
          <directionalLight
            position={[4, 6, 5]}
            intensity={2.2}
            color="#fff2d6"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <pointLight position={[-3, 1.5, -2]} intensity={20} color="#c6a45b" distance={9} />
          <pointLight position={[2.2, -1.5, 3]} intensity={10} color="#e8d9b5" distance={7} />

          <ArcaneCubeModel
            autoRotate={autoRotate}
            prefersReducedMotion={prefersReducedMotion}
          />
          <ContactShadows
            position={[0, -1.95, 0]}
            opacity={0.42}
            scale={5.4}
            blur={2.6}
            far={4}
          />
          {interactive && (
            <OrbitControls
              enablePan={false}
              enableZoom={false}
              minPolarAngle={Math.PI / 3.5}
              maxPolarAngle={Math.PI / 1.7}
              rotateSpeed={0.55}
            />
          )}
        </Suspense>
      </Canvas>
      {/* {showLabel && (
        <div className="arcane-cube__label">
          <span className="arcane-cube__eyebrow">TIFORGE 2.0</span>
          <span className="arcane-cube__title">ENGINEER A BETTER WORLD</span>
        </div>
      )} */}
    </div>
  );
}
