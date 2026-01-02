
const ProductCard = ({product}) => {
  return (
    <div>
      <div className='overflow-hidden shadow-md rounded-xl h-64 w-full'>
        <img src={product.image} alt={product.nama} className='object-contain w-full h-full' />
      </div>
      <div className="flex items-center justify-between p-2">
        <h2 className='font-bold text-2xl text-yellow-600'>{product.nama}</h2>
        <h4 className='font-semibold'>${product.price.toFixed(2)}</h4>
      </div>
      <p className='px-2 mb-5'>{product.deskripsi}</p>
      <div className='flex items-center gap-2'>
       <button className="text-white py-2 px-4 rounded-full font-semibold bg-yellow-600">Bold</button>
        <button className="text-white py-2 px-4 rounded-full font-semibold bg-yellow-600">Intense</button>
        <button className="text-white py-2 px-4 rounded-full font-semibold bg-yellow-600">Pure</button>
      </div>
    </div>
  )
}

export default ProductCard
