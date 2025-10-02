import Link from "next/link";

export default function Topbar(){
  return (
    <div className="w-full bg-[var(--brand-orange)] text-white">
      <div className="container-p h-10 flex items-center justify-end gap-5 text-sm font-semibold">
        {/* substitua/oculte os itens que não fizerem sentido */}
        <Link href="/membro" className="flex items-center gap-2 hover:opacity-90">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-5 0-9 2.5-9 5.5A1.5 1.5 0 0 0 4.5 21h15A1.5 1.5 0 0 0 21 19.5C21 16.5 17 14 12 14Z"/></svg>
          Membro
        </Link>
        <span className="opacity-40">|</span>
        <Link href="/loja" className="flex items-center gap-2 hover:opacity-90">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9h18l-1 11H4Zm16-4H5l-2 4h18Z"/></svg>
          Loja
        </Link>
        <span className="opacity-40">|</span>
        <Link href="/area-do-membro" className="flex items-center gap-2 hover:opacity-90">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 2 7v2h20V7Zm9 6H3v11h18Z"/></svg>
          Espaço SPP
        </Link>
      </div>
    </div>
  );
}
