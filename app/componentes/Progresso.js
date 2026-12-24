"use client";
import { motion, useScroll } from "motion/react";

export default function Progresso() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="progresso" style={{ scaleX: scrollYProgress }} />;
}
