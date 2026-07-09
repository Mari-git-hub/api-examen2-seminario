import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="border-b border-[#1e2e32] bg-[#0f1719]/80 backdrop-blur-md sticky top-0 z-50 px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        {/* Isotipo simulado de Nido */}
        <div className="bg-[#10b981] p-1.5 rounded-lg text-[#0f1719] font-black text-xs">
          N
        </div>
        <Link href="/" className="text-xl font-bold tracking-tight text-white">
          Nido
        </Link>
      </div>
      
      <div className="flex items-center gap-6 text-sm font-medium text-gray-400">
        <Link href="/" className="text-[#10b981] hover:text-[#34d399] transition">Explorar</Link>
        <Link href="/reservas" className="hover:text-white transition">Mis reservas</Link>
        <Link href="/favoritos" className="hover:text-white transition">Favoritos</Link>
        <Link href="/login" className="bg-[#1e2e32] text-[#34d399] border border-[#2d464c] px-4 py-2 rounded-xl hover:bg-[#10b981] hover:text-[#0f1719] transition duration-200 font-semibold">
          Iniciar Sesión
        </Link>
      </div>
    </nav>
  );
}