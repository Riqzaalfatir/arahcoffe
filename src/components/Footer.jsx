import logoheader from '../assets/logoheader.png'
import {FaInstagram, FaFacebook, FaTiktok, FaWhatsapp, FaMap} from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className='py-12 bg-slate-950'>
        <div className='max-w-7xl mx-auto px-4'>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mb-14 gap-10 md:gap-0">
                <div>
                    <img src={logoheader} alt="" className='w-12 mb-3' />
                    <p className='text-slate-300 mb-3'>#SeeTheGoodness</p>
                    <p className='text-white font-bold mb-2'>Ikuti Kami</p>
                    <div className='flex items-center gap-4'>
                        <a href="" className='w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-white hover:bg-yellow-600 hover:text-black transition'><FaInstagram size={20}></FaInstagram></a>
                        <a href="" className='w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-white hover:bg-yellow-600 hover:text-black transition'><FaFacebook size={20}></FaFacebook></a>
                        <a href="" className='w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-white hover:bg-yellow-600 hover:text-black transition'><FaTiktok size={20}></FaTiktok></a>
                    </div>
                </div>
                 <div>
                  <h3 className='text-white font-bold mb-2'>Investor Hub</h3>
                    <div className='flex flex-col'>
                        <a href="" className='text-white'>Propestus IPO</a>
                        <a href="" className='text-white'>Laporan Tahunan</a>
                        <a href="" className='text-white'>Laporan Keuangan</a>
                        <a href="" className='text-white'>Kepemilikan Saham</a>
                        <a href="" className='text-white'>Cakupan Analis</a>
                        <a href="" className='text-white'>Profesi Penunjang</a>
                    </div>
                 </div>
                 <div>
                  <h3 className='text-white font-bold mb-2'>Utama</h3>
                    <div className='flex flex-col'>
                        <a href="" className='text-white'>Tentang Kami</a>
                        <a href="" className='text-white'>Lokasi Store</a>
                        <a href="" className='text-white'>Product dan Menu</a>
                        <a href="" className='text-white'>Kolaborasi</a>
                        <a href="" className='text-white'>Berita & Artikel</a>
                        <a href="" className='text-white'>Karir</a>
                    </div>
                 </div>
                 <div>
                  <h3 className='text-white font-bold mb-2'>Kontak</h3>
                  <h4 className='text-white font-semibold mb-3'>PT ARAH RASA NUSANTARA</h4>
                    <div className='flex flex-col'>
                        <div className='flex gap-3 items-center text-white mb-3'>
                            <a><FaWhatsapp></FaWhatsapp></a>
                            <p className=''>+62 83102851438</p>
                        </div>
                        <div className='flex gap-3  text-white '>
                            <a><FaMap></FaMap></a>
                            <p className=''>Jl. Veteran No.136, Gajahan, Kec. Ps. Kliwon, Kota Surakarta, Jawa Tengah 57156</p>
                        </div>
                    </div>
                 </div>
            </div>
            <div className='mb-1 border-b border-slate-300'> </div>
                <div className='flex flex-wrap items-center justify-between text-slate-100 mt-5 text-sm gap-2 md:gap-0'>
                    <p>Copyright © ARAH Coffee 2025. All rights reserved.</p>
                    <p>Syarat & Ketentuan | Kebijakan Privasi</p>
            </div>
        </div>
    </footer>
  )
}

export default Footer
