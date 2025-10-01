'use client';

import { useState } from 'react';
import Layout from '@/components/Layout';

const programas = [
  'Full Stack Development',
  'Data Science & AI',
  'DevOps & Cloud',
  'Product Management Tech'
];

export default function Contact() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [programa, setPrograma] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setEnviado(false);
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, programa, mensaje })
      });
      const data = await res.json();
      
      if (data.ok) {
        setEnviado(true);
        setNombre('');
        setEmail('');
        setPrograma('');
        setMensaje('');
      } else {
        setError('Hubo un error al enviar el mensaje. Intenta de nuevo.');
      }
    } catch {
      setError('No se pudo enviar el mensaje. Intenta más tarde.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Layout>
      <div className="w-full px-4 py-16 bg-[#18092B]">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <section className="relative max-w-4xl mx-auto text-center mb-16 px-8">
            {/* Elementos decorativos */}
            <div className="absolute inset-0">
              <div className="absolute top-10 left-10 w-24 h-24 bg-[#6B8CFF]/10 rounded-full blur-2xl"></div>
              <div className="absolute bottom-10 right-10 w-32 h-32 bg-[#D6FF1E]/10 rounded-full blur-3xl"></div>
            </div>
            
            <div className="relative z-10 py-8">
              <div className="inline-flex items-center px-4 py-2 bg-[#6B8CFF]/20 backdrop-blur-sm rounded-full mb-8 border border-[#6B8CFF]/30">
                <div className="w-2 h-2 bg-[#D6FF1E] rounded-full mr-2 animate-pulse"></div>
                <span className="text-sm font-medium text-[#6B8CFF] uppercase tracking-wider">Estamos Aquí para Ayudarte</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-[#6B8CFF] to-[#D6FF1E] bg-clip-text text-transparent leading-tight">
                Contáctanos
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
                ¿Tienes preguntas sobre nuestros programas? <span className="text-[#D6FF1E] font-semibold">Estamos aquí para ayudarte</span>.
              </p>
            </div>
          </section>

          <div className="px-8">
            {/* Formulario */}
            <div className="max-w-2xl mx-auto">
              <div className="relative overflow-hidden">
                {/* Fondo con gradiente */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#6B8CFF]/20 via-[#7B5FFF]/10 to-[#D6FF1E]/20 rounded-3xl"></div>
                
                {/* Formulario glassmorphism */}
                <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="nombre" className="block text-sm font-medium mb-3 text-white/90">
                          Nombre completo
                        </label>
                        <input
                          type="text"
                          id="nombre"
                          value={nombre}
                          onChange={(e) => setNombre(e.target.value)}
                          className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#6B8CFF] focus:border-[#6B8CFF] transition-all duration-300"
                          placeholder="Tu nombre completo"
                          required
                        />
                      </div>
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
                    </div>
                    
                    <div>
                      <label htmlFor="programa" className="block text-sm font-medium mb-3 text-white/90">
                        Programa de interés
                      </label>
                      <select 
                        id="programa" 
                        value={programa} 
                        onChange={(e) => setPrograma(e.target.value)}
                        className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6B8CFF] focus:border-[#6B8CFF] transition-all duration-300"
                        required
                      >
                        <option value="" className="bg-[#18092B] text-white">Selecciona un programa</option>
                        {programas.map((prog) => (
                          <option key={prog} value={prog} className="bg-[#18092B] text-white">{prog}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label htmlFor="mensaje" className="block text-sm font-medium mb-3 text-white/90">
                        Mensaje
                      </label>
                      <textarea
                        id="mensaje"
                        value={mensaje}
                        onChange={(e) => setMensaje(e.target.value)}
                        rows={5}
                        className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#6B8CFF] focus:border-[#6B8CFF] transition-all duration-300 resize-none"
                        placeholder="Cuéntanos sobre tus objetivos y cómo podemos ayudarte..."
                        required
                      />
                    </div>
                    
                    <button 
                      type="submit" 
                      disabled={isLoading}
                      className="group relative w-full py-4 px-6 bg-[#D6FF1E] text-black font-bold text-lg rounded-2xl shadow-lg hover:bg-[#D6FF1E]/90 hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center justify-center">
                        {isLoading ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Enviando...
                          </>
                        ) : (
                          <>
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                            Enviar Mensaje
                          </>
                        )}
                      </span>
                    </button>
                  </form>
                  
                  {/* Mensajes de estado */}
                  {enviado && (
                    <div className="mt-6 p-4 bg-[#D6FF1E]/20 backdrop-blur-sm border border-[#D6FF1E]/30 rounded-2xl">
                      <p className="text-[#D6FF1E] text-center font-bold flex items-center justify-center">
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        ¡Mensaje enviado correctamente!
                      </p>
                    </div>
                  )}
                  {error && (
                    <div className="mt-6 p-4 bg-red-500/20 backdrop-blur-sm border border-red-500/30 rounded-2xl">
                      <p className="text-red-400 text-center font-bold flex items-center justify-center">
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {error}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Información de contacto */}
          <div className="mt-12 px-8">
            <div className="max-w-2xl mx-auto">
              <div className="relative overflow-hidden">
                {/* Fondo con gradiente */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#6B8CFF]/20 via-[#7B5FFF]/10 to-[#D6FF1E]/20 rounded-3xl"></div>
                
                {/* Contenedor glassmorphism */}
                <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6 text-center">
                  <div className="inline-flex items-center">
                    <svg className="w-5 h-5 text-[#6B8CFF] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-white/90 font-medium mr-2">O escríbenos directamente a:</span>
                    <a 
                      href="mailto:info@changeandcode.academy" 
                      className="text-[#6B8CFF] hover:text-[#D6FF1E] transition-colors duration-300 font-semibold"
                    >
                      info@changeandcode.academy
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
