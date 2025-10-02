import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Diretorios(){
  const lista = [
    { regiao: "Região Metropolitana", contatos: "Belém e Ananindeua" },
    { regiao: "Nordeste Paraense", contatos: "Castanhal e região" },
    { regiao: "Sudoeste", contatos: "Marabá e região" },
  ];
  return (
    <>
      <Header />
      <section className="section">
        <div className="container-p">
          <h1 className="h1">Diretórios</h1>
          <p className="p-lg mt-3">Mapa de núcleos e pontos de apoio do movimento no Pará.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {lista.map((i)=> (
              <div className="card p-6" key={i.regiao}>
                <div className="font-bold">{i.regiao}</div>
                <div className="mt-2 text-neutral-700">{i.contatos}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
