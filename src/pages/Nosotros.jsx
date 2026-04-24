import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import ScrollReveal from '../components/ScrollReveal'
import { clients } from '../data/projects'

const stats = [
  { value: '2003', label: 'Año de Fundación', sub: 'Bogotá, Colombia' },
  { value: '1000+', label: 'Proyectos', sub: 'En todo el país' },
  { value: '22', label: 'Años', sub: 'De experiencia' },
  { value: '100+', label: 'Clientes', sub: 'Empresas líderes' },
]

const values = [
  { title: 'Calidad', desc: 'Materiales certificados y procesos de instalación que cumplen los más altos estándares de la industria arquitectónica.' },
  { title: 'Compromiso', desc: 'Cada proyecto es tratado con la misma dedicación. Tu visión es nuestra prioridad, sin importar la escala.' },
  { title: 'Innovación', desc: 'Incorporamos nuevas técnicas y materiales para ofrecer soluciones arquitectónicas de vanguardia.' },
  { title: 'Confianza', desc: 'Relaciones a largo plazo con nuestros clientes basadas en transparencia, honestidad y cumplimiento.' },
]

const timeline = [
  { year: '2003', title: 'Fundación', desc: 'Iniciamos operaciones siendo pioneros en diseño de fachadas en Colombia. Primer proyecto: Tiendas Puma.' },
  { year: '2007', title: 'Gran Hito', desc: 'Diseño y construcción de las fachadas flotantes de la Aeronáutica Civil de Colombia.' },
  { year: '2010', title: 'Expansión', desc: 'Consolidación en el mercado con clientes como Terpel, Hush Puppies, Koaj y grandes centros comerciales.' },
  { year: '2015', title: 'Crecimiento', desc: 'Incorporación de nuevos materiales premium: Fundermax, Laminan y Alucobond 3D.' },
  { year: '2020', title: 'Modernización', desc: 'Terrazo Epóxico — únicos fabricantes en Colombia. Ampliación del equipo técnico.' },
  { year: 'Hoy', title: '+1000 Proyectos', desc: 'Más de 1.000 obras completadas. Referentes nacionales en fachadas arquitectónicas de alto nivel.' },
]

