import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useFBX } from "@react-three/drei";

const AstronautFlying = ({ fbxPath, scale = 0.01 }) => {
    const fbx = useFBX(fbxPath);
    const ref = useRef();

    useFrame(({ clock }) => {
        if (ref.current) {
            const t = clock.getElapsedTime();

            // Astronaut floating like in space (wave-like motion)
            ref.current.position.x = Math.sin(t * 0.5) * 1.5; 
            ref.current.position.y = Math.sin(t * 0.8) * 0.5; 
            ref.current.position.z = Math.cos(t * 0.4) * 1.5; 

            // Slow tumbling
            ref.current.rotation.x += 0.003;
            ref.current.rotation.y += 0.002;
        }
    });

    return <primitive ref={ref} object={fbx} scale={scale} />;
};

export default AstronautFlying;
