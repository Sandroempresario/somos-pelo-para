import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Membro(){
  return (
    <>
      <Header />
      <section className="section">
        <div className="container-p max-w-2xl">
          <h1 className="h1">Membro</h1>
          <p className="p-lg mt-3">
            Faça parte do movimento. Preencha seus dados para participar dos núcleos, receber a newsletter e contribuir com ações locais.
          </p>

          <form className="card p-6 mt-6 grid gap-4" action="https://formsubmit.co/el/placeholder" method="POST">
            <div className="grid sm:grid-cols-2 gap-4">
              <input className="border border-neutral-200 rounded-xl px-4 py-3" name="nome" placeholder="Nome completo" required />
              <input className="border border-neutral-200 rounded-xl px-4 py-3" name="idade" type="number" min="12" max="120" placeholder="Idade" />
              <input className="border border-neutral-200 rounded-xl px-4 py-3" name="email" type="email" placeholder="E-mail" required />
              <input className="border border-neutral-200 rounded-xl px-4 py-3" name="whatsapp" placeholder="WhatsApp (DDD + número)" />
              <input className="border border-neutral-200 rounded-xl px-4 py-3" name="cidade" placeholder="Cidade" />
              <input className="border border-neutral-200 rounded-xl px-4 py-3" name="bairro" placeholder="Bairro" />
              <input className="border border-neutral-200 rounded-xl px-4 py-3" name="cpf" placeholder="CPF" />
              <select className="border border-neutral-200 rounded-xl px-4 py-3" name="genero" defaultValue="">
                <option value="" disabled>Gênero</option>
                <option value="Feminino">Feminino</option>
                <option value="Masculino">Masculino</option>
                <option value="Outro">Outro</option>
                <option value="Prefiro não declarar">Prefiro não declarar</option>
              </select>
            </div>

            <textarea className="border border-neutral-200 rounded-xl px-4 py-3" name="como_ajudar" rows="4" placeholder="Como você gostaria de ajudar?" />

            <div className="flex items-center gap-3">
              <button className="btn btn-primary" type="submit">Quero ser membro</button>
              <span className="text-sm text-neutral-600">Ao enviar, você concorda em receber comunicações do movimento.</span>
            </div>

            <input type="hidden" name="_subject" value="Novo membro – Somos Pelo Pará" />
            <input type="hidden" name="_captcha" value="false" />
          </form>
        </div>
      </section>
      <Footer />
    </>
  );
}
