import { useParams, Link } from 'react-router-dom'
import { newsData } from '../data/news'

const ArticleDetail = () => {
  const { id } = useParams()

  const article = newsData.find(
    item => item.id === Number(id)
  )

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Artikel tidak ditemukan</h1>
        <Link to="/" className="mt-4 text-blue-600 underline">
          Kembali ke Home
        </Link>
      </div>
    )
  }

  return (
    <section className="py-20">
      <div className="max-w-3xl mx-auto px-4">
        <Link to="/" className="text-sm text-blue-600 hover:underline">
          ← Kembali
        </Link>

        <img
          src={article.image}
          alt={article.title}
          className="w-full h-72 object-cover rounded-xl my-6"
        />

        <span className="text-sm font-semibold text-yellow-700">
          {article.category}
        </span>

        <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
          {article.title}
        </h1>

        <p className="text-slate-700 leading-relaxed whitespace-pre-line">
          {article.content}
        </p>
      </div>
    </section>
  )
}

export default ArticleDetail
