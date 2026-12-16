"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Re-mounts on every navigation (unlike the layout), so each page's content
 * eases in slowly while the background flowers grow in again behind it.
 */
export default function MainTemplate({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}
