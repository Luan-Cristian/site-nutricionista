import Link from "next/link";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import BotaoAgendar from "./componentes/BotaoAgendar";
import { nutri } from "./dados";
import Progresso from "./componentes/Progresso";
import "./globals.css";

const titulo = Bricolage_Grotesque({ subsets: ["latin"], variable: "--titulo" });
const texto = Figtree({ subsets: ["latin"], variable: "--texto" });

export const metadata = {
  title: `${nutri.nome} | Nutricionista`,
  description: "Atendimento nutricional presencial e online. Agende pelo WhatsApp.",
};

export default function Layout({ children }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body>
        <Progresso />
        <header className="topo">
          <Link href="/" className="marca">{nutri.nome}</Link>
          <nav>
            <Link href="/">Início</Link>
            <Link href="/sobre">Sobre</Link>
            <Link href="/servicos">Serviços</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="rodape">
          <p>{nutri.nome}, nutricionista, {nutri.crn}</p>
          <BotaoAgendar />
        </footer>
      </body>
    </html>
  );
}
