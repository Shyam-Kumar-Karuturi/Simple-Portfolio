import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import { yellowSaturnPlanet, redMercuryPlanet, goldMarsPlanet } from "../exports/3DModels";
import FloatingModel from "./FloatingModel";

const SpaceBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        {/* Lights */}
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={2.5} />
        <pointLight position={[-5, 5, 5]} intensity={1.5} />
        <pointLight position={[0, -5, 5]} intensity={0.8} />

        <Suspense fallback={null}>
          {/* Planets */}
          <FloatingModel
            fbxPath={yellowSaturnPlanet}
            scale={0.005}
            basePosition={[2, -1, -5]}
            wanderRadius={2}
          />
          <FloatingModel
            fbxPath={redMercuryPlanet}
            scale={0.004}
            basePosition={[-4, -2, -6]}
            wanderRadius={2}
          />
                    <FloatingModel
            fbxPath={goldMarsPlanet}
            scale={0.004}
            basePosition={[0, 0, -4]}
            wanderRadius={2}
          />

          {/* Stars */}
          {Array.from({ length: 60 }).map((_, i) => (
            <mesh
              key={i}
              position={[
                (Math.random() - 0.5) * 30,
                (Math.random() - 0.5) * 30,
                (Math.random() - 0.5) * 30,
              ]}
            >
              <sphereGeometry args={[0.06, 8, 8]} />
              <meshBasicMaterial color="white" />
            </mesh>
          ))}
        </Suspense>

        {/* Lock controls (background only) */}
        <OrbitControls enableZoom={false} enableRotate={false} enablePan={false} />
      </Canvas>
    </div>
  );
};

export default SpaceBackground;
