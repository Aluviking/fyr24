import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check, ChevronRight } from 'lucide-react'
import { heroSlides, projects, clients } from '../data/projects'
import { services } from '../data/services'
import { materials } from '../data/materials'
import ScrollReveal from '../components/ScrollReveal'

/* ─── Hero: framed card with rounded corners ─── */
function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [key, setKey] = useState(0)
  const total = heroSlides.length

  useEffect(() => {
    const t = setInterval(() => { setCurrent(p => (p + 1) % total); setKey(k => k + 1) }, 7000)
    return () => clearInterval(t)
  }, [total])

  const goTo = i => { setCurrent(i); setKey(k => k + 1) }
  const slide = heroSlides[current]

  return (
    /* White frame section — rounded hero card floats inside */
    <section className="bg-white h-screen flex flex-col px-3 sm:px-5 lg:px-8 pt-[3.75rem] pb-3">
      <div className="relative flex-1 min-h-0 rounded-3xl overflow-hidden">

        {/* Background image */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={current} className="absolute inset-0"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}>
            <img src={slide.img} alt="" className="w-full h-full object-cover animate-ken-burns" />
            <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/30 to-dark/85" />
          </motion.div>
        </AnimatePresence>

        {/* Center content — leaves room for bottom bar */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pb-24">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={current} className="max-w-4xl mx-auto w-full">
              <motion.span
                className="inline-block font-body text-[10px] uppercase tracking-[0.35em] text-white/80 mb-6 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full border border-white/20"
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                {slide.project}
              </motion.span>

              <motion.h1
                className="font-heading font-bold uppercase text-white leading-none tracking-tight mb-5"
                style={{ fontSize: 'clamp(2.8rem, 7vw, 7.5rem)' }}
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
                {slide.title}<br /><span className="text-brand-red">{slide.subtitle}</span>
              </motion.h1>

              <motion.p
                className="font-body text-white/70 text-base lg:text-lg max-w-lg mx-auto mb-9 leading-relaxed"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.3 }}>
                {slide.desc}
              </motion.p>

              <motion.div className="flex flex-wrap gap-4 justify-center"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }}>
                <Link to="/proyectos" className="btn-primary">Ver Proyectos <ArrowRight size={15} /></Link>
                <a href="https://api.whatsapp.com/send?phone=573182545222" target="_blank" rel="noopener noreferrer" className="btn-outline">WhatsApp</a>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Glass info bar at the bottom ── */}
        <div className="absolute bottom-3 left-3 right-3 bg-dark/55 backdrop-blur-md rounded-2xl px-5 py-4 flex items-center gap-4">

          {/* Project info (hidden on small mobile) */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={current} className="hidden sm:block flex-1 min-w-0"
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              <p className="font-body text-[9px] uppercase tracking-widest text-white/40 mb-0.5">Proyecto</p>
              <p className="font-heading font-bold text-sm uppercase text-white tracking-wide truncate">{slide.project}</p>
            </motion.div>
          </AnimatePresence>

          {/* Counter + progress bar */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="font-heading font-bold text-white/70 text-xs tabular-nums">{String(current + 1).padStart(2, '0')}</span>
            <div className="w-16 sm:w-24 h-0.5 bg-white/15 relative overflow-hidden rounded-full">
              <div key={key} className="absolute inset-y-0 left-0 bg-brand-red animate-progress-bar rounded-full" />
            </div>
            <span className="font-heading text-xs text-white/30 tabular-nums">{String(total).padStart(2, '0')}</span>
          </div>

          {/* Dot navigation */}
          <div className="flex gap-1.5 flex-shrink-0">
            {heroSlides.map((_, i) => (
              <button key={i} onClick={() => goTo(i)} aria-label={`Slide ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${i === current ? 'w-5 h-1.5 bg-brand-red' : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/70'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Stats: 4 cards on light background ─── */
function StatsSection() {
  const stats = [
    { value: '1.000+', label: 'Proyectos', sub: 'En todo Colombia' },
    { value: '22', label: 'Años', sub: 'De experiencia' },
    { value: '100+', label: 'Clientes', sub: 'Empresas líderes' },
    { value: '8', label: 'Materiales', sub: 'De alta calidad' },
  ]
  return (
    <section className="bg-light-2 py-12">
      <div className="container-main">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <ScrollReveal key={i} delay={i * 0.08}>
              <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <p className="font-heading font-bold text-brand-red leading-none mb-2"
                  style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)' }}>{s.value}</p>
                <p className="font-heading font-bold text-dark text-xs uppercase tracking-wider mb-1">{s.label}</p>
                <p className="font-body text-dark/50 text-xs">{s.sub}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── About: image mosaic + text ─── */
function AboutSection() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <ScrollReveal>
            <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-6 bg-brand-red/10 px-4 py-2 rounded-full">
              Quiénes Somos
            </span>
            <h2 className="font-heading font-bold uppercase leading-none tracking-tight text-dark mb-6"
              style={{ fontSize: 'clamp(2.4rem, 4.5vw, 5rem)' }}>
              Pioneros en<br /><span className="text-brand-red">Fachadas</span><br />Arquitectónicas
            </h2>
            <p className="font-body text-dark/65 leading-relaxed mb-6 text-base">
              Desde 2003 somos referentes nacionales en diseño, suministro e instalación de fachadas de alto nivel. Más de 1.000 obras para empresas como Puma, Davivienda, Smart Fit y Derco.
            </p>
            <ul className="space-y-3 mb-10">
              {[
                'Ingeniería certificada en cada proyecto',
                'Materiales con garantía de 15 años',
                'Equipo especializado en fachadas comerciales',
              ].map((f, i) => (
                <li key={i} className="flex items-center gap-3 font-body text-sm text-dark/70">
                  <span className="w-5 h-5 rounded-full bg-brand-red/10 flex items-center justify-center flex-shrink-0">
                    <Check size={10} className="text-brand-red" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Link to="/nosotros" className="btn-outline-dark">
              Conocer más <ArrowRight size={14} />
            </Link>
          </ScrollReveal>

          {/* Image mosaic */}
          <ScrollReveal delay={0.2}>
            <div className="grid grid-cols-2 gap-3 h-[460px] lg:h-[520px]">
              <div className="row-span-2 overflow-hidden rounded-2xl">
                <img src={`${import.meta.env.BASE_URL}img/arquitectura-fachadas-bogota.jpg`} alt="FYR Arquitectura"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="overflow-hidden rounded-2xl">
                <img src={`${import.meta.env.BASE_URL}img/aluminio-compuesto-o-alucobond.jpg`} alt="Alucobond"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="overflow-hidden rounded-2xl">
                <img src={`${import.meta.env.BASE_URL}img/fachadas-alucobond-bogota.jpg`} alt="Fachadas Bogotá"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

/* ─── Services: editorial list ─── */
function ServicesSection() {
  return (
    <section className="py-20 lg:py-32 bg-light-2">
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">

          {/* Label */}
          <ScrollReveal className="lg:col-span-4">
            <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-6 bg-brand-red/10 px-4 py-2 rounded-full">
              Lo que hacemos
            </span>
            <h2 className="font-heading font-bold uppercase text-dark leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.4rem, 4vw, 4.5rem)' }}>
              Nuestros<br />Servicios
            </h2>
            <div className="mt-6 w-10 h-1 bg-brand-red rounded-full" />
            <p className="mt-6 font-body text-dark/60 text-sm leading-relaxed">
              Soluciones integrales desde el diseño hasta la entrega, con estándares de calidad internacional.
            </p>
            <Link to="/servicios" className="mt-8 inline-flex items-center gap-2 font-heading uppercase tracking-widest text-xs text-brand-red hover:gap-4 transition-all duration-300">
              Ver todos <ArrowRight size={12} />
            </Link>
          </ScrollReveal>

          {/* List */}
          <div className="lg:col-span-8 flex flex-col">
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <ScrollReveal key={s.id} delay={i * 0.07}
                  className="group flex items-start gap-5 py-6 border-b border-dark/8 last:border-0 hover:bg-light-2 -mx-4 px-4 rounded-2xl transition-all duration-300 cursor-default">
                  <div className="w-11 h-11 rounded-xl bg-light-2 group-hover:bg-brand-red flex items-center justify-center flex-shrink-0 transition-all duration-300">
                    <Icon size={17} className="text-dark/40 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-heading font-bold text-sm uppercase tracking-wide text-dark group-hover:text-brand-red transition-colors duration-300">
                        {s.name}
                      </h3>
                      <span className="font-heading font-bold text-dark/8 text-2xl ml-2 flex-shrink-0 group-hover:text-brand-red/15 transition-colors duration-300">
                        {s.number}
                      </span>
                    </div>
                    <p className="font-body text-xs text-dark/60 leading-relaxed line-clamp-2">{s.shortDesc}</p>
                  </div>
                  <ChevronRight size={15} className="text-dark/15 group-hover:text-brand-red flex-shrink-0 mt-1 transition-colors duration-300" />
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Alucobond: rounded dark card ─── */
function AlucobondFeature() {
  return (
    <section className="py-10 bg-light-2">
      <div className="container-main">
        <div className="relative rounded-3xl overflow-hidden bg-dark min-h-[520px] lg:min-h-[580px]">
          <img src={`${import.meta.env.BASE_URL}img/aluminio-compuesto-o-alucobond.jpg`} alt="Alucobond"
            className="absolute inset-0 w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-dark/20" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-0 h-full">
            {/* Left: text */}
            <div className="p-10 lg:p-14 xl:p-20 flex flex-col justify-center">
              <ScrollReveal>
                <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-6 bg-brand-red/20 px-4 py-2 rounded-full">
                  Material Líder Nacional
                </span>
                <h2 className="font-heading font-bold uppercase text-white leading-none tracking-tight mb-5"
                  style={{ fontSize: 'clamp(2.8rem, 5vw, 5.5rem)' }}>
                  Alucobond
                </h2>
                <p className="font-body text-white/50 leading-relaxed mb-8 max-w-sm text-sm">
                  Panel de aluminio compuesto original — el material más elegido por arquitectos y empresas líderes para fachadas comerciales de alto impacto.
                </p>
                <Link to="/alucobond" className="btn-primary self-start">
                  Ver Alucobond <ArrowRight size={14} />
                </Link>
              </ScrollReveal>
            </div>

            {/* Right: stats grid */}
            <div className="p-10 lg:p-14 xl:p-20 flex flex-col justify-center">
              <div className="grid grid-cols-2 gap-4">
                {[
                  ['15 años', 'Garantía material'],
                  ['180 días', 'Garantía instalación'],
                  ['+100', 'Acabados disponibles'],
                  ['1.000+', 'Proyectos instalados'],
                ].map(([val, label], i) => (
                  <ScrollReveal key={i} delay={i * 0.08}>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:bg-white/15 transition-all duration-300">
                      <p className="font-heading font-bold text-2xl text-brand-red">{val}</p>
                      <p className="font-body text-[10px] uppercase tracking-widest text-white/40 mt-1">{label}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Materials: image cards with rounded corners ─── */
function MaterialsGrid() {
  const rest = materials.filter(m => !m.featured)

  return (
    <section className="py-20 lg:py-28 bg-light-2">
      <div className="container-main">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <ScrollReveal>
            <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/10 px-4 py-2 rounded-full">
              Catálogo
            </span>
            <h2 className="font-heading font-bold uppercase text-dark leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 5rem)' }}>
              Materiales<br />Premium
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {rest.map((m, i) => (
            <ScrollReveal key={m.id} delay={i * 0.06}>
              <Link to={m.path} className="group relative block overflow-hidden rounded-2xl bg-dark-3 aspect-square">
                <img src={m.thumb} alt={m.name}
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white">{m.name}</h3>
                  <p className="font-body text-[10px] text-white/45 mt-0.5 uppercase tracking-widest">{m.tagline}</p>
                  <div className="flex items-center gap-1 mt-2 text-[10px] font-heading uppercase tracking-widest text-brand-red opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Ver más <ArrowRight size={10} />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Projects: bento with rounded corners ─── */
function ProjectsSection() {
  const featured = projects.slice(0, 8)
  const layout = ['lg:col-span-2 lg:row-span-2', '', 'lg:row-span-2', '', 'lg:col-span-2', '', '', '']

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container-main">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <ScrollReveal>
            <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/10 px-4 py-2 rounded-full">
              Portafolio
            </span>
            <h2 className="font-heading font-bold uppercase text-dark leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 5rem)' }}>
              Nuestros<br />Proyectos
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <Link to="/proyectos" className="btn-outline-dark flex-shrink-0">Ver todos <ArrowRight size={14} /></Link>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-[180px] sm:auto-rows-[210px] lg:auto-rows-[230px]">
          {featured.map((p, i) => (
            <ScrollReveal key={p.id} delay={i * 0.06}
              className={`relative overflow-hidden rounded-2xl bg-dark-3 cursor-pointer group ${layout[i] || ''}`}>
              <img src={p.img} alt={p.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <p className="font-heading font-bold text-sm uppercase text-white tracking-wide">{p.title}</p>
                <p className="text-white/50 text-[10px] font-body uppercase tracking-widest mt-1 capitalize">{p.category}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Process ─── */
function ProcessSection() {
  const steps = [
    { n: '01', t: 'Consulta', d: 'Analizamos tu proyecto y necesidades específicas' },
    { n: '02', t: 'Diseño', d: 'Propuesta visual y selección de materiales' },
    { n: '03', t: 'Cotización', d: 'Presupuesto detallado y transparente' },
    { n: '04', t: 'Instalación', d: 'Equipo certificado ejecuta tu proyecto' },
    { n: '05', t: 'Entrega', d: 'Garantía y acompañamiento post-obra' },
  ]
  return (
    <section className="py-24 bg-dark">
      <div className="container-main">
        <ScrollReveal className="mb-14 text-center">
          <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/15 px-4 py-2 rounded-full">
            Metodología
          </span>
          <h2 className="font-heading font-bold uppercase text-white leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 5rem)' }}>
            Nuestro Proceso
          </h2>
        </ScrollReveal>

        <div className="relative">
          <div className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-px bg-white/8" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((s, i) => (
              <ScrollReveal key={i} delay={i * 0.1} className="group text-center">
                <div className="w-14 h-14 rounded-2xl border-2 border-brand-red/30 group-hover:border-brand-red group-hover:bg-brand-red flex items-center justify-center mb-5 mx-auto transition-all duration-300 bg-dark">
                  <span className="font-heading font-bold text-brand-red group-hover:text-white text-sm transition-colors duration-300">{s.n}</span>
                </div>
                <h4 className="font-heading font-bold uppercase text-white text-sm tracking-widest mb-2">{s.t}</h4>
                <p className="font-body text-white/35 text-xs leading-relaxed">{s.d}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Clients marquee ─── */
function ClientsBar() {
  return (
    <section className="py-12 bg-white overflow-hidden border-y border-dark/5">
      <p className="text-center font-body text-[10px] uppercase tracking-[0.3em] text-dark/30 mb-8">
        Empresas que confían en FYR
      </p>
      <div className="flex gap-14 animate-marquee whitespace-nowrap">
        {[...clients, ...clients].map((c, i) => (
          <span key={i} className="font-heading font-semibold text-xs uppercase tracking-[0.25em] text-dark/20 flex-shrink-0">{c}</span>
        ))}
      </div>
    </section>
  )
}

/* ─── CTA: rounded dark card ─── */
function CtaSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container-main">
        <ScrollReveal>
          <div className="rounded-3xl bg-dark relative overflow-hidden p-12 lg:p-20 text-center">
            <img src={`${import.meta.env.BASE_URL}img/fachadas-diferentes-materiales.jpg`} alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-10" />
            <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark to-dark-3" />
            <div className="relative z-10">
              <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-6 bg-brand-red/15 px-4 py-2 rounded-full">
                Hablemos
              </span>
              <h2 className="font-heading font-bold uppercase text-white leading-none tracking-tight mb-6"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 6.5rem)' }}>
                ¿Listo para<br /><span className="text-brand-red">Transformar</span><br />tu Espacio?
              </h2>
              <p className="font-body text-white/40 text-base max-w-md mx-auto mb-10 leading-relaxed">
                Asesoría personalizada sin costo. Más de 1.000 proyectos respaldan nuestro trabajo.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a href="https://api.whatsapp.com/send?phone=573182545222&text=Hola,%20quiero%20una%20asesor%C3%ADa%20gratuita."
                  target="_blank" rel="noopener noreferrer" className="btn-primary">
                  WhatsApp <ArrowRight size={14} />
                </a>
                <Link to="/contacto" className="btn-outline">
                  Formulario de Contacto
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <HeroSlider />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <AlucobondFeature />
      <MaterialsGrid />
      <ProjectsSection />
      <ProcessSection />
      <ClientsBar />
      <CtaSection />
    </>
  )
}
