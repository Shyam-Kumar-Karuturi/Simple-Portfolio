import {
  shaderMaterial,
  Sparkles,
  useTexture,
  useGLTF,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import { useFrame, extend } from "@react-three/fiber";

import portalVertexShader from "../shaders/portal/vertex.js";
import portalFragmentShader from "../shaders/portal/fragment.js";
import portalGLB from "../models/portal.glb";
import bakedPortal from "../models/baked.jpg";
import AstronautFlying from "./AstronautFlying.jsx";
import { astronaut } from "../exports/3DModels.js";
import linkedInIcon from "../assets/linkedin.svg"
import gmail from "../assets/gmail.svg"
import git from "../assets/git.png"
import Bubble3D from "./Bubble3d.js";
import { useEffect, useRef, useState, useCallback } from "react";

// Shader material
const PortalMaterial = shaderMaterial(
  {
    uTime: 0,
    uColorStart: new THREE.Color("#ffffff"),
    uColorEnd: new THREE.Color("#000000"),
  },
  portalVertexShader,
  portalFragmentShader
);
extend({ PortalMaterial });

export default function Portal() {
  const { nodes } = useGLTF(portalGLB);
  const bakedTexture = useTexture(bakedPortal);
  bakedTexture.flipY = false;

  const portalMaterial = useRef();


    const [minDistance, setMinDistance] = useState();
    const [maxDistance, setMaxDistance] = useState();

    // Update icon size based on screen width
    const updateSize = useCallback(() => {
      const width = window.innerWidth;
      console.log(width);
      if (width >= 1200) {
        setMinDistance(8);
        setMaxDistance(15);
      } else if (width >= 768) {
        setMinDistance(6);
        setMaxDistance(15);
      } else {
        setMinDistance(9);
        setMaxDistance(16);
      }
    }, []);

      useEffect(() => {
        updateSize();
        window.addEventListener("resize", updateSize);
        return () => window.removeEventListener("resize", updateSize);
      }, [updateSize]);

  useFrame((state) => {
    if (portalMaterial.current) {
      portalMaterial.current.uTime = state.clock.elapsedTime;
    }
  });

  return (
    <>
      {/* Camera controls */}
      <OrbitControls
        makeDefault
        target={[0, 6, 0]}
        maxPolarAngle={(85 * Math.PI) / 180}
        minPolarAngle={0}
        enableRotate
        minAzimuthAngle={0}
        maxAzimuthAngle={(350*Math.PI)/ 180}
        minDistance={minDistance}
        maxDistance={maxDistance}
      />

<group rotation={[0, -Math.PI / 4, 0]} position={[0,5.5,0]}>
        {/* ---------- Scene Lights ---------- */}
        <ambientLight intensity={0.6} /> {/* Soft ambient light */}
        <directionalLight position={[5, 5, 5]} intensity={1.8} />
        <pointLight position={[-5, 5, 5]} intensity={1.0} />
        <pointLight position={[0, -5, 5]} intensity={0.6} />

        {/* ---------- Baked mesh ---------- */}
        <mesh geometry={nodes.baked.geometry}>
          <meshBasicMaterial map={bakedTexture} />
        </mesh>

        {/* ---------- Pole lights ---------- */}
        {[nodes.poleLightA, nodes.poleLightB].map((pole, i) => (
          <mesh key={i} geometry={pole.geometry} position={pole.position}>
            <meshBasicMaterial color="#ffffe5" />
          </mesh>
        ))}

        {/* ---------- Portal light ---------- */}
        <mesh
          geometry={nodes.portalLight.geometry}
          position={nodes.portalLight.position}
          rotation={nodes.portalLight.rotation}
        >
          <portalMaterial ref={portalMaterial} />
        </mesh>

        {/* ---------- Astronaut in front of portal ---------- */}
        <group position={[0, 0.8, 0.75]} scale={0.02}>
          <AstronautFlying
            fbxPath={astronaut}
            stable={false}
            glowColor="#ffffff"
            scale={0.16}
          />

          {/* Dedicated point light on astronaut to match portal glow */}
          <pointLight
            color="#ffffff"
            intensity={1.5}
            distance={5}
            decay={2}
            position={[0, 0, 0]}
          />
        </group>

        {/* ---------- Sparkles ---------- */}
        <Sparkles
          size={6}
          scale={[4, 2, 4]}
          position-y={1}
          speed={0.2}
          count={40}
        />
        {/* ---------- Floating Bubbles ---------- */}
    <Bubble3D
      icon={linkedInIcon}
      label="LinkedIn"
      link="https://www.linkedin.com/in/shyam-kumar-karuturi"
      position={[1, 1.5, 1.5]}
      size={0.275}
      color="#fafa57ff"
    />

    <Bubble3D
      icon={gmail}
      label="Gmail"
      link="mailto:shyamkumarkaruturi8100@gmail.com"
      position={[-1, 1.25, 1.5]}
      size={0.275}
      color="#fafa57ff"
    />

    <Bubble3D
      icon={git}
      label="Git"
      link="https://github.com/Shyam-Kumar-Karuturi"
      position={[0.75, 1, -0.75]}
      size={0.3}
      color="#5f4ceeff"
    />

    {/* <Bubble3D icon={linkedInIcon} preset="linkedin" size={0.275} position={[1,1.5,1.5]} />
<Bubble3D icon={gmail} preset="gmail" size={0.275} position={[-1,1.3,1.2]} />
<Bubble3D icon={git} preset="git" size={0.3} position={[0.75,1,-0.75]} /> */}
      </group>
    </>
  );
}

// Preload assets
useGLTF.preload(portalGLB);
useTexture.preload(bakedPortal);
