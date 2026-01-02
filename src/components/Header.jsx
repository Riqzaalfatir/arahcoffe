import { useState } from 'react'
import {HiMenu, HiX} from 'react-icons/hi'
import logoheader from '../assets/logoheader.png'


const Header = () => {
  const [buka, setBuka] = useState(false)

  return (
    <header className='w-full fixed top-0 left-0 z-20 bg-black/30'>
      <div className='max-w-7xl mx-auto px-8 py-4 flex items-center justify-between text-white'>
        <div>
          <img src={logoheader} alt="" className='w-12' />
        </div>
        <ul className='hidden md:flex items-center gap-8 text-sm p-0 m-0 font-semibold'>
          <li className='hover:text-yellow-400 cursor-pointer hover:border-b-2 hover:border-yellow-500'>Beranda</li>
          <li className='hover:text-yellow-400 cursor-pointer hover:border-b-2 hover:border-yellow-500'>Story</li>
          <li className='hover:text-yellow-400 cursor-pointer hover:border-b-2 hover:border-yellow-500'>Produk</li>
          <li className='hover:text-yellow-400 cursor-pointer hover:border-b-2 hover:border-yellow-500'>Lokasi</li>
          <li className='hover:text-yellow-400 cursor-pointer hover:border-b-2 hover:border-yellow-500'>Kolaborasi</li>
          <li className='font-bold text-white text-lg'>ID</li>
        </ul>
        <button onClick={() => setBuka(!buka)} className='md:hidden'>{buka ? <HiX size={28} />: <HiMenu size={28} />}</button>
      </div>
      {buka && (
        <div className='md:hidden bg-black/90 backdrop-blur px-6 py-6'>
          <ul className='flex flex-col gap-5 text-white font-semibold'>
             <li>Beranda</li>
            <li>Story</li>
            <li>Produk</li>
            <li>Lokasi</li>
            <li>Kolaborasi</li>
            <li className="font-bold">ID</li>
          </ul>
        </div>
      )}
    </header>
  )
}

export default Header
