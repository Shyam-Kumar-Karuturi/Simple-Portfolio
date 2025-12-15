import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useFBX } from "@react-three/drei";
import { motion } from "framer-motion";
import { astronaut } from "../../constants/3DModels";

// Astronaut drifting motion (inside its own canvas)
const AstronautFlying = ({ fbxPath, scale = 0.01 }) => {
    const fbx = useFBX(fbxPath);
    const ref = useRef();

    useFrame(({ clock }) => {
        if (ref.current) {
            const t = clock.getElapsedTime();

            // Natural floating waves
            ref.current.position.x = Math.sin(t * 0.4) * 0.5;
            ref.current.position.y = Math.sin(t * 0.25) * 0.3;
            ref.current.position.z = Math.sin(t * 0.2) * 0.5;

            // Slow tumbling
            ref.current.rotation.x += 0.002;
            ref.current.rotation.y += 0.003;
            ref.current.rotation.z += 0.0015;
        }
    });

    return <primitive ref={ref} object={fbx} scale={scale} />;
};

const AstronautCanvas = () => {
    return (
        // Animate the whole canvas drifting left <-> right
        <motion.div
            style={{
                width: "300px",   // bigger than astronaut
                height: "300px",  // gives padding space
            }}
            animate={{
                x: ["-200px", "200px", "-200px"], // move left -> right -> left
            }}
            transition={{
                duration: 15, // slow drift
                repeat: Infinity,
                ease: "easeInOut",
            }}
        >
            <Canvas camera={{ position: [0, 0, 3], fov: 60 }}>
                <ambientLight intensity={1} />
                <directionalLight position={[5, 5, 5]} intensity={2} />
                <Suspense fallback={null}>
                    <AstronautFlying fbxPath={astronaut} scale={0.01} />
                </Suspense>
            </Canvas>
        </motion.div>
    );
};

export default AstronautCanvas;
