"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { reveal } from "@/lib/motion";

export default function MotionReveal({
  children,
  variants = reveal,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
