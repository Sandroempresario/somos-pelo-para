export default function Footer(){
  return (
    <footer className="mt-16 bg-[var(--brand-green)] text-white">
      <div className="container-p py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="font-extrabold text-xl mb-3">
            <span className="text-white/90">SOMOS</span> Pelo Pará
          </div>
          <p className="text-white/80">
            Movimento cívico paraense por transparência, participação e soluções reais.
          </p>
        </div>

        <div>
          <div className="font-semibold mb-3 uppercase tracking-wide text-white/90">Institucional</div>
          <ul className="space-y-2">
            <li><a href="/conheca" className="hover:opacity-90 text-white">Conheça</a></li>
            <li><a href="/manifesto" className="hover:opacity-90 text-white">Manifesto</a></li>
            <li><a href="/diretorios" className="hover:opacity-90 text-white">Diretórios</a></li>
          </ul>
        </div>

        <div>
          <div className="font-semibold mb-3 uppercase tracking-wide text-white/90">Conteúdos</div>
          <ul className="space-y-2">
            <li><a href="/noticias" className="hover:opacity-90 text-white">Notícias</a></li>
            <li><a href="/eventos" className="hover:opacity-90 text-white">Eventos</a></li>
            <li><a href="/material" className="hover:opacity-90 text-white">Material oficial</a></li>
          </ul>
        </div>

        <div>
          <div className="font-semibold mb-3 uppercase tracking-wide text-white/90">Participe</div>
          <ul className="space-y-2">
            <li><a href="/membro" className="hover:opacity-90 text-white">Seja membro</a></li>
            <li><a href="/contato" className="hover:opacity-90 text-white">Contato</a></li>
            <li>
              <a href="https://www.instagram.com/somospelopara/" target="_blank" rel="noreferrer" className="hover:opacity-90 text-white">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="py-6 border-t border-white/15 text-center text-white/80 text-sm">
        © {new Date().getFullYear()} Somos Pelo Pará. Todos os direitos reservados.
      </div>
    </footer>
  );
}
