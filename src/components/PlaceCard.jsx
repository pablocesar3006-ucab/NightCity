import { estaAbiertoAhora } from '../utils/schedule';

export default function PlaceCard({ local, distanciaKm }) {
  const abierto = estaAbiertoAhora(local.hora_apertura, local.hora_cierre);

  return (
    <div
      className={`rounded-2xl p-4 border transition ${
        local.es_destacado
          ? 'bg-zinc-900 border-purple-500/60 shadow-lg shadow-purple-950/30'
          : 'bg-zinc-900/80 border-zinc-800'
      }`}
    >
      {/* Encabezado: Categoría + Destacado + Estado Abierto/Cerrado */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider font-semibold text-purple-400">
            {local.categoria.replace('_', ' ')}
          </span>
          {local.es_destacado && (
            <span className="text-[11px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full font-medium">
              ★ Destacado
            </span>
          )}
        </div>

        <span
          className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
            abierto
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
              : 'bg-zinc-800 text-zinc-400'
          }`}
        >
          {abierto ? '● Abierto ahora' : 'Cerrado'}
        </span>
      </div>

      {/* Nombre y ubicación */}
      <h2 className="text-lg font-bold text-white">{local.nombre}</h2>
      <p className="text-sm text-zinc-400 mt-0.5">
        {local.zona} • {local.horario}
        {distanciaKm !== null && distanciaKm !== undefined && (
          <span className="text-purple-300 font-medium"> • A {distanciaKm} km</span>
        )}
      </p>

      {/* Promoción */}
      {local.promo && (
        <div className="mt-3 text-sm bg-purple-950/50 border border-purple-700/40 text-purple-200 px-3 py-2 rounded-xl">
          🔥 {local.promo}
        </div>
      )}

      {/* Evento / Entradas (ideal para discotecas y música en vivo) */}
      {local.evento && (
        <div className="mt-2 text-sm bg-zinc-800/80 text-zinc-200 px-3 py-2 rounded-xl">
          🎟️ {local.evento}
        </div>
      )}
    </div>
  );
}