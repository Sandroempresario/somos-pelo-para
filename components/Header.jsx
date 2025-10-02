import Link from "next/link";
import Topbar from "./Topbar";
import FlagPara from "./FlagPara";

/* Link do dropdown */
function DDLink({ href, children }) {
  return (
    <Link href={href} className="block px-4 py-2 text-sm hover:bg-neutral-50">
      {children}
    </Link>
  );
}

/* Dropdown com hover estável (sem sumir) */
function Dropdown({ label, children }) {
  return (
    <div className="relative group/menu">
      <button
        className="flex items-center gap-1 font-semibold text-[var(--ink)] hover:opacity-80"
        aria-haspopup="true"
      >
        {label} <span className="text-neutral-400">▾</span>
      </button>
      <div className="absolute left-0 top-full pt-3 hidden group-hover/menu:block group-focus-within/menu:block">
        <div className="w-56 rounded-xl border border-neutral-200 bg-white shadow">
          <div className="py-2">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white">
      <Topbar />

      <div className="container-p h-16 flex items-center gap-6">
        {/* Marca com bandeira do Pará */}
        <Link href="/" className="flex items-center gap-2 font-extrabold text-2xl tracking-tight flex-shrink-0">
          <FlagPara size={22} />
          <span>
            <span className="text-brand-orange">SOMOS</span> Pelo Pará
          </span>
        </Link>

        {/* Menu central estilo NOVO */}
        <nav className="mx-auto hidden md:flex items-center gap-8">
          <Dropdown label="Somos">
            <DDLink href="/conheca">Conheça</DDLink>
            <DDLink href="/diretorios">Diretórios</DDLink>
            <DDLink href="/manifesto">Manifesto</DDLink>
          </Dropdown>
          <Dropdown label="Participe">
            <DDLink href="/membro">Membro</DDLink>
            <DDLink href="/material">Material oficial</DDLink>
            <DDLink href="/contato">Contato</DDLink>
          </Dropdown>
          <Dropdown label="Acompanhe">
            <DDLink href="/noticias">Notícias</DDLink>
            <DDLink href="/eventos">Eventos</DDLink>
            <DDLink href="/videos">Vídeos</DDLink>
          </Dropdown>
        </nav>

        {/* Busca + CTAs à direita */}
        <div className="ml-auto hidden md:flex items-center gap-3">
          <button
            aria-label="Buscar"
            className="h-10 w-10 rounded-full border border-neutral-200 grid place-content-center hover:bg-neutral-50"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
          <Link href="/loja" className="px-4 h-10 rounded-xl font-bold bg-[var(--brand-orange)] text-white grid place-items-center">
            LOJA
          </Link>
          <Link href="/membro" className="px-4 h-10 rounded-xl font-bold bg-[var(--brand-green)] text-white grid place-items-center">
            MEMBRO
          </Link>
        </div>

        {/* Mobile CTA */}
        <Link href="/membro" className="md:hidden ml-auto px-4 h-10 rounded-xl font-bold bg-[var(--brand-green)] text-white grid place-items-center">
          Membro
        </Link>
      </div>
    </header>
  );
}
