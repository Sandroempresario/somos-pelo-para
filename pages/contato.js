import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Contato(){
  return (
    <>
      <Header />
      <section className="section">
        <div className="container-p max-w-2xl">
          <h1 className="h1">Contato</h1>
          <p className="p-lg mt-3">
            Fale com a equipe do movimento para apoiar, sugerir pautas e organizar ações locais.
          </p>

          <form className="card p-6 mt-6 grid gap-4" action="https://formsubmit.co/el/placeholder" method="POST">
            <input className="border border-neutral-200 rounded-xl px-4 py-3" name="nome" placeholder="Nome" required />
            <input className="border border-neutral-200 rounded-xl px-4 py-3" name="email" type="email" placeholder="E-mail" required />
            <textarea className="border border-neutral-200 rounded-xl px-4 py-3" name="mensagem" rows="5" placeholder="Mensagem" required />
            <button className="btn btn-primary" type="submit">Enviar mensagem</button>
            <input type="hidden" name="_subject" value="Contato – Somos Pelo Pará" />
            <input type="hidden" name="_captcha" value="false" />
          </form>
        </div>
      </section>
      <Footer />
    </>
  );
}