export default function Nosotros() {
  return (
    <>
      <PageBanner
        title="Nosotros"
        subtitle="Más de 22 años transformando la arquitectura comercial de Colombia."
        img={`${import.meta.env.BASE_URL}img/EQ.jpeg`}
        eyebrow="FYR Fachadas & Recubrimientos"
      />

      {/* Historia */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <ScrollReveal>
              <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-6 bg-brand-red/10 px-4 py-2 rounded-full">
                Nuestra Historia
              </span>
              <h2 className="font-heading font-bold uppercase text-dark leading-none tracking-tight mb-6"
                style={{ fontSize: 'clamp(2.4rem, 4.5vw, 5rem)' }}>
                Pioneros en<br /><span className="text-brand-red">Fachadas</span><br />Arquitectónicas
              </h2>
              <p className="font-body text-dark/65 text-base leading-relaxed mb-4">
                Podemos mirar hacia atrás con orgullo, contando con un historial único de logros e innovaciones en arquitectura, planificación y diseño de exteriores e interiores durante más de dos décadas.
              </p>
              <p className="font-body text-dark/65 text-base leading-relaxed mb-4">
                Iniciamos en 2003 siendo pioneros en el diseño de fachadas y recubrimientos. Nuestro primer proyecto para Tiendas Puma nos impulsó en el área de acabados, atrayendo un nuevo estilo de vida urbano.
              </p>
              <p className="font-body text-dark/65 text-base leading-relaxed mb-8">
                La práctica se expandió con proyectos para Puma, Terpel, Hush Puppies, Koaj, Smart Fit, Claro, Derco, Davivienda y centros comerciales.
              </p>
              <ul className="space-y-3">
                {['Ingeniera estructural certificada', 'Materiales importados de primera calidad', 'Equipo técnico especializado'].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 font-body text-sm text-dark/70">
                    <span className="w-5 h-5 rounded-full bg-brand-red/10 flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-brand-red" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="relative">
              <div className="aspect-square overflow-hidden rounded-2xl">
                <img src={`${import.meta.env.BASE_URL}img/OFICINA.jpeg`} alt="FYR Equipo" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute bottom-4 left-4 bg-brand-red rounded-2xl p-5">
                <p className="font-heading font-bold text-3xl text-white leading-none">+22</p>
                <p className="font-body text-xs text-white/70 uppercase tracking-widest mt-1">Años liderando</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-light-2 py-12">
        <div className="container-main">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <p className="font-heading font-bold text-brand-red leading-none mb-2"
                    style={{ fontSize: 'clamp(1.8rem, 3vw, 3rem)' }}>{s.value}</p>
                  <p className="font-heading font-bold text-dark text-xs uppercase tracking-wider mb-1">{s.label}</p>
                  <p className="font-body text-dark/45 text-xs">{s.sub}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container-main">
          <ScrollReveal className="mb-12">
            <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/10 px-4 py-2 rounded-full">
              Nuestra Trayectoria
            </span>
            <h2 className="font-heading font-bold uppercase text-dark leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 5rem)' }}>
              Historia FYR
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {timeline.map((t, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="bg-light-2 rounded-2xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300 group h-full">
                  <span className="font-heading font-bold text-3xl text-brand-red block mb-3">{t.year}</span>
                  <h3 className="font-heading font-bold uppercase text-dark text-base tracking-wide mb-3 group-hover:text-brand-red transition-colors duration-300">{t.title}</h3>
                  <p className="font-body text-dark/55 text-sm leading-relaxed">{t.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-dark">
        <div className="container-main">
          <ScrollReveal className="mb-12 text-center">
            <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/15 px-4 py-2 rounded-full">
              Lo que nos mueve
            </span>
            <h2 className="font-heading font-bold uppercase text-white leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 5rem)' }}>
              Nuestros Valores
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="bg-white/5 rounded-2xl p-8 border border-white/8 hover:border-brand-red/40 hover:bg-white/8 transition-all duration-300 group h-full">
                  <div className="w-8 h-1 bg-brand-red rounded-full mb-6 group-hover:w-14 transition-all duration-300" />
                  <h3 className="font-heading font-bold uppercase text-white text-lg tracking-wide mb-4">{v.title}</h3>
                  <p className="font-body text-white/50 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="py-20 lg:py-28 bg-light-2">
        <div className="container-main">
          <ScrollReveal className="mb-12 text-center">
            <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/10 px-4 py-2 rounded-full">
              Clientes
            </span>
            <h2 className="font-heading font-bold uppercase text-dark leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 5rem)' }}>
              Han Confiado<br />en Nosotros
            </h2>
          </ScrollReveal>
          <div className="flex flex-wrap gap-3 justify-center">
            {clients.map((c, i) => (
              <ScrollReveal key={i} delay={i * 0.04}>
                <span className="inline-block bg-white border border-dark/10 rounded-full px-5 py-2.5 font-heading uppercase tracking-widest text-xs text-dark/60 hover:border-brand-red hover:text-brand-red transition-colors duration-200 cursor-default shadow-sm">
                  {c}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container-main">
          <ScrollReveal>
            <div className="rounded-3xl bg-dark relative overflow-hidden p-12 lg:p-20 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark to-dark-3" />
              <div className="relative z-10">
                <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-6 bg-brand-red/15 px-4 py-2 rounded-full">
                  Hablemos
                </span>
                <h2 className="font-heading font-bold uppercase text-white leading-none tracking-tight mb-6"
                  style={{ fontSize: 'clamp(2.4rem, 5vw, 5.5rem)' }}>
                  ¿Trabajamos<br /><span className="text-brand-red">Juntos?</span>
                </h2>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Link to="/contacto" className="btn-primary">
                    Contactar <ArrowRight size={15} />
                  </Link>
                  <a href="https://api.whatsapp.com/send?phone=573182545222" target="_blank" rel="noopener noreferrer" className="btn-outline">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
