import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Material(){
  return (
    <>
      <Header />
      <section className="section">
        <div className="container-p">
          <h1 className="h1">Material oficial</h1>
          <p className="p-lg mt-3">Baixe artes, logos e templates padronizados do movimento.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {Array.from({length:6}).map((_,i)=> (
              <a key={i} className="card p-6 hover:opacity-80" href="#">
                Pacote #{i+1}
              </a>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
