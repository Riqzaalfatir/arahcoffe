import kopi from '../assets/kopi.png'

const Promosi = () => {
  return (
    <section className='bg-yellow-950 py-10 max-w-6xl rounded-2xl mx-auto mb-10'>
        <div className='mx-auto px-4'>
         <div className="flex items-center justify-evenly">
            <div className='h-64 w-full'>
                <img src={kopi} alt="" className='w-full h-full object-contain transition hover:scale-105' />
            </div>
            <div>
                <h1 className='text-white text-3xl font-bold mb-5'>Discover Our Menu<span className='block'>Coffe Lovers Unit</span></h1>
                <p className='text-slate-200 mb-8'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A ipsam dolor sed quisquam! Voluptatibus ipsam nobis provident rem officiis vero laborum cupiditate adipisci cumque illum.</p>
                <div className='flex items-center gap-10'>
                    <button className='text-yellow-950 bg-white py-2 px-4 rounded-xl'>Best Menu</button>
                    <button className='text-white py-2 px-4 rounded-xl bg-transparent'>Pesan Sekarang</button>
                </div>
            </div>

         </div>
        </div>
    </section>
  )
}

export default Promosi
