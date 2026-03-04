"use client";

/**
 * AvatarOrb — holographic avatar orb for the Hero section
 *
 * Layers:
 *  1. HoloSphere   — GLSL shader: fresnel rim, scanlines, blue/purple/cyan pulse
 *  2. WireframeSphere — counter-rotating low-opacity lattice
 *  3. OrbitRing    — purple torus orbiting at an angle
 *  4. Particles    — cyan particle cloud
 *  5. GlowAura     — pulsing outer glow shell
 */

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ─── Holographic GLSL ────────────────────────────────────────────────────────

const holoVert = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vNormal    = normalize(normalMatrix * normal);
    vWorldPos  = (modelMatrix * vec4(position, 1.0)).xyz;
    vUv        = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const holoFrag = /* glsl */ `
  uniform float uTime;
  varying vec3  vNormal;
  varying vec3  vWorldPos;
  varying vec2  vUv;
  void main() {
    vec3  viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - abs(dot(vNormal, viewDir)), 2.5);
    float scan    = pow(sin(vUv.y * 42.0 - uTime * 2.2) * 0.5 + 0.5, 4.0) * 0.22;
    float t       = sin(uTime * 0.45) * 0.5 + 0.5;
    vec3  blue    = vec3(0.23, 0.51, 0.98);
    vec3  purple  = vec3(0.49, 0.23, 0.93);
    vec3  cyan    = vec3(0.13, 0.83, 0.93);
    vec3  col     = mix(blue, purple, t);
    col  = mix(col, cyan, fresnel * 0.45);
    col += scan * cyan;
    col += fresnel * 1.8 * col;
    gl_FragColor  = vec4(col, 0.45 + fresnel * 0.55);
  }
`;

// ─── Scene components ─────────────────────────────────────────────────────────

function HoloSphere() {
  const mesh = useRef<THREE.Mesh>(null);
  const mat  = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame(({ clock }) => {
    if (mat.current)  mat.current.uniforms.uTime.value = clock.getElapsedTime();
    if (mesh.current) mesh.current.rotation.y = clock.getElapsedTime() * 0.18;
  });
  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[1.4, 96, 96]} />
      <shaderMaterial ref={mat} vertexShader={holoVert} fragmentShader={holoFrag}
        uniforms={uniforms} transparent side={THREE.FrontSide} />
    </mesh>
  );
}

function WireframeSphere() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = -clock.getElapsedTime() * 0.09;
    mesh.current.rotation.x =  clock.getElapsedTime() * 0.05;
  });
  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[1.62, 18, 18]} />
      <meshBasicMaterial color="#60A5FA" wireframe transparent opacity={0.1} />
    </mesh>
  );
}

function OrbitRing() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = Math.PI / 3.2;
    mesh.current.rotation.z = clock.getElapsedTime() * 0.38;
  });
  return (
    <mesh ref={mesh}>
      <torusGeometry args={[1.95, 0.012, 8, 120]} />
      <meshBasicMaterial color="#A78BFA" transparent opacity={0.65} />
    </mesh>
  );
}

function Particles() {
  const pts = useRef<THREE.Points>(null);
  const { pos } = useMemo(() => {
    const count = 280;
    const pos   = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r     = 1.85 + Math.random() * 0.55;
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return { pos };
  }, []);

  useFrame(({ clock }) => {
    if (pts.current) pts.current.rotation.y = clock.getElapsedTime() * 0.06;
  });
  return (
    <points ref={pts}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={pos} count={pos.length / 3} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#22D3EE" size={0.022} transparent opacity={0.75} sizeAttenuation />
    </points>
  );
}

function GlowAura() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (mesh.current) {
      const s = 1 + Math.sin(clock.getElapsedTime() * 1.4) * 0.035;
      mesh.current.scale.setScalar(s);
    }
  });
  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[1.72, 32, 32]} />
      <meshBasicMaterial color="#3B82F6" transparent opacity={0.05} side={THREE.BackSide} />
    </mesh>
  );
}

// ─── Export ───────────────────────────────────────────────────────────────────

export function AvatarOrb() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 44 }} style={{ background: "transparent" }} aria-hidden="true">
      <ambientLight intensity={0.15} />
      <pointLight position={[4, 4, 4]}   intensity={1.8} color="#60A5FA" />
      <pointLight position={[-4, -2, -4]} intensity={0.9} color="#A78BFA" />
      <pointLight position={[0, 3, -4]}  intensity={0.5} color="#22D3EE" />
      <HoloSphere />
      <WireframeSphere />
      <OrbitRing />
      <Particles />
      <GlowAura />
    </Canvas>
  );
}
