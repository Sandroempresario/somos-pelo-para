import Link from "next/link";

export default function Hero(){
  return (
    <section className="section">
      <div className="container-p grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="badge">Movimento cívico</span>
          <h1 className="h1 mt-4">Por um Pará livre, justo e próspero</h1>
          <p className="p-lg mt-4">
            Transparência, participação e soluções para problemas reais. Junte-se ao movimento e ajude a construir um futuro melhor para todos os paraenses.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Link href="/membro" className="btn btn-primary">Ser membro</Link>
            <Link href="/conheca" className="btn btn-outline">Conheça o movimento</Link>
          </div>
        </div>

        <div className="card p-6">
          <div className="h-full rounded-2xl overflow-hidden">
            {/* Espaço para imagem/arte do Allen ou banner institucional */}
            <div className="aspect-[16/11] bg-neutral-100 grid place-content-center text-neutral-400">
              Banner institucional (16:11)
            </div>
          </div>
          <div className="mt-4 text-sm text-neutral-600">
            Fundador: <strong>Allen Pelo Pará</strong> (@allenpelopara).
          </div>
        </div>
      </div>
    </section>
  );
}
