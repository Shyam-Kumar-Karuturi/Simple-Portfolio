import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { BufferGeometry, Float32BufferAttribute, PointsMaterial } from "three";

// Constants for configuration
const STAR_COUNT = 6000; // Reduce for better performance
const GALAXY_SPREAD = 2000;
const STAR_SIZE = 0.6;
const CAMERA_SMOOTHNESS = 0.05;

const Stars = () => {
  const mesh = useRef();
  const { camera, pointer, scene } = useThree();

  // Precompute random star positions
  const positions = useMemo(() => {
    const pos = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * GALAXY_SPREAD;
      pos[i3 + 1] = (Math.random() - 0.5) * GALAXY_SPREAD;
      pos[i3 + 2] = (Math.random() - 0.5) * GALAXY_SPREAD;
    }
    return pos;
  }, []);

  // Create geometry once
  const geometry = useMemo(() => {
    const geom = new BufferGeometry();
    geom.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return geom;
  }, [positions]);

  // Create material once
  const material = useMemo(
    () => new PointsMaterial({ color: 0xffffff, size: STAR_SIZE }),
    []
  );

  // Dispose geometry & material on unmount (memory optimization)
  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  // Animate rotation and smooth camera movement
  useFrame(() => {
    if (mesh.current) {
      mesh.current.rotation.x += 0.0008;
      mesh.current.rotation.y += 0.001;
    }

    const targetX = pointer.x * 500;
    const targetY = -pointer.y * 500;

    camera.position.x += (targetX - camera.position.x) * CAMERA_SMOOTHNESS;
    camera.position.y += (targetY - camera.position.y) * CAMERA_SMOOTHNESS;

    camera.lookAt(scene.position);
  });

  return <points ref={mesh} geometry={geometry} material={material} />;
};

// Every section has its own star field; only the visible one keeps animating.
// "demand" still renders on mount/resize, so hidden sections keep a static frame.
const GalaxyAnimation = ({ isActive = true }) => {
  return (
    <div className="h-screen">
      <Canvas
        camera={{ position: [0, 0, 500], fov: 80 }}
        frameloop={isActive ? "always" : "demand"}
      >
        <Stars />
      </Canvas>
    </div>
  );
};

export default GalaxyAnimation;
