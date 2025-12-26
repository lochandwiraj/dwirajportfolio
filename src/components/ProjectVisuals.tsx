"use client";

import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float, Points, PointMaterial } from "@react-three/drei";
import { useRef, useMemo, createElement, useState, useEffect } from "react";
import * as THREE from "three";

function NeuralNetwork() {
  const pointsRef = useRef<any>();
  const lineRef = useRef<any>();
  
  const { points, connections } = useMemo(() => {
    const p = new Float32Array(150 * 3);
    for (let i = 0; i < 150; i++) {
      p[i * 3] = (Math.random() - 0.5) * 4;
      p[i * 3 + 1] = (Math.random() - 0.5) * 4;
      p[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }

    // Create connections between nearby points
    const lines: number[] = [];
    for (let i = 0; i < 150; i++) {
      for (let j = i + 1; j < 150; j++) {
        const dx = p[i * 3] - p[j * 3];
        const dy = p[i * 3 + 1] - p[j * 3 + 1];
        const dz = p[i * 3 + 2] - p[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 1.2) {
          lines.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]);
          lines.push(p[j * 3], p[j * 3 + 1], p[j * 3 + 2]);
        }
      }
    }
    
    return { points: p, connections: new Float32Array(lines) };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.1;
      pointsRef.current.rotation.x = time * 0.05;
    }
    if (lineRef.current) {
      lineRef.current.rotation.y = time * 0.1;
      lineRef.current.rotation.x = time * 0.05;
    }
  });

  return (
    <>
      <Points ref={pointsRef} positions={points}>
        <PointMaterial
          transparent
          color="#00ff88"
          size={0.06}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.8}
        />
      </Points>
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={connections.length / 3}
            array={connections}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          transparent
          color="#00ff88"
          opacity={0.2}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </>
  );
}

// Light component to bypass Orchids tagging issues with R3F
function Lights() {
  return (
    <>
      {createElement("ambientLight", { intensity: 0.4 })}
      {createElement("pointLight", { position: [10, 10, 10], intensity: 1.5 })}
    </>
  );
}

export function AutoCDAVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-10">
      <svg className="w-full h-full" viewBox="0 0 400 400">
        <motion.path
          d="M 50 200 L 150 200 L 150 100 L 250 100 L 250 300 L 350 300"
          stroke="var(--color-accent)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
        />
        <motion.circle
          cx="50" cy="200" r="4" fill="var(--color-accent)"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
        <motion.circle
          cx="350" cy="300" r="4" fill="var(--color-accent)"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
        />
        <rect x="130" y="180" width="40" height="40" fill="#2a2a2a" stroke="var(--color-accent)" />
        <rect x="230" y="80" width="40" height="40" fill="#2a2a2a" stroke="var(--color-accent)" />
      </svg>
      <div className="absolute bottom-6 left-6 font-mono text-[10px] text-accent/50">
        {`{ input: "AI_CHIP_OPTIMIZATION", status: "PROCESSING..." }`}
      </div>
    </div>
  );
}

