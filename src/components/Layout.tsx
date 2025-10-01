"use client";

import { ReactNode, useState, useEffect } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans relative overflow-hidden bg-diagonal-anim">
      {/* Forzar a Tailwind a incluir el color verde neón */}
      <div className="bg-[#D6FF1E] hidden"></div>
      <Navigation />
      <main>{children}</main>
      <Footer />
      
      {/* Botón flotante para subir */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-14 h-14 bg-[#D6FF1E] text-black rounded-full shadow-2xl hover:bg-[#D6FF1E]/90 transition-all duration-300 hover:scale-110 z-50 flex items-center justify-center group"
          aria-label="Subir al inicio"
        >
          <svg 
            className="w-6 h-6 transition-transform duration-300 group-hover:-translate-y-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </div>
  );
}
