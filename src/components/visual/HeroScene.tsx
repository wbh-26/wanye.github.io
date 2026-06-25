"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Mesh } from "three";
import { useReducedMotionMode } from "@/lib/useReducedMotionMode";

function FloatingGlassShard({
  position,
  rotation,
  color,
  speed,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  speed: number;
}) {
  const meshRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;

    const time = clock.getElapsedTime();
    meshRef.current.rotation.x = rotation[0] + Math.sin(time * speed) * 0.08;
    meshRef.current.rotation.y = rotation[1] + Math.cos(time * speed * 0.7) * 0.12;
    meshRef.current.position.y = position[1] + Math.sin(time * speed + position[0]) * 0.08;
  });

  return (
    <mesh ref={meshRef} position={position} rotation={rotation}>
      <boxGeometry args={[1.15, 0.06, 1.7]} />
      <meshPhysicalMaterial
        color={color}
        metalness={0.12}
        roughness={0.18}
        transmission={0.58}
        thickness={0.8}
        transparent
        opacity={0.58}
      />
    </mesh>
  );
}

function SceneObjects() {
  const shards = useMemo(
    () => [
      { position: [-3.8, 1.4, -2.8] as [number, number, number], rotation: [0.7, -0.4, 0.9] as [number, number, number], color: "#d8b15a", speed: 0.45 },
      { position: [-1.4, -1.2, -1.8] as [number, number, number], rotation: [0.2, 0.8, -0.2] as [number, number, number], color: "#f0ebe1", speed: 0.55 },
      { position: [1.6, 1.1, -2.4] as [number, number, number], rotation: [0.5, -0.8, -0.6] as [number, number, number], color: "#6bdcff", speed: 0.35 },
      { position: [3.7, -0.8, -3.1] as [number, number, number], rotation: [-0.4, 0.6, 0.2] as [number, number, number], color: "#ff4d4d", speed: 0.42 },
      { position: [0.2, 2.2, -3.5] as [number, number, number], rotation: [0.8, 0.2, -0.8] as [number, number, number], color: "#ffffff", speed: 0.32 },
    ],
    [],
  );

  return (
    <>
      <ambientLight intensity={0.9} />
      <pointLight position={[-4, 4, 3]} intensity={12} color="#d8b15a" />
      <pointLight position={[4, -1, 2]} intensity={8} color="#6bdcff" />
      {shards.map((shard) => (
        <FloatingGlassShard key={shard.position.join("-")} {...shard} />
      ))}
      <mesh position={[0, -2.8, -4]} rotation={[-0.9, 0, 0]}>
        <torusGeometry args={[2.6, 0.012, 12, 96]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.28} />
      </mesh>
    </>
  );
}

export function HeroScene() {
  const reducedMotion = useReducedMotionMode();

  if (reducedMotion) {
    return <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(216,177,90,0.24),transparent_38%)]" />;
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 5.8], fov: 48 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <SceneObjects />
    </Canvas>
  );
}
