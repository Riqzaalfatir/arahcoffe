import { Link } from 'react-router-dom'
import NewsCard from './NewsCard'
import { newsData } from '../data/news'

const Berita = () => {
  return (
    <section className='py-20'>
      <div className='max-w-6xl mx-auto px-4'>
        <h1 className='text-3xl md:text-4xl font-bold'>Berita Terbaru</h1>

        <div className='flex flex-wrap items-center justify-between mb-10'>
          <p className='font-semibold'>
            Berita dan pembaruan terbaru dari ARAH Coffee.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {newsData.map((item) => (
            <Link key={item.id} to={`/article/${item.id}`}>
              <NewsCard
                image={item.image}
                category={item.category}
                title={item.title}
                excerpt={item.excerpt}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Berita
