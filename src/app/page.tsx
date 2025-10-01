import Layout from '@/components/Layout';
import Hero from '@/components/Hero';
import ProgramCard from '@/components/ProgramCard';
import Link from 'next/link';

const programas = [
  {
    titulo: 'Full Stack Development',
    descripcion: 'Aprende desarrollo web completo con las últimas tecnologías, desarrolla las habilidades necesarias para crear aplicaciones web completas y funcionales.',
    duracion: '16 semanas',
    nivel: 'Principiante a Avanzado'
  },
  {
    titulo: 'Python para IA',
    descripcion: 'El lenguaje de programación más popular para IA, a través de proyectos prácticos y reales',
    duracion: '4 semanas',
    nivel: 'Principiante'
  },
  {
    titulo: 'Desarrollo web con IA',
    descripcion: 'Aprende a crear aplicaciones web con inteligencia artificial, desde cero para así poder crear y publicar tus propias soluciones',
    duracion: '10 semanas',
    nivel: 'Principiante'
  }
];

export default function Home() {
  return (
    <Layout>
      <Hero />
      
      <section className="py-16 bg-[#18092B]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#6B8CFF]">Nuestros Programas más populares</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programas.map((programa, index) => (
              <ProgramCard 
                key={index}
                titulo={programa.titulo}
                descripcion={programa.descripcion}
                duracion={programa.duracion}
                nivel={programa.nivel}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#18092B]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-[#6B8CFF] to-[#D6FF1E] bg-clip-text text-transparent">¿Listo para transformar tu carrera?</h2>
          <p className="text-xl md:text-2xl mb-8 text-white">Únete a nuestra comunidad de profesionales tech</p>
          <Link 
            href="/contact" 
            className="btn bg-[#D6FF1E] text-black btn-lg font-bold shadow-md rounded-xl text-2xl py-4 px-8 hover:scale-105 transition-transform duration-300"
          >
            Inscríbete Ahora
          </Link>
        </div>
      </section>
    </Layout>
  );
}