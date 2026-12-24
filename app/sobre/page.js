import BotaoAgendar from "../componentes/BotaoAgendar";
import { nutri } from "../dados";

export default function Sobre() {
  return (
    <section className="leitura">
      <h1>Sobre {nutri.nome}</h1>
      <p>Texto de exemplo: conte aqui a formação, as especializações e a forma de atender.</p>
      <p>Registro profissional: {nutri.crn}</p>
      <BotaoAgendar />
    </section>
  );
}