export function MithrilVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#075e54]/5">
      <div className="w-[280px] h-[500px] bg-[#0d0d0d] border-[8px] border-[#1a1a1a] rounded-[40px] shadow-2xl relative overflow-hidden flex flex-col">
        <div className="bg-[#075e54] p-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/20" />
          <div className="h-3 w-24 bg-white/20 rounded-full" />
        </div>
        <div className="flex-1 p-4 flex flex-col gap-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="self-start bg-[#1a1a1a] p-3 rounded-2xl rounded-tl-none text-[12px] max-w-[85%] border border-white/5"
          >
            Welcome! Select a category to begin your automated checkout.
          </motion.div>
          <div className="flex flex-col gap-2 mt-4">
            {["View Catalog", "Track Order", "Customer Support"].map((text, i) => (
              <motion.button
                key={text}
                initial={{ x: -10, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="w-full py-3 bg-accent/5 border border-accent/20 rounded-xl text-accent text-[11px] font-mono uppercase tracking-wider hover:bg-accent/10 transition-colors"
              >
                {text}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ThemisVisual() {
  const [dots, setDots] = useState<any[]>([]);
  
  useEffect(() => {
    setDots([...Array(40)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      accent: Math.random() > 0.7,
      delay: Math.random() * 2
    })));
  }, []);

  return (
    <div className="absolute inset-0 bg-[#0d0d0d] overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full h-full p-10">
          {dots.map((dot) => (
            <motion.div
              key={dot.id}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 0.5 }}
              transition={{ delay: dot.delay }}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                left: dot.left,
                top: dot.top,
                backgroundColor: dot.accent ? "#00ff88" : "rgba(255,255,255,0.2)",
                boxShadow: dot.accent ? "0 0 10px #00ff88" : "none",
              }}
            />
          ))}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-[70%] h-[70%] border border-accent/10 rounded-full animate-[ping_3s_linear_infinite]" />
            <div className="w-[40%] h-[40%] border border-accent/20 rounded-full animate-[ping_2s_linear_infinite]" />
          </motion.div>
        </div>
      </div>
      <div className="absolute top-6 left-6 font-mono text-[10px] text-accent/70 tracking-[0.2em]">
        CITY_GAP_ANALYSIS::BENGALURU_DATASET
      </div>
    </div>
  );
}

export function LimboVisual() {
  return (
    <div className="absolute inset-0 bg-black overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        {createElement("color", { attach: "background", args: ["#000000"] })}
        <Lights />
        <NeuralNetwork />
          <Float speed={3} rotationIntensity={2} floatIntensity={2}>
            {createElement("mesh", {}, 
              createElement("sphereGeometry", { args: [1.2, 64, 64] }),
              createElement(MeshDistortMaterial, {
                color: "#00ff88",
                distort: 0.6,
                speed: 3,
                roughness: 0.1,
                metalness: 0.9,
                emissive: "#00ff88",
                emissiveIntensity: 0.2
              })
            )}
          </Float>
      </Canvas>
      <div className="absolute inset-0 pointer-events-none border border-accent/5" />
      <div className="absolute top-6 left-6 font-mono text-[10px] text-accent uppercase tracking-[0.3em] bg-black/80 px-3 py-1.5 border border-accent/20 backdrop-blur-md">
        State: Limbo (Memory Consolidation)
      </div>
      <div className="absolute bottom-6 right-6 flex flex-col gap-1 items-end opacity-40">
        <div className="h-1 w-20 bg-accent/20 rounded-full overflow-hidden">
          <motion.div 
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="h-full w-1/2 bg-accent"
          />
        </div>
        <span className="text-[8px] font-mono text-accent">SYNCING_MEMORIES...</span>
      </div>
    </div>
  );
}

export function BB84Visual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#0d0d0d] p-10">
      <div className="w-full h-full flex flex-col gap-12 justify-center max-w-[600px]">
        <div className="flex justify-between items-center relative">
          <div className="flex flex-col items-center gap-3 z-10">
            <div className="w-14 h-14 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center font-mono font-bold text-accent shadow-[0_0_20px_rgba(0,255,136,0.1)]">A</div>
            <span className="text-[9px] font-mono tracking-[0.2em] text-text-secondary">ALICE</span>
          </div>
          
          <div className="absolute inset-x-0 top-7 h-px bg-white/5 overflow-hidden">
            <motion.div
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="h-full w-20 bg-gradient-to-r from-transparent via-accent to-transparent"
            />
          </div>

          <div className="flex flex-col items-center gap-3 z-10">
            <div className="w-14 h-14 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center font-mono font-bold text-accent shadow-[0_0_20px_rgba(0,255,136,0.1)]">B</div>
            <span className="text-[9px] font-mono tracking-[0.2em] text-text-secondary">BOB</span>
          </div>
        </div>
        
        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-lg font-mono text-[10px] text-center space-y-2">
          <div className="text-warning uppercase tracking-widest animate-pulse font-bold">Eavesdropper Detected</div>
          <div className="text-text-secondary opacity-60">QBER: 11.24% | KEY_EXCHANGE_HALTED</div>
        </div>
      </div>
    </div>
  );
}

