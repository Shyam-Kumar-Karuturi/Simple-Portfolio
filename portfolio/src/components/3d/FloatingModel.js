import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useFBX } from "@react-three/drei";

const FloatingModel = ({ fbxPath, scale = 0.01, basePosition = [0,0,0], wanderRadius = 2 }) => {
    const fbx = useFBX(fbxPath);
    const ref = useRef();

    useFrame(({ clock }) => {
        if(ref.current){
            const t = clock.getElapsedTime();
            ref.current.position.x = basePosition[0] + Math.sin(t*0.5)*wanderRadius;
            ref.current.position.y = basePosition[1] + Math.sin(t*0.8)*0.5;
            ref.current.position.z = basePosition[2] + Math.cos(t*0.3)*wanderRadius;
            ref.current.rotation.y += 0.01;
        }
    });

    return <primitive ref={ref} object={fbx} scale={scale} />;
};

export default FloatingModel;
