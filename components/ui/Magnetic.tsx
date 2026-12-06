"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const boundsRef = useRef<{ height: number; width: number; left: number; top: number } | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const updateBounds = () => {
    if (!ref.current) return;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    boundsRef.current = { height, width, left, top };
  };

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!boundsRef.current) updateBounds();
    const bounds = boundsRef.current;
    if (!bounds) return;

    const middleX = e.clientX - (bounds.left + bounds.width / 2);
    const middleY = e.clientY - (bounds.top + bounds.height / 2);

    // The multiplier (0.3) dictates how strong the magnetic pull is
    setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
  };

  const reset = () => {
    boundsRef.current = null;
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.div
      style={{ position: "relative", display: "inline-flex" }}
      ref={ref}
      onMouseEnter={updateBounds}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      // Spring physics for that highly premium "snap back" effect
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
}