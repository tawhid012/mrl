"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, useSpring, motion } from "framer-motion";

export function CursorSpotlight() {
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const springX = useSpring(cursorX, { damping: 20, stiffness: 120, mass: 0.5 });
  const springY = useSpring(cursorY, { damping: 20, stiffness: 120, mass: 0.5 });

  useEffect(() => {
    // Only on desktop
    if (typeof window === "undefined" || window.innerWidth < 1024) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block"
      aria-hidden
    >
      <motion.div
        style={{
          left: springX,
          top: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="absolute w-[400px] h-[400px] rounded-full bg-[#C8A03B]/[0.04] blur-[80px]"
      />
    </motion.div>
  );
}
