import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, Search } from 'lucide-react'
import { materials } from '../data/materials'

const InstagramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
)

const TikTokIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.35 6.35 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
  </svg>
)

const WhatsAppIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
  </svg>
)

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [materialsOpen, setMaterialsOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    setMaterialsOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const navBg = 'bg-dark border-b border-white/5 shadow-md'

  const linkClass = ({ isActive }) =>
    `font-heading font-medium uppercase tracking-widest text-[11px] transition-colors duration-200 whitespace-nowrap ${
      isActive ? 'text-brand-red' : 'text-white/70 hover:text-white'
    }`

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Main bar ── */}
        <div className="grid grid-cols-3 items-center h-14">

          {/* Left: page links */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            <NavLink to="/" className={linkClass} end>Inicio</NavLink>
            <NavLink to="/nosotros" className={linkClass}>Nosotros</NavLink>

            {/* Materiales dropdown */}
            <div className="relative" onMouseEnter={() => setMaterialsOpen(true)} onMouseLeave={() => setMaterialsOpen(false)}>
              <button className="flex items-center gap-1 font-heading font-medium uppercase tracking-widest text-[11px] text-white/70 hover:text-white transition-colors duration-200 whitespace-nowrap">
                Materiales <ChevronDown size={11} className={`transition-transform duration-200 ${materialsOpen ? 'rotate-180' : ''}`} />
              </button>
              {materialsOpen && (
                <div className="absolute top-full left-0 pt-3 w-60 z-50">
                  <div className="bg-dark-2 border border-white/10 shadow-2xl py-2 rounded-2xl overflow-hidden">
                    {materials.map(m => (
                      <Link key={m.id} to={m.path}
                        className={`block px-5 py-2.5 text-xs font-body hover:bg-white/5 transition-colors duration-150 ${m.featured ? 'text-brand-red font-semibold hover:text-brand-red' : 'text-white/65 hover:text-white'}`}>
                        {m.name}
                        {m.featured && (
                          <span className="ml-2 text-[9px] bg-brand-red/20 text-brand-red px-2 py-0.5 rounded-full">DESTACADO</span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/servicios" className={linkClass}>Servicios</NavLink>
            <NavLink to="/proyectos" className={linkClass}>Proyectos</NavLink>
            <NavLink to="/contacto" className={linkClass}>Contacto</NavLink>
          </div>

          {/* Center: Logo */}
          <div className="flex justify-center">
            <Link to="/">
              <img src={`${import.meta.env.BASE_URL}img/FYR.png`} alt="FYR Fachadas y Recubrimientos" className="h-7 w-auto brightness-200" />
            </Link>
          </div>

          {/* Right: search input (always visible) + social icons */}
          <div className="hidden lg:flex items-center justify-end gap-3">
            {/* White search field */}
            <div className="flex items-center bg-white rounded-full px-3 py-1.5 gap-2 w-44 xl:w-52 focus-within:ring-2 focus-within:ring-brand-red/40 transition-all duration-200">
              <Search size={13} className="text-dark/35 flex-shrink-0" />
              <input
                type="search"
                placeholder="Buscar..."
                className="bg-transparent text-dark text-xs flex-1 focus:outline-none placeholder-dark/35 min-w-0"
              />
            </div>
            <div className="w-px h-4 bg-white/15" />
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors duration-200" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors duration-200" aria-label="TikTok">
              <TikTokIcon />
            </a>
            <a href="https://api.whatsapp.com/send?phone=573182545222&text=Hola,%20estoy%20interesado%20en%20sus%20servicios."
              target="_blank" rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors duration-200" aria-label="WhatsApp">
              <WhatsAppIcon />
            </a>
          </div>

          {/* Mobile: hamburger only */}
          <div className="flex lg:hidden items-center justify-end">
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-white p-1 focus:outline-none" aria-label="Menú">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <div className={`lg:hidden fixed inset-0 top-14 bg-dark z-40 transition-all duration-300 overflow-y-auto ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col">
          {/* Mobile search */}
          <div className="flex items-center bg-white rounded-full px-4 py-2.5 gap-2 mb-6 focus-within:ring-2 focus-within:ring-brand-red/40 transition-all duration-200">
            <Search size={14} className="text-dark/35 flex-shrink-0" />
            <input type="search" placeholder="Buscar materiales, servicios..."
              className="bg-transparent text-dark text-sm flex-1 focus:outline-none placeholder-dark/35" />
          </div>
          {[
            { to: '/', label: 'Inicio', end: true },
            { to: '/nosotros', label: 'Nosotros' },
            { to: '/servicios', label: 'Servicios' },
            { to: '/proyectos', label: 'Proyectos' },
            { to: '/contacto', label: 'Contacto' },
          ].map(link => (
            <NavLink key={link.to} to={link.to} end={link.end}
              className={({ isActive }) =>
                `block py-4 border-b border-white/5 font-heading font-semibold uppercase tracking-widest text-lg transition-colors ${isActive ? 'text-brand-red' : 'text-white'}`
              }>
              {link.label}
            </NavLink>
          ))}

          <div className="border-b border-white/5">
            <button onClick={() => setMaterialsOpen(!materialsOpen)}
              className="flex items-center justify-between w-full py-4 font-heading font-semibold uppercase tracking-widest text-lg text-white">
              Materiales <ChevronDown size={18} className={`transition-transform ${materialsOpen ? 'rotate-180' : ''}`} />
            </button>
            {materialsOpen && (
              <div className="pb-4 pl-4 flex flex-col gap-1">
                {materials.map(m => (
                  <Link key={m.id} to={m.path}
                    className={`text-sm font-body py-2 transition-colors ${m.featured ? 'text-brand-red font-semibold' : 'text-white/60 hover:text-white'}`}>
                    {m.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="pt-8 flex flex-col gap-5">
            <div className="flex items-center gap-5">
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors">
                <InstagramIcon />
              </a>
              <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors">
                <TikTokIcon />
              </a>
              <a href="https://api.whatsapp.com/send?phone=573182545222" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors">
                <WhatsAppIcon />
              </a>
            </div>
            <a href="https://api.whatsapp.com/send?phone=573182545222&text=Hola,%20estoy%20interesado%20en%20sus%20servicios."
              target="_blank" rel="noopener noreferrer"
              className="btn-primary w-full justify-center">
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
