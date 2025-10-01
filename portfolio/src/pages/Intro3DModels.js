// import React, { Suspense } from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import { astronaut, yellowSaturnPlanet, rocket, redMercuryPlanet } from "../exports/3DModels";
// // import FloatingModel from "../components/FloatingModel";
// import AstronautFlying from "../components/AstronautFlying";
// import FloatingModel from "../components/FloatingModel";
// import Portal from "../components/Portal";

// const Intro3DSection = () => {
//     return (
// <div
//   style={{ width: "100vw", height: "100vh" }}
//   onWheel={(e) => e.stopPropagation()} // stop scrolling when over the portal canvas
//   onMouseEnter={() => (document.body.style.overflow = "hidden")} // optional: lock body scroll
//   onMouseLeave={() => (document.body.style.overflow = "auto")} // unlock when leaving canvas
// >
//             <Canvas camera={{ position: [0, 1, 8], fov: 60 }}>
//                 {/* Lights */}
//                 <ambientLight intensity={1.0} />
//                 <directionalLight position={[5, 5, 5]} intensity={2.5} />
//                 <pointLight position={[-5, 5, 5]} intensity={1.5} />
//                 <pointLight position={[0, -5, 5]} intensity={0.8} />

//                 <Suspense fallback={null}>
//                     <Portal/>



//                     {/* Astronaut floating in space */}
//                     {/* <AstronautFlying fbxPath={astronaut} scale={0.005} /> */}

//                     {/* Other wandering models */}
//                     {/* <FloatingModel fbxPath={yellowSaturnPlanet} scale={0.006} basePosition={[3, 0, 3]} wanderRadius={3} />
//                     <FloatingModel fbxPath={rocket} scale={0.004} basePosition={[-3, 1, 7]} wanderRadius={2.5} />
//                     <FloatingModel fbxPath={redMercuryPlanet} scale={0.004} basePosition={[2, -1, 8]} wanderRadius={1.5} /> */}
//                 </Suspense>

//                 <OrbitControls enableZoom={false} enablePan={false} />
//             </Canvas>
//         </div>
//     );
// };

// export default Intro3DSection;




import React, { Suspense, useRef, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import Portal from "../components/Portal";

const Intro3DSection = () => {
  const wrapperRef = useRef(null);

  return (
    <>
<div className="flex h-[50vh] lg:h-[90vh]">

{/* Fixed Canvas area */}
<div
ref={wrapperRef}
  style={{
    width: "100%",
    height: "100%",
    overflow: "hidden",
    touchAction: "none",          // stops pinch-zoom / default gestures
    overscrollBehavior: "none" // 🔑 prevents scroll chaining to body
  }}
  className=""
  onWheel={(e) => e.stopPropagation()} // stop wheel scroll from bubbling
  onScroll={(e) => e.stopPropagation()} // block scroll event
  onTouchMove={(e) => e.preventDefault()}
>
  <Canvas camera={{ position: [3, 3, 8], fov: 40 }}>
    <Suspense fallback={null}>
      <group>
        <Portal />
      </group>
    </Suspense>
  </Canvas>
</div>

</div>

    </>
  );
};

export default Intro3DSection;
