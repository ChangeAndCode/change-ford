import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();
  return (
    <nav className="relative bg-[#D6FF1E] backdrop-blur-sm border-b border-[#D6FF1E]/20">
      {/* Elemento decorativo sutil */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#D6FF1E] via-[#D6FF1E]/95 to-[#D6FF1E]"></div>
      
      <div className="relative z-10 flex items-center justify-between px-8 py-4">
        <Link href="/" className={`flex items-center group transition-all duration-300 ${
          pathname === '/' ? 'opacity-80' : ''
        }`}>
          <Image 
            src="/logo.png" 
            alt="Logo Change & Code Academy" 
            width={200} 
            height={200}
            unoptimized
            className={`h-10 w-auto transition-transform duration-300 ${
              pathname === '/' ? 'scale-95' : 'group-hover:scale-105'
            }`}
          />
        </Link>
        
        <div className="hidden md:flex gap-8 items-center text-base">
          <Link 
            href="/emobility-challenge" 
            className={`relative font-medium transition-all duration-300 group ${
              pathname === '/emobility-challenge' 
                ? 'text-[#7B5FFF]' 
                : 'text-black hover:text-[#7B5FFF]'
            }`}
          >
            E-mobility Challenge
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#7B5FFF] transition-all duration-300 ${
              pathname === '/emobility-challenge' 
                ? 'w-full' 
                : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
          <Link 
            href="/about" 
            className={`relative font-medium transition-all duration-300 group ${
              pathname === '/about' 
                ? 'text-[#7B5FFF]' 
                : 'text-black hover:text-[#7B5FFF]'
            }`}
          >
            Nosotros
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#7B5FFF] transition-all duration-300 ${
              pathname === '/about' 
                ? 'w-full' 
                : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
          <Link 
            href="/programs" 
            className={`relative font-medium transition-all duration-300 group ${
              pathname === '/programs' 
                ? 'text-[#7B5FFF]' 
                : 'text-black hover:text-[#7B5FFF]'
            }`}
          >
            Programas
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#7B5FFF] transition-all duration-300 ${
              pathname === '/programs' 
                ? 'w-full' 
                : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
          <Link 
            href="/success" 
            className={`relative font-medium transition-all duration-300 group ${
              pathname === '/success' 
                ? 'text-[#7B5FFF]' 
                : 'text-black hover:text-[#7B5FFF]'
            }`}
          >
            Éxitos
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#7B5FFF] transition-all duration-300 ${
              pathname === '/success' 
                ? 'w-full' 
                : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
          
          <Link 
            href="/campus" 
            className={`relative font-bold rounded-2xl px-6 py-3 shadow-lg transition-all duration-300 group overflow-hidden ${
              pathname === '/campus' 
                ? 'bg-gradient-to-r from-[#7B5FFF] to-[#6B8CFF] text-white shadow-xl scale-105' 
                : 'bg-[#18092B] text-white hover:shadow-xl hover:scale-105'
            }`}
          >
            <span className="relative z-10 flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Campus Virtual
            </span>
            {pathname !== '/campus' && (
              <div className="absolute inset-0 bg-gradient-to-r from-[#7B5FFF] to-[#6B8CFF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            )}
          </Link>
        </div>
        
        {/* Menú móvil - placeholder */}
        <div className="md:hidden">
          <button className="text-black hover:text-[#7B5FFF] transition-colors duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
