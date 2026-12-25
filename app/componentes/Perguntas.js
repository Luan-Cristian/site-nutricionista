// Respostas de exemplo: confirme cada uma com o nutricionista
const perguntas = [
  ["Como faço para agendar?", "Toque em Agendar consulta e envie a mensagem pelo WhatsApp."],
  ["Tem consulta online?", "Sim, por videochamada."],
  ["Onde é o atendimento presencial?", "Endereço a confirmar."],
  ["O que levar na primeira consulta?", "Se tiver, exames recentes e a lista de medicamentos e suplementos que usa."],
];

export default function Perguntas() {
  return (
    <section className="leitura">
      <h2>Perguntas frequentes</h2>
      <div>
        {perguntas.map(([pergunta, resposta]) => (
          <details key={pergunta}>
            <summary>{pergunta}</summary>
            <p>{resposta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
