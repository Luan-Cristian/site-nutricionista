import { servicos } from "../dados";

export default function ListaServicos() {
  return (
    <ul className="servicos">
      {servicos.map((s) => (
        <li key={s.titulo}>
          <h3>{s.titulo}</h3>
          <p>{s.texto}</p>
        </li>
      ))}
    </ul>
  );
}
