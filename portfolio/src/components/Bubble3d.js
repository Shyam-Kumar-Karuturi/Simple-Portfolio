// import { useRef } from "react";
// import { useFrame, useLoader } from "@react-three/fiber";
// import { TextureLoader, DoubleSide } from "three";

// export default function Bubble3D({ icon, label, link, position = [0, 1, 0], size = 1 }) {
//   const bubbleRef = useRef();
//   const texture = useLoader(TextureLoader, icon);

//   // Animate bubble float
//   useFrame(({ clock }) => {
//     if (bubbleRef.current) {
//       bubbleRef.current.position.y = position[1] + Math.sin(clock.getElapsedTime()) * 0.2;
//       bubbleRef.current.rotation.y += 0.002;
//     }
//   });

//   const handleClick = () => {
//     if (link) window.open(link, "_blank");
//   };

//   const handlePointerOver = (e) => {
//     e.stopPropagation();
//     document.body.style.cursor = "pointer";
//   };

//   const handlePointerOut = (e) => {
//     e.stopPropagation();
//     document.body.style.cursor = "auto";
//   };

//   return (
//     <group ref={bubbleRef} position={position}>
//       {/* Bubble geometry */}
//       <mesh
//         onClick={handleClick}
//         onPointerOver={handlePointerOver}
//         onPointerOut={handlePointerOut}
//       >
//         <sphereGeometry args={[size, 64, 64]} />
//         <meshPhysicalMaterial
//           color="#12709fff"
//           transparent
//           opacity={0.3}
//           roughness={0.1}
//           metalness={0.0}
//           clearcoat={1}
//           clearcoatRoughness={0.1}
//           reflectivity={0.5}
//           side={DoubleSide}
//           depthWrite={false}
//           emissive="#3db4ff"
//           emissiveIntensity={0.3}
//         />
//       </mesh>

//       {/* Icon inside the bubble */}
//       <sprite scale={[size * 1.2, size * 1.2, 1]}>
//         <spriteMaterial map={texture} transparent />
//       </sprite>
//     </group>
//   );
// }


import { useRef } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { TextureLoader, DoubleSide, Color } from "three";

export default function Bubble3D({ icon, link, position = [0, 1, 0], size = 1, color }) {
  const bubbleRef = useRef();
  const texture = useLoader(TextureLoader, icon);
  // access canvas DOM element
  const { gl } = useThree();

  useFrame(({ clock }) => {
    if (bubbleRef.current) {
      bubbleRef.current.position.y =
        position[1] + Math.sin(clock.getElapsedTime()) * 0.2;
      bubbleRef.current.rotation.y += 0.002;
    }
  });

  const handleClick = () => {
    if (link) window.open(link, "_blank");
  };

  // pointer handlers: set cursor on the canvas element
  const handlePointerOver = (e) => {
    e.stopPropagation();
    // important: set cursor on canvas DOM element, not body
    if (gl?.domElement) gl.domElement.style.cursor = "pointer";
    console.log("pointer over bubble");
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    if (gl?.domElement) gl.domElement.style.cursor = "auto";
    console.log("pointer out bubble");
  };

  return (
    <group ref={bubbleRef} position={position}>
      {/* Bubble geometry */}
      <mesh
        // renderOrder={0}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[size, 64, 64]} />
        {/* Main transparent material */}
        <meshPhysicalMaterial
          color={new Color(color)}
          transparent
          opacity={0.25}
          roughness={0.05}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.2}
          reflectivity={1}
          side={DoubleSide}
          depthWrite={false}
          depthTest={true}
          // emissive="#3db4ff"
          // emissiveIntensity={0.3}
          transmission={1}          // glass-like transparency
          thickness={0.5}           // bubble thickness
        />
        </mesh>
        <mesh>
        {/* Rim light effect */}
        <shaderMaterial
          attach="material"
          args={[
            {
              uniforms: {
                color: { value: new Color(color) }, // shiny blue
              },
              vertexShader: `
                varying vec3 vNormal;
                varying vec3 vPosition;
                void main() {
                  vNormal = normalize(normalMatrix * normal);
                  vPosition = (modelViewMatrix * vec4(position, 1.5)).xyz;
                  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.2);
                }
              `,
              fragmentShader: `
                varying vec3 vNormal;
                varying vec3 vPosition;
                uniform vec3 color;
                void main() {
                  float fresnel = pow(1.2 - dot(normalize(vNormal), normalize(-vPosition)), 3.0);
                  gl_FragColor = vec4(color, fresnel * 0.9);
                }
              `,
              transparent: true,
            },
          ]}
        />
      </mesh>

      {/* Icon inside bubble */}
      <sprite 
        scale={[size * 1.2, size * 1.2, 1]}
        >
        <spriteMaterial 
          map={texture} 
          transparent
          depthWrite={false}  // don’t block other objects
          depthTest={false}   // ignore bubble depth
        />
      </sprite>
    </group>
  );
}
