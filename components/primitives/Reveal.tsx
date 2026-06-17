"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { EASE_OUT_EXPO, DURATION_SLOW } from "@/lib/animations";

type Direction = "up" | "down" | "left" | "right" | "none";

interface Props {
  children: React.ReactNode;
  delay?: number;
  direction?: Direction;
  distance?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

function getInitial(direction: Direction, distance: number) {
  switch (direction) {
    case "up": return { opacity: 0, y: distance };
    case "down": return { opacity: 0, y: -distance };
    case "left": return { opacity: 0, x: distance };
    case "right": return { opacity: 0, x: -distance };
    case "none": return { opacity: 0 };
  }
}

function getAnimate(direction: Direction) {
  switch (direction) {
    case "up":
    case "down": return { opacity: 1, y: 0 };
    case "left":
    case "right": return { opacity: 1, x: 0 };
    case "none": return { opacity: 1 };
  }
}

export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  distance = 40,
  duration = DURATION_SLOW,
  className,
  once = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "-10% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={getInitial(direction, distance)}
      animate={inView ? getAnimate(direction) : getInitial(direction, distance)}
      transition={{ duration, ease: EASE_OUT_EXPO, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
