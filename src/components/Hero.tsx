import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-[#18092B] py-24 overflow-hidden">
      {/* Elementos decorativos modernos */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#6B8CFF] opacity-10 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#D6FF1E] opacity-10 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-[#7B5FFF] opacity-5 rounded-full blur-lg"></div>
      </div>
      
      {/* Grid pattern sutil */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #D6FF1E 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Badge moderno */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#6B8CFF]/20 border border-[#6B8CFF]/30 mb-8">
            <span className="w-2 h-2 bg-[#D6FF1E] rounded-full mr-2 animate-pulse"></span>
            <span className="text-sm font-medium text-[#6B8CFF]">Innovación en Educación Tech</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white via-[#6B8CFF] to-[#D6FF1E] bg-clip-text text-transparent leading-tight">
            Transforma tu carrera en tech
          </h1>
          
          <p className="text-xl md:text-2xl mb-12 text-white/90 leading-relaxed max-w-3xl mx-auto">
            Más que solo cursos, <span className="text-[#D6FF1E] font-semibold">entrenamientos intensivos</span> que conectan talento latinoamericano con oportunidades globales, siempre de la mano de un equipo de mentores expertos, a través de sesiones en vivo y materiales digitales.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Link 
              href="/programs" 
              className="group relative px-8 py-4 bg-gradient-to-r from-[#7B5FFF] to-[#6B8CFF] text-white font-bold text-xl rounded-2xl shadow-2xl hover:shadow-[#7B5FFF]/25 transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10">Ver Programas</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#6B8CFF] to-[#7B5FFF] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            
            <Link 
              href="/about" 
              className="px-8 py-4 border-2 border-[#6B8CFF] text-[#6B8CFF] font-semibold text-xl rounded-2xl hover:bg-[#6B8CFF] hover:text-white transition-all duration-300"
            >
              Conoce Más
            </Link>
          </div>

          {/* Estadísticas modernas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#D6FF1E] mb-2">500+</div>
              <div className="text-white/80">Estudiantes Graduados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#6B8CFF] mb-2">85%</div>
              <div className="text-white/80">Tasa de Empleabilidad</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#7B5FFF] mb-2">20+</div>
              <div className="text-white/80">Países Conectados</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
