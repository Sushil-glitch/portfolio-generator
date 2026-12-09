import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/manrope'
import { motion, MotionConfig } from 'motion/react'
import { lazy, StrictMode, Suspense, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import './styles.css'

const Samples = lazy(() => import('./pages/Samples'))
const Preview = lazy(() => import('./pages/Preview'))
const Builder = lazy(() => import('./pages/Builder'))
const Shared = lazy(() => import('./pages/Shared'))
const Frame = lazy(() => import('./pages/Frame'))

function NotFound() {
  return (
    <div className="notice">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <div className="row">
        <Link to="/" className="btn btn-ink">Go home</Link>
        <Link to="/samples" className="btn btn-line">See samples</Link>
      </div>
    </div>
  )
}

function App() {
  const { pathname } = useLocation()
  // Switching designs inside the builder must not replay the page transition
  const page = pathname.split('/')[1] || 'home'
  // Braces matter: newer browsers return a promise from scrollTo, which React would treat as a cleanup
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      {page !== 'frame' && <motion.div key={page} className="wipe" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.65, ease: [0.8, 0, 0.2, 1] }} />}
      <ErrorBoundary resetKey={pathname}>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/samples" element={<Samples />} />
            <Route path="/templates" element={<Samples />} />
            <Route path="/preview/:id" element={<Preview />} />
            <Route path="/build/:id?" element={<Builder />} />
            <Route path="/builder/:id?" element={<Builder />} />
            <Route path="/frame/:id" element={<Frame />} />
            <Route path="/p/:id" element={<Shared />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
)
