import Layout from '@/components/Layout';
import Link from 'next/link';

const valores = [
  {
    titulo: 'Excelencia',
    descripcion: 'Compromiso con la calidad educativa y resultados medibles'
  },
  {
    titulo: 'Innovación',
    descripcion: 'Contenido actualizado y metodologías modernas de aprendizaje'
  },
  {
    titulo: 'Comunidad',
    descripcion: 'Red de profesionales y oportunidades de networking'
  }
];

const equipo = [
  {
    nombre: 'Dr. Juan Pérez',
    cargo: 'Director Académico',
    bio: 'PhD en Computer Science con 15 años de experiencia en educación tecnológica'
  },
  {
    nombre: 'Dra. María López',
    cargo: 'Directora de Programas',
    bio: 'Especialista en metodologías de aprendizaje y desarrollo curricular'
  },
  {
    nombre: 'Carlos Martínez',
    cargo: 'Director de Empleabilidad',
    bio: 'Experto en relaciones con empresas y desarrollo profesional'
  }
];

export default function About() {
  return (
    <Layout>
      <div className="w-full px-4 py-16 bg-[#18092B]">
        {/* Hero Section */}
        <section className="relative w-full max-w-6xl mx-auto text-center mb-20 px-8">
          {/* Elementos decorativos */}
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-24 h-24 bg-[#6B8CFF]/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-[#D6FF1E]/10 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative z-10 py-8">
            <div className="inline-flex items-center px-4 py-2 bg-[#6B8CFF]/20 backdrop-blur-sm rounded-full mb-8 border border-[#6B8CFF]/30">
              <div className="w-2 h-2 bg-[#D6FF1E] rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm font-medium text-[#6B8CFF] uppercase tracking-wider">Conoce Nuestra Historia</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-[#6B8CFF] to-[#D6FF1E] bg-clip-text text-transparent leading-tight">
              Sobre Change & Code Academy
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Somos una institución educativa líder en Latinoamérica, enfocada en formar el <span className="text-[#D6FF1E] font-semibold">talento tecnológico del futuro</span>.
            </p>
          </div>
        </section>

        {/* Misión */}
        <section className="relative mb-20 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-[#6B8CFF]">Nuestra Misión</h2>
              <div className="text-center space-y-6">
                <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                  Transformar vidas a través de la educación tecnológica de calidad, conectando talento latinoamericano con oportunidades globales.
                </p>
                <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                  Nuestro objetivo es cerrar la brecha de habilidades tecnológicas y crear un impacto positivo en la región.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Valores */}
        <section className="mb-20 px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#6B8CFF]">Nuestros Valores</h2>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {valores.map((valor, index) => (
              <div key={index} className="group relative overflow-hidden h-full">
                {/* Fondo con gradiente */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#6B8CFF]/20 via-[#7B5FFF]/10 to-[#D6FF1E]/20 rounded-3xl"></div>
                
                {/* Tarjeta glassmorphism */}
                <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 text-center hover:bg-white/15 hover:border-white/30 transition-all duration-500 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-16 h-16 bg-[#6B8CFF]/20 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                      <div className="w-8 h-8 bg-[#D6FF1E] rounded-lg"></div>
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-white group-hover:text-[#D6FF1E] transition-colors duration-300">{valor.titulo}</h3>
                  </div>
                  <p className="text-white/80 leading-relaxed flex-grow">{valor.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Equipo */}
        <section className="mb-20 px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#6B8CFF]">Nuestro Equipo</h2>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {equipo.map((miembro, index) => (
              <div key={index} className="group relative overflow-hidden h-full">
                {/* Fondo con gradiente */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#6B8CFF]/20 via-[#7B5FFF]/10 to-[#D6FF1E]/20 rounded-3xl"></div>
                
                {/* Tarjeta glassmorphism */}
                <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 hover:bg-white/15 hover:border-white/30 transition-all duration-500 h-full flex flex-col">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#6B8CFF] to-[#D6FF1E] rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{miembro.nombre.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white text-center group-hover:text-[#D6FF1E] transition-colors duration-300">{miembro.nombre}</h3>
                  <p className="text-[#6B8CFF] mb-4 text-center font-medium">{miembro.cargo}</p>
                  <p className="text-white/80 text-center leading-relaxed flex-grow">{miembro.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-[#6B8CFF] to-[#D6FF1E] bg-clip-text text-transparent">
                ¿Quieres ser parte de nuestro equipo?
              </h2>
              <p className="text-lg md:text-xl mb-8 text-white/90">Estamos siempre buscando talento apasionado por la educación</p>
              <Link 
                href="/contact" 
                className="inline-flex items-center px-8 py-4 bg-[#D6FF1E] text-black font-bold text-xl rounded-2xl hover:scale-105 transition-transform duration-300 shadow-md"
              >
                Contáctanos
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
