import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-[#18092B] border-t border-[#6B8CFF]/20">
      {/* Elementos decorativos */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-[#6B8CFF] opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-[#D6FF1E] opacity-5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-[#6B8CFF] to-[#D6FF1E] bg-clip-text text-transparent">
              Change & Code Academy
            </h3>
            <p className="text-white/80 text-lg leading-relaxed mb-6 max-w-md">
              Transformando el futuro de la educación tecnológica en Latinoamérica a través de innovación y excelencia académica.
            </p>
            
              {/* LinkedIn */}
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/company/change-and-code/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#6B8CFF]/20 rounded-full flex items-center justify-center hover:bg-[#6B8CFF]/30 transition-colors duration-300">
                  <svg className="w-5 h-5 text-[#6B8CFF]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
          </div>
          
          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#6B8CFF]">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/programs" className="text-white/80 hover:text-[#D6FF1E] transition-colors duration-300 flex items-center group">
                  <svg className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  Programas
                </Link>
              </li>
              <li>
                <Link href="/campus" className="text-white/80 hover:text-[#D6FF1E] transition-colors duration-300 flex items-center group">
                  <svg className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  Campus Virtual
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-[#D6FF1E] transition-colors duration-300 flex items-center group">
                  <svg className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/success" className="text-white/80 hover:text-[#D6FF1E] transition-colors duration-300 flex items-center group">
                  <svg className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  Casos de Éxito
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contacto */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#6B8CFF]">Contacto</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-[#D6FF1E] mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className="text-white/80">Email</p>
                  <a href="mailto:info@changeandcode.academy" className="text-[#6B8CFF] hover:text-[#D6FF1E] transition-colors duration-300">
                    info@changeandcode.academy
                  </a>
                </div>
              </div>
              
            </div>
          </div>
        </div>
        
        {/* Línea divisoria y copyright */}
        <div className="mt-12 pt-8 border-t border-[#6B8CFF]/20">
          <div className="text-center">
            <p className="text-white/60 text-sm">
              © {new Date().getFullYear()} Change & Code Academy. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
