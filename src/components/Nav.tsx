import { motion, useScroll } from 'motion/react'
import { Link, NavLink } from 'react-router-dom'

const resumeUrl = import.meta.env.VITE_RESUME_URL as string | undefined

export default function Nav() {
  const { scrollYProgress } = useScroll()
  return (
    <header className="nav">
      <Link to="/" className="brand">FOLIO<i />STUDIO</Link>
      <nav>
        <NavLink to="/samples">Samples</NavLink>
        {resumeUrl && <a href={resumeUrl}>Resume</a>}
        <Link to="/build/mina" className="btn btn-sun">Create portfolio</Link>
      </nav>
      <motion.div className="nav-progress" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}
