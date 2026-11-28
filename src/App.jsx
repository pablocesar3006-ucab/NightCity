import { useState } from 'react';
import { localesMock } from './data/locales';
import PlaceCard from './components/PlaceCard';

export default function App() {
  const [busqueda, setBusqueda] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState('todas');

  const localesFiltrados = localesMock.filter((local) => {
    const coincideTexto =
      local.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      local.zona.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCategoria =
      categoriaActiva === 'todas' || local.categoria === categoriaActiva;
    return coincideTexto && coincideCategoria;
  });

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-5 max-w-2xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold text-purple-400">Night City</h1>
        <p className="text-zinc-400 text-sm">Planes, rumba y comida nocturna en Maracay</p>
      </header>

      <input
        type="text"
        placeholder="Buscar local o zona (ej. Las Delicias)..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 mb-4 focus:outline-none focus:border-purple-500"
      />

      <div className="flex gap-2 overflow-x-auto pb-3 mb-4">
        {[
          { id: 'todas', label: 'Todos' },
          { id: 'discoteca', label: 'Discotecas' },
          { id: 'musica_vivo', label: 'Música en vivo' },
          { id: 'comida_rapida', label: 'Comida' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategoriaActiva(cat.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${
              categoriaActiva === cat.id
                ? 'bg-purple-600 text-white'
                : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {localesFiltrados.map((local) => (
          <PlaceCard key={local.id} local={local} />
        ))}
      </div>
    </div>
  );
}