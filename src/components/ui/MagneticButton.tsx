"use client";

import { useRef, ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  as?: "button" | "a";
  href?: string;
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  type = "button",
  disabled = false,
  as = "button",
  href,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 150, damping: 18, mass: 0.1 });
  const springY = useSpring(my, { stiffness: 150, damping: 18, mass: 0.1 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    mx.set((e.clientX - cx) * 0.35);
    my.set((e.clientY - cy) * 0.35);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const Tag = (as === "a" ? motion.a : motion.button) as any;

  return (
    <div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="inline-flex">
      <Tag
        style={{ x: springX, y: springY }}
        onClick={onClick}
        type={as === "button" ? type : undefined}
        href={href}
        disabled={disabled}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}
