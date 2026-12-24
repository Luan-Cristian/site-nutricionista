import { nutri } from "../dados";

const mensagem = encodeURIComponent("Olá! Gostaria de agendar uma consulta.");

export default function BotaoAgendar() {
  return (
    <a className="botao" href={`https://wa.me/${nutri.whatsapp}?text=${mensagem}`} target="_blank" rel="noopener noreferrer">
      Agendar consulta
    </a>
  );
}
