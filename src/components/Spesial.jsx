import React from 'react'
import promo1 from '../assets/promo1.png'
import promo2 from '../assets/promo2.png'
import promo3 from '../assets/promo3.png'

const Spesial = () => {
  return (
    <section className='py-20 bg-slate-50'>
        <div className='max-w-6xl mx-auto px-4'>
            <h1 className='text-3xl md:text-4xl font-bold text-center mb-2'>Spesial Untuk ARAHolic</h1>
            <p className='text-sm text-center mb-10 font-semibold'>Temukan penawaran pilihan yang kami siapkan khusus untuk ARAHolics. Tersedia dalam waktu terbatas jangan sampai terlewat.</p>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
                <img src={promo1} alt="" className='rounded-xl shadow-xl' />
                <img src={promo2} alt="" className='rounded-xl shadow-xl'  />
                <img src={promo3} alt="" className='rounded-xl shadow-xl'  />
            </div>
        </div>
    </section>
  )
}

export default Spesial
