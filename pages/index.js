import Header from "../components/Header";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

export default function Home(){
  const pilares = [
    { title: "Transparência", desc: "Defesa de contas públicas claras e combate a privilégios, com foco em resultados para a população." },
    { title: "Participação", desc: "Engajamento da sociedade em decisões e fiscalização, com diálogo aberto e responsável." },
    { title: "Liberdade econômica", desc: "Ambiente favorável ao empreendedorismo e ao emprego, com menos burocracia e mais eficiência." },
  ];

  return (
    <>
      <Header />
      <Hero />
      <section className="section">
        <div className="container-p">
          <h2 className="h2 mb-6">Nossos pilares</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pilares.map((p)=> <FeatureCard key={p.title} {...p} />)}
          </div>
        </div>
      </section>
      <Newsletter />
      <Footer />
    </>
  );
}
