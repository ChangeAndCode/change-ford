import Link from 'next/link';

interface ProgramCardProps {
  titulo: string;
  descripcion: string;
  duracion: string;
  nivel: string;
}

export default function ProgramCard({ titulo, descripcion, duracion, nivel }: ProgramCardProps) {
  const slug = titulo.toLowerCase().replace(/\s+/g, '-');
  
  return (
    <div className="group relative overflow-hidden">
      {/* Fondo con gradiente */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#6B8CFF]/20 via-[#7B5FFF]/10 to-[#D6FF1E]/20 rounded-3xl"></div>
      
      {/* Tarjeta glassmorphism */}
      <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 h-full flex flex-col hover:bg-white/15 hover:border-white/30 transition-all duration-500">
        {/* Elementos decorativos de fondo */}
        <div className="absolute top-4 right-4 w-20 h-20 bg-[#6B8CFF]/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-4 left-4 w-16 h-16 bg-[#D6FF1E]/20 rounded-full blur-xl"></div>
        
        {/* Badge de innovación glass */}
        <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6 border border-white/30">
          <div className="w-2 h-2 bg-[#D6FF1E] rounded-full mr-2 animate-pulse"></div>
          <span className="text-xs font-medium text-white/90 uppercase tracking-wider">Innovación Tech</span>
        </div>

        <h3 className="text-2xl font-bold mb-4 text-white leading-tight group-hover:text-[#D6FF1E] transition-colors duration-300">
          {titulo}
        </h3>
        
        <p className="mb-8 flex-1 text-white/80 leading-relaxed text-base">
          {descripcion}
        </p>
        
        {/* Información en contenedor glass */}
        <div className="mb-8 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
          <div className="flex justify-between items-center">
            <div className="text-center">
              <div className="text-lg font-bold text-[#D6FF1E] mb-1">{duracion}</div>
              <div className="text-xs text-white/70 uppercase tracking-wide">Duración</div>
            </div>
            <div className="w-px h-12 bg-white/30"></div>
            <div className="text-center">
              <div className="text-lg font-bold text-white mb-1">{nivel}</div>
              <div className="text-xs text-white/70 uppercase tracking-wide">Nivel</div>
            </div>
          </div>
        </div>
        
        {/* Botón glass con efecto */}
        <Link 
          href={`/programs/${slug}`}
          className="group/btn relative w-full mt-auto py-4 px-6 bg-white/20 backdrop-blur-sm text-white font-semibold text-lg rounded-2xl border border-white/30 hover:bg-white/30 hover:border-white/50 transition-all duration-300 flex items-center justify-center space-x-3 overflow-hidden"
        >
          <span className="relative z-10">Explorar Programa</span>
          <svg className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
          
          {/* Efecto de brillo glass */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
        </Link>
        
        {/* Indicador de innovación */}
        <div className="absolute top-6 right-6 w-3 h-3 bg-[#D6FF1E] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping"></div>
      </div>
    </div>
  );
}
