const NewsCard = ({ image, category, title, excerpt }) => {
  return (
    <div className='rounded-2xl bg-white shadow-sm hover:shadow-md transition'>
        <img src={image} alt={title} className='h-52 w-full object-cover rounded-t-2xl' />
        <div className='p-5'>
            <p className='text-xs uppercase tracking-widest text-gray-400 mb-2'>{category}</p>
            <h3 className='font-semibold text-lg leading-snug mb-2'>{title}</h3>
            <p className='text-sm text-gray-500'>{excerpt}</p>
        </div>
    </div>
  )
}

export default NewsCard
