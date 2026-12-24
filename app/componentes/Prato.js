"use client";
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from "motion/react";

export default function Prato() {
  const reduzir = useReducedMotion();
  const { scrollY } = useScroll();
  const giro = useTransform(scrollY, [0, 700], [0, 150]);

  return (
    <MotionConfig reducedMotion="user">
      <figure className="figura">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7 }}>
          <motion.div className="prato" aria-hidden="true" style={{ rotate: reduzir ? 0 : giro }} />
        </motion.div>
        <figcaption className="legenda">
          <span>Verduras</span>
          <span>Proteínas</span>
          <span>Carboidratos</span>
        </figcaption>
      </figure>
    </MotionConfig>
  );
}
