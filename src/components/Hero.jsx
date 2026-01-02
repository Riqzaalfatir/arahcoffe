import React from 'react'
import heroimage from '../assets/heroimage.webp'

const Hero = () => {
  return (
    <section
      className="relative h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${heroimage})` }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* hero container */}
      <div className="relative z-10 h-full">
        <div className="max-w-7xl mx-auto px-6 h-full">
          
          {/* vertical centering */}
          <div className="h-full flex flex-col justify-center text-white">
            
            <div className="flex items-center gap-3 text-yellow-400 mb-4">
              <span className="w-10 h-0.5 bg-yellow-400"></span>
              <p className="uppercase tracking-widest text-sm">
                30+ outlet. Dikelola profesional. Siap Ekspansi 
              </p>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Membuka Peluang,<span className='block'>Menyajikan Pertumbuhan</span>
            </h1>

            <p className="max-w-xl text-white/80 text-lg">
              Entah untuk memulai hari atau sekadar rehat sejenak,
              ARAH adalah ruang hangat yang terasa akrab seperti
              di rumah sendiri.
            </p>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
