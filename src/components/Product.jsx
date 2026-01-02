import { product } from '../data/product'
import ProductCard from './ProductCard'

const Product = () => {
  return (
    <section className='py-20'>
      <div className='max-w-6xl mx-auto px-4'>
        <h1 className='text-3xl md:text-4xl text-center mb-2 font-bold  '>Best Seller</h1>
        <p className='text-center font-semibold'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Earum odio possimus repellendus.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {product.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
      </div>
    </section>
  )
}

export default Product