export function SubscrybeVisual() {
  return (
    <div className="absolute inset-0 bg-[#0d0d0d] flex items-center justify-center p-10 overflow-hidden">
      <div className="w-full h-full border border-white/5 rounded-xl bg-[#111] p-8 flex flex-col gap-8 shadow-2xl">
        <div className="flex justify-between items-center border-b border-white/5 pb-4">
          <div className="h-3 w-32 bg-white/10 rounded-full" />
          <div className="h-3 w-3 bg-accent rounded-full shadow-[0_0_10px_#00ff88]" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-24 bg-white/[0.03] border border-white/5 rounded-xl p-4 flex flex-col justify-between">
              <div className="h-1.5 w-10 bg-white/10 rounded-full" />
              <div className="h-3 w-16 bg-accent/20 rounded-full" />
            </div>
          ))}
        </div>
        <div className="flex-1 border border-white/5 rounded-xl bg-white/[0.01] relative p-6">
          <div className="absolute inset-x-6 bottom-6 flex items-end gap-2 h-[60%]">
            {[40, 70, 30, 90, 50, 80, 45].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                transition={{ delay: i * 0.05, type: "spring" }}
                className="flex-1 bg-accent/40 rounded-t-sm hover:bg-accent transition-colors"
              />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 right-6 font-mono text-[9px] text-accent/40 tracking-widest">
        CARDANO_NETWORK_MONITOR_V1.0
      </div>
    </div>
  );
}

export function ArgusVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black overflow-hidden">
      <div className="absolute inset-0 opacity-20 blur-[120px] bg-accent/30" />
      <div className="w-full max-w-[700px] h-[350px] relative border border-white/10 bg-black/40 backdrop-blur-3xl p-8 flex flex-col gap-6 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-4 border-b border-white/5 pb-4">
          <div className="w-2.5 h-2.5 rounded-full bg-warning animate-pulse shadow-[0_0_10px_#ff6b6b]" />
          <span className="text-[11px] font-mono text-warning tracking-[0.2em] uppercase">Security Breach Attempt blocked</span>
        </div>
        <div className="grid grid-cols-4 gap-4 h-full overflow-hidden">
          <div className="col-span-3 flex flex-col gap-4">
            <div className="flex-1 bg-white/[0.03] border border-white/5 rounded-xl" />
            <div className="h-20 bg-white/[0.03] border border-white/5 rounded-xl" />
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex-1 bg-white/[0.03] border border-white/5 rounded-xl" />
            <div className="flex-1 bg-white/[0.03] border border-white/5 rounded-xl" />
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-[60px] font-bold text-white/[0.03] rotate-[-12deg] uppercase tracking-tighter">CONFIDENTIAL</span>
        </div>
      </div>
    </div>
  );
}

export function MoriaVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#0d0d0d] p-10 overflow-hidden">
      <div className="w-full h-full relative">
        <svg className="w-full h-full opacity-60" viewBox="0 0 800 400" preserveAspectRatio="none">
          <motion.path
            d="M 0 350 Q 200 100 400 300 T 800 50"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 3 }}
          />
          <motion.path
            d="M 0 300 Q 200 350 400 150 T 800 200"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 4 }}
          />
          {[...Array(30)].map((_, i) => (
            <motion.circle
              key={i}
              cx={i * 28}
              cy={200 + Math.sin(i * 0.5) * 80}
              r="1.5"
              fill="var(--color-accent)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.4 }}
              transition={{ delay: i * 0.05 }}
            />
          ))}
        </svg>
      </div>
      <div className="absolute top-6 left-6 font-mono text-[9px] text-accent/60 tracking-[0.2em] uppercase">
        HYBRID_QAOA_BACKEND_LIVE
      </div>
    </div>
  );
}
