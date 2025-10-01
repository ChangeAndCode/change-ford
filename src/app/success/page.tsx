import Layout from '@/components/Layout';
import TestimonialCard from '@/components/TestimonialCard';
import Link from 'next/link';

const testimonios = [
  {
    nombre: 'María González',
    cargo: 'Desarrolladora Frontend',
    empresa: 'Globant',
    testimonio: 'El bootcamp me dio las herramientas necesarias para conseguir mi primer trabajo en tech. La metodología práctica y el apoyo constante fueron clave.',
    imagen: '/testimonios/maria.jpg'
  },
  {
    nombre: 'Carlos Rodríguez',
    cargo: 'Data Scientist',
    empresa: 'Mercado Libre',
    testimonio: 'La calidad de los profesores y el contenido actualizado me permitieron hacer la transición de mi carrera tradicional a la tecnología.',
    imagen: '/testimonios/carlos.jpg'
  },
  {
    nombre: 'Ana Martínez',
    cargo: 'DevOps Engineer',
    empresa: 'Rappi',
    testimonio: 'El programa de DevOps me preparó para los desafíos reales de la industria. Ahora trabajo en una de las startups más importantes de Latinoamérica.',
    imagen: '/testimonios/ana.jpg'
  }
];

const estadisticas = [
  { valor: '85%', descripcion: 'Tasa de empleabilidad' },
  { valor: '3x', descripcion: 'Incremento salarial promedio' },
  { valor: '20+', descripcion: 'Países con graduados' },
  { valor: '500+', descripcion: 'Estudiantes graduados' }
];

export default function Success() {
  return (
    <Layout>
      <div className="w-full px-4 py-16 bg-[#18092B]">
        {/* Hero Section */}
        <section className="relative max-w-6xl mx-auto text-center mb-20 px-8">
          {/* Elementos decorativos */}
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-24 h-24 bg-[#6B8CFF]/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-[#D6FF1E]/10 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative z-10 py-8">
            <div className="inline-flex items-center px-4 py-2 bg-[#6B8CFF]/20 backdrop-blur-sm rounded-full mb-8 border border-[#6B8CFF]/30">
              <div className="w-2 h-2 bg-[#D6FF1E] rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm font-medium text-[#6B8CFF] uppercase tracking-wider">Historias de Éxito</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-[#6B8CFF] to-[#D6FF1E] bg-clip-text text-transparent leading-tight">
              Casos de Éxito
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Conoce las historias de nuestros graduados que han <span className="text-[#D6FF1E] font-semibold">transformado sus carreras</span>.
            </p>
          </div>
        </section>

        {/* Testimonios */}
        <section className="mb-20 px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#6B8CFF]">Nuestros Graduados</h2>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonios.map((testimonio, index) => (
              <div key={index} className="group relative overflow-hidden h-full">
                {/* Fondo con gradiente */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#6B8CFF]/20 via-[#7B5FFF]/10 to-[#D6FF1E]/20 rounded-3xl"></div>
                
                {/* Tarjeta glassmorphism */}
                <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 hover:bg-white/15 hover:border-white/30 transition-all duration-500 h-full flex flex-col">
                  {/* Avatar */}
                  <div className="w-20 h-20 bg-gradient-to-br from-[#6B8CFF] to-[#D6FF1E] rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{testimonio.nombre.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  
                  {/* Información */}
                  <div className="text-center mb-6 flex-grow">
                    <h3 className="text-xl font-bold mb-2 text-white group-hover:text-[#D6FF1E] transition-colors duration-300">{testimonio.nombre}</h3>
                    <p className="text-[#6B8CFF] mb-2 font-medium">{testimonio.cargo}</p>
                    <p className="text-white/70 text-sm mb-4">{testimonio.empresa}</p>
                    <p className="text-white/80 leading-relaxed italic">&ldquo;{testimonio.testimonio}&rdquo;</p>
                  </div>
                  
                  {/* Indicador de éxito */}
                  <div className="flex justify-center">
                    <div className="w-8 h-8 bg-[#D6FF1E]/20 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-[#D6FF1E]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Estadísticas */}
        <section className="mb-20 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12 overflow-hidden">
              {/* Elementos decorativos de fondo */}
              <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-32 h-32 bg-[#D6FF1E]/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-[#6B8CFF]/5 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-[#7B5FFF]/5 rounded-full blur-2xl"></div>
              </div>
              
              <div className="relative z-10">
                {/* Header con badge */}
                <div className="text-center mb-12">
                  <div className="inline-flex items-center px-4 py-2 bg-[#D6FF1E]/20 backdrop-blur-sm rounded-full mb-6 border border-[#D6FF1E]/30">
                    <div className="w-2 h-2 bg-[#D6FF1E] rounded-full mr-2 animate-pulse"></div>
                    <span className="text-sm font-medium text-[#D6FF1E] uppercase tracking-wider">Números que Hablan</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nuestro Impacto</h2>
                  <p className="text-white/70 text-lg max-w-2xl mx-auto">Transformando vidas y carreras a través de la educación tecnológica de calidad</p>
                </div>

                {/* Grid de estadísticas mejorado */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {estadisticas.map((stat, index) => (
                    <div key={index} className="group text-center relative h-full">
                      {/* Contenedor glass individual */}
                      <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 hover:border-white/30 transition-all duration-500 group-hover:scale-105 h-full flex flex-col justify-between">
                        {/* Ícono decorativo */}
                        <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#D6FF1E] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        
                        {/* Número destacado */}
                        <div className="mb-4 flex-grow flex flex-col justify-center">
                          <div className="w-16 h-16 bg-gradient-to-br from-[#6B8CFF] to-[#D6FF1E] rounded-2xl mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                            <p className="text-2xl font-bold text-white">{stat.valor}</p>
                          </div>
                        </div>
                        
                        {/* Descripción */}
                        <div>
                          <p className="text-white/80 text-sm uppercase tracking-wide font-medium group-hover:text-white transition-colors duration-300">
                            {stat.descripcion}
                          </p>
                          
                          {/* Línea decorativa */}
                          <div className="w-8 h-0.5 bg-gradient-to-r from-[#6B8CFF] to-[#D6FF1E] mx-auto mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="relative px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-[#6B8CFF] to-[#D6FF1E] bg-clip-text text-transparent">
                ¿Quieres ser parte de nuestra historia de éxito?
              </h2>
              <p className="text-lg md:text-xl mb-8 text-white/90">Únete a nuestra próxima cohorte</p>
              <Link 
                href="/contact" 
                className="inline-flex items-center px-8 py-4 bg-[#D6FF1E] text-black font-bold text-xl rounded-2xl shadow-lg hover:bg-[#D6FF1E]/90 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Inscríbete Ahora
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
