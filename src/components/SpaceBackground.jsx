import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

// ─── Mouse parallax nebula blobs ─────────────────────────────────
function NebulaBlob({ position, color, scale }) {
  const meshRef = useRef();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handle = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handle, { passive: true });
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    // Slow drift
    meshRef.current.position.x +=
      (position[0] + mouse.x * 1.5 - meshRef.current.position.x) * 0.02;
    meshRef.current.position.y +=
      (position[1] + mouse.y * 1.0 - meshRef.current.position.y) * 0.02;
    meshRef.current.rotation.z += delta * 0.05;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.06}
        emissive={color}
        emissiveIntensity={0.8}
        roughness={1}
        metalness={0}
      />
    </mesh>
  );
}

// ─── Rotating wireframe planet near hero ─────────────────────────
function Planet({ scrollY }) {
  const meshRef = useRef();

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.15;
    meshRef.current.rotation.x += delta * 0.05;
    // Scroll parallax — drift up as user scrolls
    const targetY = 1.2 - scrollY * 0.003;
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.05;
  });

  return (
    <group>
      <mesh ref={meshRef} position={[3.5, 1.2, -3]}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshStandardMaterial
          color="#8B5CF6"
          wireframe
          transparent
          opacity={0.35}
          emissive="#8B5CF6"
          emissiveIntensity={0.5}
        />
      </mesh>
      {/* Glow core */}
      <mesh position={[3.5, 1.2, -3.2]}>
        <sphereGeometry args={[1.0, 16, 16]} />
        <meshStandardMaterial
          color="#8B5CF6"
          transparent
          opacity={0.04}
          emissive="#8B5CF6"
          emissiveIntensity={1}
        />
      </mesh>
    </group>
  );
}

// ─── Floating particles (custom instanced) ────────────────────────
function FloatingParticles({ count }) {
  const mesh = useRef();

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
      spd[i] = Math.random() * 0.3 + 0.05;
    }
    return { positions: pos, speeds: spd };
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    // Drift particles slowly upward, wrap around
    const positions = mesh.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] += speeds[i] * 0.005;
      if (positions[i * 3 + 1] > 20) positions[i * 3 + 1] = -20;
    }
    mesh.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#22D3EE"
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  );
}

// ─── Camera slow drift (atmosphere) ──────────────────────────────
function CameraRig({ scrollY }) {
  const { camera } = useThree();

  useFrame(() => {
    const targetZ = 5 + scrollY * 0.004;
    camera.position.z += (targetZ - camera.position.z) * 0.03;
  });

  return null;
}

// ─── Pause when tab hidden ────────────────────────────────────────
function PauseOnHidden() {
  const { gl } = useThree();
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) gl.setAnimationLoop(null);
      else gl.setAnimationLoop((time) => gl.render());
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, [gl]);
  return null;
}

// ─── Main exported component ──────────────────────────────────────
export default function SpaceBackground({ scrollY = 0, theme = "dark" }) {
  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 80 : 200;
  const starCount = isMobile ? 2000 : 4000;
  const isLight = theme === "light";

  return (
    <div
      className="canvas-wrapper"
      style={{ opacity: isLight ? 0.25 : 1, transition: "opacity 0.6s ease" }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={Math.min(window.devicePixelRatio, 1.5)}
        gl={{ antialias: false, alpha: false }}
        style={{ background: isLight ? "#F0F0F8" : "#05050A" }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#8B5CF6" />
        <pointLight position={[-10, -5, 5]} intensity={0.3} color="#22D3EE" />

        {/* Stars via drei */}
        <Stars
          radius={80}
          depth={60}
          count={starCount}
          factor={3}
          saturation={0.2}
          fade
          speed={0.4}
        />

        {/* Custom floating particles */}
        <FloatingParticles count={particleCount} />

        {/* Nebula blobs */}
        <NebulaBlob position={[-4, 2, -8]} color="#8B5CF6" scale={5} />
        <NebulaBlob position={[5, -2, -10]} color="#22D3EE" scale={6} />
        <NebulaBlob position={[0, 4, -12]} color="#6D28D9" scale={7} />

        {/* Wireframe planet */}
        {!isMobile && <Planet scrollY={scrollY} />}

        {/* Camera parallax on scroll */}
        <CameraRig scrollY={scrollY} />

        {/* Perf: pause when tab hidden */}
        <PauseOnHidden />
      </Canvas>
    </div>
  );
}
