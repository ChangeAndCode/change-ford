import Layout from '@/components/Layout';
import Link from 'next/link';

const programas = [
  {
    titulo: 'Full Stack Development',
    descripcion: 'Aprende desarrollo web completo con las últimas tecnologías',
    duracion: '16 semanas',
    nivel: 'Principiante a Avanzado',
    tecnologias: ['React', 'Node.js', 'MongoDB', 'AWS'],
    precio: '$3,999 USD',
    modalidad: 'Online en vivo'
  },
  {
    titulo: 'Data Science & AI',
    descripcion: 'Domina el análisis de datos y la inteligencia artificial',
    duracion: '20 semanas',
    nivel: 'Intermedio',
    tecnologias: ['Python', 'TensorFlow', 'SQL', 'Machine Learning'],
    precio: '$4,499 USD',
    modalidad: 'Online en vivo'
  },
  {
    titulo: 'DevOps & Cloud',
    descripcion: 'Especialízate en infraestructura y automatización',
    duracion: '14 semanas',
    nivel: 'Intermedio',
    tecnologias: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'],
    precio: '$3,999 USD',
    modalidad: 'Online en vivo'
  },
  {
    titulo: 'Product Management Tech',
    descripcion: 'Lidera productos tecnológicos de impacto',
    duracion: '12 semanas',
    nivel: 'Principiante',
    tecnologias: ['Agile', 'UX Research', 'Data Analytics', 'Product Strategy'],
    precio: '$3,499 USD',
    modalidad: 'Online en vivo'
  }
];

export default function Programs() {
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
              <span className="text-sm font-medium text-[#6B8CFF] uppercase tracking-wider">Programas Intensivos</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-[#6B8CFF] to-[#D6FF1E] bg-clip-text text-transparent leading-tight">
              Nuestros Programas
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Programas intensivos diseñados para <span className="text-[#D6FF1E] font-semibold">impulsar tu carrera en tecnología</span>.
            </p>
          </div>
        </section>

        {/* Grid de Programas */}
        <section className="px-8 mb-20">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            {programas.map((programa, index) => (
              <div key={index} className="group relative overflow-hidden h-full">
                {/* Fondo con gradiente */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#6B8CFF]/20 via-[#7B5FFF]/10 to-[#D6FF1E]/20 rounded-3xl"></div>
                
                {/* Tarjeta glassmorphism */}
                <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 hover:bg-white/15 hover:border-white/30 transition-all duration-500 h-full flex flex-col">
                  {/* Header del programa */}
                  <div className="mb-6">
                    <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-4 border border-white/30">
                      <div className="w-2 h-2 bg-[#D6FF1E] rounded-full mr-2 animate-pulse"></div>
                      <span className="text-xs font-medium text-white/90 uppercase tracking-wider">Programa Tech</span>
                    </div>
                    <h2 className="text-2xl font-bold mb-4 text-white group-hover:text-[#D6FF1E] transition-colors duration-300">{programa.titulo}</h2>
                    <p className="text-white/80 leading-relaxed">{programa.descripcion}</p>
                  </div>

                  {/* Información del programa */}
                  <div className="mb-6 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <p className="text-xs text-white/70 uppercase tracking-wide mb-1">Duración</p>
                        <p className="font-bold text-[#D6FF1E]">{programa.duracion}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-white/70 uppercase tracking-wide mb-1">Nivel</p>
                        <p className="font-bold text-white">{programa.nivel}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-white/70 uppercase tracking-wide mb-1">Precio</p>
                        <p className="font-bold text-[#6B8CFF]">{programa.precio}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-white/70 uppercase tracking-wide mb-1">Modalidad</p>
                        <p className="font-bold text-white">{programa.modalidad}</p>
                      </div>
                    </div>
                  </div>

                  {/* Tecnologías */}
                  <div className="mb-6 flex-grow">
                    <p className="text-sm text-white/70 mb-3 uppercase tracking-wide">Tecnologías principales:</p>
                    <div className="flex flex-wrap gap-2">
                      {programa.tecnologias.map((tech, techIndex) => (
                        <span key={techIndex} className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm border border-white/30 hover:bg-white/30 transition-colors duration-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Botón */}
                  <Link 
                    href="/contact" 
                    className="group/btn relative w-full mt-auto py-4 px-6 bg-white/20 backdrop-blur-sm text-white font-semibold text-lg rounded-2xl border border-white/30 hover:bg-white/30 hover:border-white/50 transition-all duration-300 flex items-center justify-center space-x-3 overflow-hidden"
                  >
                    <span className="relative z-10">Solicitar Información</span>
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
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="relative px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-[#6B8CFF] to-[#D6FF1E] bg-clip-text text-transparent">
                ¿No encuentras el programa ideal?
              </h2>
              <p className="text-lg md:text-xl mb-8 text-white/90">Contáctanos para una asesoría personalizada</p>
              <Link 
                href="/contact" 
                className="inline-flex items-center px-8 py-4 bg-[#D6FF1E] text-black font-bold text-xl rounded-2xl shadow-lg hover:bg-[#D6FF1E]/90 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Agenda una Llamada
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
