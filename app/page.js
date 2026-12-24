import BotaoAgendar from "./componentes/BotaoAgendar";
import ListaServicos from "./componentes/ListaServicos";

export default function Inicio() {
  return (
    <>
      <section className="abertura">
        <div>
          <h1>Comer bem cabe na sua rotina</h1>
          <p>Acompanhamento nutricional com um plano que respeita seu gosto, seus horários e seu bolso.</p>
          <BotaoAgendar />
        </div>
        <div className="prato" role="img" aria-label="Prato dividido entre verduras, proteínas e carboidratos" />
      </section>
      <section>
        <h2>Como posso te ajudar</h2>
        <ListaServicos />
      </section>
    </>
  );
}
