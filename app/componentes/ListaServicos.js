"use client";
import { motion, MotionConfig } from "motion/react";
import { servicos } from "../dados";

export default function ListaServicos() {
  return (
    <MotionConfig reducedMotion="user">
      <ul className="servicos">
        {servicos.map((s, i) => (
          <motion.li
            key={s.titulo}
            initial={{ opacity: 0, x: -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
          >
            <h3>{s.titulo}</h3>
            <p>{s.texto}</p>
          </motion.li>
        ))}
      </ul>
    </MotionConfig>
  );
}
