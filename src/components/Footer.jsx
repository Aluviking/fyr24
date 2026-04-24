import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
)
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
)
import { materials } from '../data/materials'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark text-white">
      {/* Main footer */}
      <div className="container-main py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Col 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/">
              <img src={`${import.meta.env.BASE_URL}img/FYR.png`} alt="FYR Fachadas y Recubrimientos" className="h-10 w-auto brightness-200 mb-5" />
            </Link>
            <p className="text-white/50 text-sm font-body leading-relaxed mb-6">
              Diseño, suministro e instalación de fachadas de alto nivel en Bogotá, Colombia. Más de 22 años transformando espacios arquitectónicos.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                className="w-9 h-9 border border-white/10 flex items-center justify-center hover:border-brand-red hover:text-brand-red transition-colors duration-200">
                <FacebookIcon />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="w-9 h-9 border border-white/10 flex items-center justify-center hover:border-brand-red hover:text-brand-red transition-colors duration-200">
                <InstagramIcon />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok"
                className="w-9 h-9 border border-white/10 flex items-center justify-center hover:border-brand-red hover:text-brand-red transition-colors duration-200">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.54V6.79a4.85 4.85 0 01-1.03-.1z"/></svg>
              </a>
            </div>
          </div>

          {/* Col 2: Navegación */}
          <div>
            <h4 className="font-heading font-semibold uppercase tracking-widest text-xs text-brand-red mb-5">Navegación</h4>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/nosotros', label: 'Nosotros' },
                { to: '/servicios', label: 'Servicios' },
                { to: '/proyectos', label: 'Proyectos' },
                { to: '/contacto', label: 'Contacto' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm font-body text-white/50 hover:text-white transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Materiales */}
          <div>
            <h4 className="font-heading font-semibold uppercase tracking-widest text-xs text-brand-red mb-5">Materiales</h4>
            <ul className="space-y-3">
              {materials.map(m => (
                <li key={m.id}>
                  <Link to={m.path} className={`text-sm font-body transition-colors duration-200 ${m.featured ? 'text-white/80 hover:text-brand-red' : 'text-white/50 hover:text-white'}`}>
                    {m.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contacto */}
          <div>
            <h4 className="font-heading font-semibold uppercase tracking-widest text-xs text-brand-red mb-5">Contacto</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+576014560709" className="flex items-start gap-3 text-sm font-body text-white/50 hover:text-white transition-colors duration-200">
                  <Phone size={14} className="mt-0.5 flex-shrink-0 text-brand-red" />
                  <span>+57 (601) 456 0709<br />+57 318 254 5222</span>
                </a>
              </li>
              <li>
                <a href="mailto:recepcion@fyr24.com" className="flex items-start gap-3 text-sm font-body text-white/50 hover:text-white transition-colors duration-200">
                  <Mail size={14} className="mt-0.5 flex-shrink-0 text-brand-red" />
                  recepcion@fyr24.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm font-body text-white/50">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0 text-brand-red" />
                  <span>Cl. 47 Sur #19-21,<br />Santa Lucía, Bogotá</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container-main py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs font-body text-white/30">
            © {year} FYR Fachadas & Recubrimientos. Todos los derechos reservados.
          </p>
          <p className="text-xs font-body text-white/20">
            Bogotá, Colombia — fyr24.com
          </p>
        </div>
      </div>
    </footer>
  )
}
