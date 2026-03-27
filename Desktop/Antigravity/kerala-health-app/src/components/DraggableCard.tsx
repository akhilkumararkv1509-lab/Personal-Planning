"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface DraggableCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  initialX?: number;
  initialY?: number;
  rotationIntensity?: number;
}

export function DraggableCard({
  children,
  className = "",
  delay = 0,
  initialX = 0,
  initialY = 0,
  rotationIntensity = 10,
}: DraggableCardProps) {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -300, right: 300, top: -300, bottom: 300 }}
      dragElastic={0.2}
      dragTransition={{ bounceStiffness: 100, bounceDamping: 10 }}
      initial={{ y: initialY + 50, x: initialX, opacity: 0 }}
      animate={{ 
        y: [initialY, initialY - 15, initialY],
        x: [initialX, initialX + 10, initialX],
        rotate: [0, rotationIntensity, -rotationIntensity, 0],
        opacity: 1 
      }}
      transition={{
        opacity: { duration: 0.8, delay },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.5,
        },
        x: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.5,
        },
        rotate: {
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.2,
        }
      }}
      whileHover={{ scale: 1.05, cursor: "grab" }}
      whileDrag={{ scale: 1.1, cursor: "grabbing" }}
      className={`absolute glass-card p-6 rounded-2xl shadow-xl border border-white/20 backdrop-blur-md ${className}`}
    >
      {children}
    </motion.div>
  );
}
