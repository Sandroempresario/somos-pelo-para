export default function Newsletter(){
  return (
    <section className="section bg-neutral-50">
      <div className="container-p grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="h2">Entre para a newsletter</h2>
          <p className="p-lg mt-2">Receba atualizações sobre ações, eventos e propostas. Sem spam.</p>
        </div>
        <form className="card p-3 flex gap-3" action="https://formsubmit.co/el/placeholder" method="POST">
          <input type="email" name="email" required placeholder="Seu e-mail" className="flex-1 border border-neutral-200 rounded-xl px-4" />
          <button className="btn btn-primary" type="submit">Assinar</button>
          <input type="hidden" name="_subject" value="Novo inscrito na newsletter - Somos Pelo Pará" />
          <input type="hidden" name="_captcha" value="false" />
        </form>
      </div>
    </section>
  );
}

