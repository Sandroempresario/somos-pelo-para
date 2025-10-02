import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Eventos(){
  return (
    <>
      <Header />
      <section className="section">
        <div className="container-p">
          <h1 className="h1">Eventos</h1>
          <p className="p-lg mt-3">Calendário de encontros, mobilizações e ações locais. (Podemos embutir Google Calendar.)</p>
        </div>
      </section>
      <Footer />
    </>
  );
}
