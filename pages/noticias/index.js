import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Noticias(){
  return (
    <>
      <Header />
      <section className="section">
        <div className="container-p">
          <h1 className="h1">Notícias</h1>
          <p className="p-lg mt-3">
            Em breve: publicações e notas oficiais do movimento.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
