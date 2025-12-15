import React, { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import Portal from "../components/3d/Portal";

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
            touchAction: "none", // stops pinch-zoom / default gestures
            overscrollBehavior: "none", // 🔑 prevents scroll chaining to body
          }}
          className=""
          onWheel={(e) => e.stopPropagation()} // stop wheel scroll from bubbling
          onScroll={(e) => e.stopPropagation()} // block scroll event
          onTouchMove={(e) => e.preventDefault()}
        >
          <Canvas camera={{ position: [3, 3, 8], fov: 40 }}>
            <group>
              <Suspense>
                <Portal />
              </Suspense>
            </group>
          </Canvas>
        </div>
      </div>
    </>
  );
};

export default Intro3DSection;
