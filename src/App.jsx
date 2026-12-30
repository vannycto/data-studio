import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import { translations } from './data/translations'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function NotFound({ content }) {
  return (
    <section className="page-section">
      <div className="container stage-preview">
        <p className="stage-eyebrow">{content.eyebrow}</p>
        <h1 className="stage-title">{content.title}</h1>
        <p className="stage-description">{content.description}</p>
        <div className="stage-links">
          <Link to="/" className="stage-link-btn">
            {content.backHome}
          </Link>
        </div>
      </div>
    </section>
  )
}

function App() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('porto-lang')
    return saved === 'id' || saved === 'en' ? saved : 'en'
  })

  useEffect(() => {
    localStorage.setItem('porto-lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const t = translations[lang]

  return (
    <>
      <ScrollToTop />
      <Navbar lang={lang} onChangeLang={setLang} t={t} />

      <main>
        <Routes>
          <Route path="/" element={<Home lang={lang} t={t} />} />
          <Route path="/projects" element={<Projects lang={lang} t={t} />} />
          <Route path="/projects/:slug" element={<ProjectDetail lang={lang} t={t} />} />
          <Route path="/about" element={<About t={t} />} />
          <Route path="/contact" element={<Contact t={t} />} />
          <Route path="*" element={<NotFound content={t.pages.notFound} />} />
        </Routes>
      </main>

      <Footer lang={lang} onChangeLang={setLang} t={t} />
    </>
  )
}

export default App