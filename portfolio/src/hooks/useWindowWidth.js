import { useState, useEffect } from "react";

/**
 * Returns the current window inner width and updates on resize.
 * Replaces the duplicated resize-listener pattern across multiple components.
 */
export function useWindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  return width;
}
