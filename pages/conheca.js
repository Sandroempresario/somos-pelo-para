import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Conheca(){
  return (
    <>
      <Header />
      <section className="section">
        <div className="container-p max-w-3xl">
          <h1 className="h1">Conheça o Somos Pelo Pará</h1>
          <p className="p-lg mt-4">
            Somos um movimento cívico independente, nascido para unir paraenses em torno de um futuro mais justo e digno.
            Valorizamos integridade, diálogo, responsabilidade fiscal e soluções de impacto para problemas reais.
          </p>

          <div className="mt-10 grid gap-6">
            <div className="card p-6">
              <div className="font-bold text-lg">Quem somos</div>
              <p className="mt-2">Um coletivo que acredita em novas ideias, novas lideranças e novas práticas: política com verdade, coragem e foco no cidadão.</p>
            </div>

            <div className="card p-6">
              <div className="font-bold text-lg">O que defendemos</div>
              <ul className="list-disc pl-5 mt-2 space-y-2">
                <li>Livre iniciativa e ambiente próspero para empreender.</li>
                <li>Gestão pública eficiente, transparente e responsável.</li>
                <li>Respeito às liberdades individuais e à pluralidade.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
