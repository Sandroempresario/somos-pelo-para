import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Manifesto(){
  const pontos = [
    "Somos um movimento de consciência e ação coletiva.",
    "Nosso compromisso é com as causas justas e com o cidadão.",
    "Rejeitamos velhas práticas de politicagem e dinastias no poder.",
    "Acreditamos no novo: ideias, lideranças e formas de fazer política com diálogo e verdade.",
    "Valorizamos um povo consciente, que participa e compreende o impacto de suas ações.",
    "Praticamos uma política responsável, com ações inteligentes e serenas.",
  ];
  return (
    <>
      <Header />
      <section className="section">
        <div className="container-p max-w-3xl">
          <h1 className="h1">Manifesto</h1>
          <p className="p-lg mt-4">
            Nosso chamado é por um Pará mais participativo, questionador e unido. Queremos um estado com oportunidades reais
            para quem produz, estuda e trabalha, e políticas públicas que entreguem resultados.
          </p>
          <ol className="mt-6 space-y-3 list-decimal pl-6">
            {pontos.map((t,i)=> <li key={i}>{t}</li>)}
          </ol>
        </div>
      </section>
      <Footer />
    </>
  );
}
