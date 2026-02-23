"use client";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import ParticleField from "./Points";


export default function Scene() {
  return (
    <div className="fixed inset-0 -z-10 h-full w-full bg-[#050505]">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Suspense fallback={null}>
          <ParticleField />

        </Suspense>
      </Canvas>
    </div>
  );
}