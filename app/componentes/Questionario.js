"use client";
import { useState } from "react";
import { nutri } from "../dados";

const perguntas = [
  { rotulo: "Objetivo", texto: "Qual é o seu principal objetivo?", opcoes: ["Reeducação alimentar", "Emagrecimento", "Ganho de massa", "Outro"] },
  { rotulo: "Atendimento", texto: "Como prefere ser atendido?", opcoes: ["Presencial", "Online"] },
  { rotulo: "Período", texto: "Qual o melhor período para você?", opcoes: ["Manhã", "Tarde", "Noite"] },
  { rotulo: "Primeira vez", texto: "É sua primeira vez com nutricionista?", opcoes: ["Sim", "Não"] },
];

export default function Questionario() {
  const [respostas, setRespostas] = useState([]);
  const atual = perguntas[respostas.length];
  const resumo = respostas.map((r, i) => `${perguntas[i].rotulo}: ${r}`);
  const mensagem = encodeURIComponent(["Olá! Gostaria de agendar uma consulta.", ...resumo].join("\n"));

  return (
    <section>
      <h2>Agende em 4 passos</h2>
      <div className="cartao">
        {atual ? (
          <>
            <p className="passo">{respostas.length + 1} de {perguntas.length}</p>
            <h3>{atual.texto}</h3>
            <div className="opcoes">
              {atual.opcoes.map((o) => (
                <button type="button" key={o} onClick={() => setRespostas([...respostas, o])}>{o}</button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h3>Tudo pronto!</h3>
            <ul>{resumo.map((linha) => <li key={linha}>{linha}</li>)}</ul>
            <a className="botao" href={`https://wa.me/${nutri.whatsapp}?text=${mensagem}`} target="_blank" rel="noopener noreferrer">
              Concluir no WhatsApp
            </a>
          </>
        )}
        {respostas.length > 0 && (
          <button type="button" className="voltar" onClick={() => setRespostas(respostas.slice(0, -1))}>Voltar</button>
        )}
      </div>
    </section>
  );
}
