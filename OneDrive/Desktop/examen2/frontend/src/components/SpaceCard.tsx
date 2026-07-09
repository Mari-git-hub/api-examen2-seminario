import Link from 'next/link';

interface SpaceProps {
  space: {
    id: number;
    name: string;
    description: string | null;
    location: string;
    capacity: number;
    type: string;
    pricePerHour: number;
    floor: number;
    wing: string;
  };
}

export default function SpaceCard({ space }: SpaceProps) {
  return (
    <div className="bg-[#142325] border border-[#1e3336] rounded-2xl p-5 flex flex-col justify-between shadow-lg relative group transition-all duration-300 hover:border-[#2a474b]">
      
      {/* Cabecera de la tarjeta: Badge de Tipo y Botón de Favorito */}
      <div className="flex justify-between items-center mb-4">
        <span className="bg-[#1b2f32] text-gray-300 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
          {space.type || 'SALA'}
        </span>
        <button className="h-8 w-8 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-gray-400 hover:text-red-400 transition">
          ❤️
        </button>
      </div>

      {/* Ilustración de Icono Central (Estilo Nido) */}
      <div className="h-24 w-full bg-[#0f1b1c] rounded-xl flex items-center justify-center mb-5 text-[#34d399]/40 group-hover:text-[#34d399]/70 transition-colors">
        {space.type?.toLowerCase().includes('escritorio') ? (
          <span className="text-3xl">🪑</span>
        ) : space.type?.toLowerCase().includes('auditorio') ? (
          <span className="text-3xl">🎙️</span>
        ) : (
          <span className="text-3xl">📋</span>
        )}
      </div>

      {/* Información del Espacio */}
      <div className="space-y-1">
        <h3 className="font-bold text-lg text-white tracking-tight group-hover:text-[#34d399] transition-colors">
          {space.name}
        </h3>
        <p className="text-xs text-gray-400 flex items-center gap-1">
          🔍 Piso {space.floor || 1} • Ala {space.wing || 'Norte'} • {space.capacity} pers.
        </p>
      </div>

      {/* Características / Amenities en Micro-icons */}
      <div className="flex gap-3 text-gray-500 my-4 text-xs">
        <span>📶 Wifi</span>
        <span>🖥️ Monitor</span>
        <span>🔌 Energía</span>
      </div>

      {/* Footer de la tarjeta: Calificación y Precio */}
      <div className="pt-4 border-t border-[#1e3336] flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm font-semibold text-amber-400">
          ⭐ <span className="text-white">4.8</span> <span className="text-gray-500 font-normal text-xs">(32)</span>
        </div>
        
        <div className="text-right">
          <Link href={`/spaces/${space.id}`} className="block">
            <span className="text-lg font-black text-[#34d399]">L {space.pricePerHour}</span>
            <span className="text-[10px] text-gray-500 font-normal"> /hr</span>
          </Link>
        </div>
      </div>

    </div>
  );
}