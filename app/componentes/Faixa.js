// Troque pelas especialidades reais
const itens = ["Nutrição clínica", "Reeducação alimentar", "Nutrição esportiva", "Atendimento online"];

export default function Faixa() {
  return (
    <div className="faixa">
      <div className="trilho">
        {[0, 1, 2, 3].map((copia) => (
          <ul key={copia} aria-hidden={copia > 0}>
            {itens.map((item) => <li key={item}>{item}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}
