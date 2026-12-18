"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group, Points as PointsType } from "three";
import { rng } from "@/lib/hero";

/**
 * Detalle 3D: un núcleo de alambre con una nube de puntos alrededor.
 * Se carga aparte y solo en escritorio, así que no pesa en el celular.
 */
export function HoloNucleo() {
  const [visible, setVisible] = useState(true);

  return (
    <div
      className="h-full w-full"
      onPointerEnter={() => setVisible(true)}
      aria-hidden
    >
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        frameloop={visible ? "always" : "demand"}
        style={{ background: "transparent" }}
      >
        <Nucleo />
      </Canvas>
    </div>
  );
}

function Nucleo() {
  const grupo = useRef<Group>(null);
  const puntos = useRef<PointsType>(null);

  const posiciones = useMemo(() => {
    // Semilla fija: la misma nube en cada carga, sin azar en el render.
    const azar = rng(20261217);
    const cantidad = 260;
    const arr = new Float32Array(cantidad * 3);
    for (let i = 0; i < cantidad; i++) {
      // Reparto parejo sobre una esfera, con un poco de grosor.
      const u = azar();
      const v = azar();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const r = 1.72 + azar() * 0.5;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((estado, delta) => {
    const t = estado.clock.elapsedTime;
    if (grupo.current) {
      grupo.current.rotation.y += delta * 0.16;
      grupo.current.rotation.x = Math.sin(t * 0.22) * 0.18;
      // Sigue el puntero con mucha suavidad.
      grupo.current.rotation.z += (estado.pointer.x * 0.12 - grupo.current.rotation.z) * 0.03;
    }
    if (puntos.current) {
      puntos.current.rotation.y -= delta * 0.07;
    }
  });

  return (
    <group ref={grupo}>
      <mesh>
        <icosahedronGeometry args={[1.25, 1]} />
        <meshBasicMaterial color="#3d8bff" wireframe transparent opacity={0.4} />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshBasicMaterial color="#7fb2ff" transparent opacity={0.22} />
      </mesh>

      <points ref={puntos}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[posiciones, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#7fb2ff"
          size={0.028}
          sizeAttenuation
          transparent
          opacity={0.55}
        />
      </points>
    </group>
  );
}
