'use client';

import { useEffect, useState } from 'react';
import SpaceCard from '../components/SpaceCard';
import { apiFetch } from '../utils/api';

export default function HomePage() {
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadSpaces() {
      try {
        const data = await apiFetch('/spaces'); 
        setSpaces(data);
      } catch (err: any) {
        setError(err.message || 'No se pudieron cargar los espacios.');
      } finally {
        setLoading(false);
      }
    }
    loadSpaces();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-8 py-10">
      
      {/* Buscador Superior Ancho */}
      <div className="max-w-2xl mb-12">
        <div className="relative">
          <span className="absolute inset-y-0 left-4 flex items-center text-gray-500">🔍</span>
          <input 
            type="text" 
            placeholder="Buscar espacios por nombre o ubicación..." 
            className="w-full bg-[#142325] border border-[#1e3336] p-3 pl-12 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#34d399] transition"
          />
        </div>
      </div>

      {/* Título de la Sección */}
      <div className="mb-8">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#34d399]">Nido • Coworking</span>
        <h1 className="text-3xl font-extrabold text-white tracking-tight mt-1">Encuentra tu espacio ideal</h1>
        <p className="text-xs text-gray-400 mt-1">
          {spaces.length} espacios disponibles hoy en el campus. Filtra por tipo o por lo que necesites en la sala.
        </p>
      </div>

      {/* Filtros rápidos (Estilo Nido) */}
      <div className="flex flex-wrap gap-2 mb-8 text-xs font-semibold">
        <button className="bg-[#10b981] text-[#0f1719] px-4 py-2 rounded-xl transition">Todos</button>
        <button className="bg-[#142325] text-gray-300 border border-[#1e3336] px-4 py-2 rounded-xl hover:bg-[#1b2f32] transition">Salas</button>
        <button className="bg-[#142325] text-gray-300 border border-[#1e3336] px-4 py-2 rounded-xl hover:bg-[#1b2f32] transition">Escritorios</button>
        <button className="bg-[#142325] text-gray-300 border border-[#1e3336] px-4 py-2 rounded-xl hover:bg-[#1b2f32] transition">Auditorios</button>
      </div>

      {/* Manejo de Carga */}
      {loading && (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#10b981]"></div>
        </div>
      )}

      {/* Grid de Contenedores */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {spaces.map((space: any) => (
            <SpaceCard key={space.id} space={space} />
          ))}
        </div>
      )}
    </div>
  );
}