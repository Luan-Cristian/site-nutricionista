import BotaoAgendar from "./componentes/BotaoAgendar";
import ListaServicos from "./componentes/ListaServicos";
import Prato from "./componentes/Prato";
import Faixa from "./componentes/Faixa";
import Questionario from "./componentes/Questionario";
import Perguntas from "./componentes/Perguntas";

export default function Inicio() {
  return (
    <>
      <section className="abertura">
        <div>
          <h1>Comer bem cabe na sua rotina</h1>
          <p>Acompanhamento nutricional com um plano que respeita seu gosto, seus horários e seu bolso.</p>
          <BotaoAgendar />
        </div>
        <Prato />
      </section>
      <Faixa />
      <section>
        <h2>Como posso te ajudar</h2>
        <ListaServicos />
      </section>
      <Questionario />
      <Perguntas />
    </>
  );
}
