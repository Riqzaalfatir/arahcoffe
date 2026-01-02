import {gambarDokum} from '../data/dokumentasi'


const Dokumentasi = () => {
  return (
    <section className='py-20'>
        <div className='max-w-6xl mx-auto px-4'>
            <div className='text-center mb-10'>
            <h1 className='text-3xl md:text-4xl font-bold text-center mb-2'>Behin The Brew</h1>
            <p className='font-semibold text-center mb-5'>Lihat bagaimana ARAH Coffee hadir dalam keseharian.</p>
            <button className=' py-2 px-4 rounded-lg bg-yellow-500 text-white font-semibold'>@arahcoffe.id</button>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
                {gambarDokum.map((img, index) => (
                    <img key={index} src={img} alt={`Dokumentasi ${index + 1}`} className="rounded-lg h-72 w-full object-cover"/>
                ))}
            </div>
        </div>
    </section>
  )
}

export default Dokumentasi
