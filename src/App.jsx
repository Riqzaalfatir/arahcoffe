import { Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'
import ArticleDetail from './components/ArticleDetail'

import Hero from './components/Hero'
import Story from './components/Story'
import Product from './components/Product'
import Spesial from './components/Spesial'
import Berita from './components/Berita'
import Dokumentasi from './components/Dokumentasi'
import Testimoni from './components/Testimoni'
import Promosi from './components/Promosi'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Story />
              <Product />
              <Spesial />
              <Berita />
              <Dokumentasi />
              <Testimoni />
              <Promosi />
            </>
          }
        />

        <Route path="/article/:id" element={<ArticleDetail />} />
      </Route>
    </Routes>
  )
}

export default App
