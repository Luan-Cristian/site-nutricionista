"use client";
import { useEffect, useState } from "react";
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from "motion/react";
import "./prato.css";

// Cada item: [arquivo, nome, zoom, ponto central do zoom]
// zoom: 1 é a foto normal; quanto maior o número, mais perto
const grupos = {
  verduras: [["salada", "Salada verde", 1.6, "50% 48%"], ["brocolis", "Brócolis", 1.4, "50% 50%"], ["legumes", "Legumes", 1.4, "50% 50%"]],
  proteinas: [["carne", "Carne bovina", 1.6, "75% 40%"], ["frango", "Frango grelhado", 1.6, "50% 50%"], ["peixe", "Peixe", 1.9, "55% 53%"]],
  carboidratos: [["arroz", "Arroz", 2.3, "50% 49%"], ["batata-doce", "Batata-doce", 1.4, "35% 50%"], ["massa", "Massa", 2.6, "50% 50%"]],
};
const CHAVE = "ultimo-prato";

function sortear() {
  let anterior = {};
  try { anterior = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch {}
  return Object.fromEntries(
    Object.entries(grupos).map(([grupo, itens]) => {
      const opcoes = itens.filter(([arquivo]) => arquivo !== anterior[grupo]);
      return [grupo, opcoes[Math.floor(Math.random() * opcoes.length)][0]];
    })
  );
}

export default function Prato() {
  const reduzir = useReducedMotion();
  const { scrollY } = useScroll();
  const giro = useTransform(scrollY, [0, 700], [0, 150]);
  const [escolha, setEscolha] = useState(null);

  // Sorteia no navegador, a cada vez que o prato aparece
  useEffect(() => { setEscolha(sortear()); }, []);
  useEffect(() => {
    if (!escolha) return;
    try { localStorage.setItem(CHAVE, JSON.stringify(escolha)); } catch {}
  }, [escolha]);

  const nome = (grupo, padrao) =>
    grupos[grupo].find(([arquivo]) => arquivo === escolha?.[grupo])?.[1] ?? padrao;

  return (
    <MotionConfig reducedMotion="user">
      <figure className="figura">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7 }}>
          <motion.div className="prato" aria-hidden="true" style={{ rotate: reduzir ? 0 : giro }}>
            {Object.keys(grupos).map((grupo) => {
              const [arquivo, , zoom, foco] = grupos[grupo].find(([a]) => a === escolha?.[grupo]) ?? [];
              return (
                <div key={grupo} className={`porcao ${grupo}`}>
                  {arquivo && (
                    <div className="foto" style={{ backgroundImage: `url(/prato/${arquivo}.jpg)`, transform: `scale(${zoom})`, transformOrigin: foco }} />
                  )}
                </div>
              );
            })}
          </motion.div>
        </motion.div>
        <figcaption className="legenda">
          <span>{nome("verduras", "Verduras")}</span>
          <span>{nome("proteinas", "Proteínas")}</span>
          <span>{nome("carboidratos", "Carboidratos")}</span>
        </figcaption>
      </figure>
    </MotionConfig>
  );
}
