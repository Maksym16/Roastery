"use client";

import { motion } from "motion/react";
import { page } from "@/lib/motion";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div variants={page} initial="hidden" animate="show">
      {children}
    </motion.div>
  );
}
