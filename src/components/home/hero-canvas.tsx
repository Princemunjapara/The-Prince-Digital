"use client";

import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

function Prism() {
  return (
    <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.6}>
      <mesh rotation={[0.4, 0.6, 0.1]}>
        <icosahedronGeometry args={[1.35, 0]} />
        <meshStandardMaterial
          color="#f5f5f5"
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>
    </Float>
  );
}

function subscribe() {
  return () => undefined;
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

function isLowEndDevice(): boolean {
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number })
    .deviceMemory;
  return cores <= 4 || (typeof memory === "number" && memory <= 4);
}

export function HeroCanvas() {
  const reduceMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const lowEnd = isClient ? isLowEndDevice() : true;

  if (!isClient || reduceMotion || lowEnd) {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 editorial-grid opacity-40"
      />
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 3, 2]} intensity={0.8} />
        <Prism />
      </Canvas>
    </div>
  );
}
