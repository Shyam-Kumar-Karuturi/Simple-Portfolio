// import { useRef, useMemo } from "react";
// import { useFrame } from "@react-three/fiber";
// import { Html } from "@react-three/drei";

// export default function FloatingBubble({ icon, label, link, size = 80 }) {
//   const bubbleRef = useRef();

//   // Lock a random position only once
//   const randomPos = useMemo(() => ([
//     (Math.random() - 0.5) * 4, // x in [-2, 2]
//     Math.random() * 2,     // y in [1, 3]
//     (Math.random() - 0.5) * 2, // z in [-1, 1]
//   ]), []);

//   // Floating effect
//   useFrame(({ clock }) => {
//     if (bubbleRef.current) {
//       bubbleRef.current.position.y =
//         randomPos[1] + Math.sin(clock.elapsedTime + randomPos[0]) * 0.3;
//     }
//   });

//   return (
//     <group ref={bubbleRef} position={randomPos}>
//       <Html
//         center
//         transform   // <--- makes it respect 3D scaling
//         distanceFactor={4} // <--- keeps it visible even far from camera
//         zIndexRange={[10, 20]} // <--- force on top of baked mesh
//       >
//         <a
//           href={link}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="flex items-center justify-center rounded-full bg-white shadow-lg border-2 border-blue-400"
//           style={{
//             width: size,
//             height: size,
//           }}
//         >
//           <img src={icon} alt={label} className="w-2/3 h-2/3 object-contain" />
//         </a>
//       </Html>
//     </group>
//   );
// }


import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import BubbleEffect from "./BubbleEffect";

export default function FloatingBubbleEffect({
  icon,
  label,
  link,
  size = 80,
}) {
  const bubbleRef = useRef();

  // lock random starting position
  const randomPos = useMemo(
    () => [
      (Math.random() - 0.5) * 4, // x
      Math.random() * 2 + 1,     // y
      (Math.random() - 0.5) * 2, // z
    ],
    []
  );

  // floating animation
  useFrame(({ clock }) => {
    if (bubbleRef.current) {
      bubbleRef.current.position.y =
        randomPos[1] + Math.sin(clock.elapsedTime + randomPos[0]) * 0.3;
    }
  });

  return (
    <group ref={bubbleRef} position={randomPos}>
      <Html
        center
        transform
        distanceFactor={4}
        zIndexRange={[10, 20]}
      >
        <BubbleEffect
          isActive={false}
          setActiveSection={() => window.open(link, "_blank")}
          label={label}
          icon={icon}
        />
      </Html>
    </group>
  );
}
