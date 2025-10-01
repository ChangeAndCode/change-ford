'use client';

import { useState } from 'react';
import Layout from '@/components/Layout';
import Link from 'next/link';

export default function Campus() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    // Aquí iría la lógica de autenticación
    console.log({ email, password });
    // Redirigir al campus virtual real
    window.open('http://69.62.87.42/moodle/login/index.php', '_blank');
  }

  return (
    <Layout>
      <div className="w-full px-4 py-16 bg-[#18092B]">
        <div className="max-w-lg mx-auto">
          {/* Hero Section */}
          <section className="relative max-w-lg mx-auto text-center mb-12 px-8">
            {/* Elementos decorativos */}
            <div className="absolute inset-0">
              <div className="absolute top-10 left-10 w-24 h-24 bg-[#6B8CFF]/10 rounded-full blur-2xl"></div>
              <div className="absolute bottom-10 right-10 w-32 h-32 bg-[#D6FF1E]/10 rounded-full blur-3xl"></div>
            </div>
            
            <div className="relative z-10 py-8">
              <div className="inline-flex items-center px-4 py-2 bg-[#6B8CFF]/20 backdrop-blur-sm rounded-full mb-8 border border-[#6B8CFF]/30">
                <div className="w-2 h-2 bg-[#D6FF1E] rounded-full mr-2 animate-pulse"></div>
                <span className="text-sm font-medium text-[#6B8CFF] uppercase tracking-wider">Acceso al Campus</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-[#6B8CFF] to-[#D6FF1E] bg-clip-text text-transparent leading-tight whitespace-nowrap">
                Campus Virtual
              </h1>
              <p className="text-xl text-white/90 leading-relaxed">
                Accede a tu <span className="text-[#D6FF1E] font-semibold">plataforma de aprendizaje</span>
              </p>
            </div>
          </section>

          {/* Formulario de Login */}
          <div className="relative overflow-hidden">
            {/* Fondo con gradiente */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#6B8CFF]/20 via-[#7B5FFF]/10 to-[#D6FF1E]/20 rounded-3xl"></div>
            
            {/* Formulario glassmorphism */}
            <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8">
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-3 text-white/90">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#6B8CFF] focus:border-[#6B8CFF] transition-all duration-300"
                    placeholder="tu@email.com"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="password" className="block text-sm font-medium mb-3 text-white/90">
                    Contraseña
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#6B8CFF] focus:border-[#6B8CFF] transition-all duration-300"
                    placeholder="Tu contraseña"
                    required
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 bg-white/10 border border-white/20 rounded focus:ring-[#6B8CFF] focus:ring-2 text-[#6B8CFF]" 
                    />
                    <span className="ml-3 text-sm text-white/80">Recordarme</span>
                  </label>
                  <a href="#" className="text-sm text-[#6B8CFF] hover:text-[#D6FF1E] transition-colors duration-300">
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
                
                <button 
                  type="submit" 
                  className="group relative w-full py-4 px-6 bg-[#D6FF1E] text-black font-bold text-lg rounded-2xl shadow-lg hover:bg-[#D6FF1E]/90 hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    Iniciar Sesión
                  </span>
                </button>
              </form>
              
              <div className="mt-6 text-center">
                <p className="text-sm text-white/80">
                  ¿No tienes una cuenta?{' '}
                  <Link href="/contact" className="text-[#6B8CFF] hover:text-[#D6FF1E] transition-colors duration-300 font-semibold">
                    Contáctanos
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Información de soporte */}
          <div className="mt-12 text-center">
            <div className="relative overflow-hidden">
              {/* Fondo con gradiente */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#6B8CFF]/20 via-[#7B5FFF]/10 to-[#D6FF1E]/20 rounded-3xl"></div>
              
              {/* Contenedor glassmorphism */}
              <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6">
                <h2 className="text-xl font-bold mb-4 text-white">¿Necesitas ayuda?</h2>
                <p className="text-white/80 mb-4">
                  Nuestro equipo de soporte está disponible 24/7
                </p>
                <div className="inline-flex items-center">
                  <svg className="w-5 h-5 text-[#6B8CFF] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a 
                    href="mailto:support@changeandcode.academy" 
                    className="text-[#6B8CFF] hover:text-[#D6FF1E] transition-colors duration-300 font-semibold"
                  >
                    support@changeandcode.academy
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
