"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

interface AntiGravitySpaceProps {
  children: React.ReactNode;
  className?: string;
}

export function AntiGravitySpace({ children, className = "" }: AntiGravitySpaceProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full perspective-1000 ${className}`}
    >
      {/* 
        This wrapper creates a 3D perspective context for the anti-gravity elements.
        The actual drifting/floating is handled by the individual draggable cards.
      */}
      {children}
    </div>
  );
}
