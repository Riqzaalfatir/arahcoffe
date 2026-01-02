import React from 'react'
import heroimage from '../assets/heroimage.webp'

const Story = () => {
  return (
    <section className='py-20'>
        <div className='max-w-6xl mx-auto px-4'>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                 <div className='rounded-lg shadow-lg overflow-hidden'>
                    <img src={heroimage} alt="" className='object-cover' />
                </div>
                <div className='p-2'>
                    <h2 className='text-yellow-400 text-md font-semibold '>Our Story</h2>
                    <h1 className='text-3xl md:text-4xl font-bold mb-3'>See the Goodness</h1>
                    <p className='text-md max-w-xl'>ARAH Coffee lahir dari sebuah gagasan sederhana, menghadirkan pengalaman ngopi yang lebih dari sekadar secangkir kopi. Di tahun ini, kami membuka kedai pertama di Jakarta Utara, di ruang kecil dengan impian besar. Kami berkomitmen pada kualitas rasa, pelayanan yang hangat, dan menciptakan tempat di mana setiap orang merasa nyaman. Dari sinilah ARAH Coffee memulai perjalanannya.</p>
                    <button>Selengkapnya</button>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Story
