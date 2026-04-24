import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import ScrollReveal from '../components/ScrollReveal'
import Lightbox from '../components/Lightbox'
import { projects, filters } from '../data/projects'

export default function Proyectos() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filtered = activeFilter === 'all' ? projects : projects.filter(p => p.category === activeFilter)

  const openLightbox = (i) => setLightboxIndex(i)
  const closeLightbox = () => setLightboxIndex(null)
  const prevImage = () => setLightboxIndex(i => (i - 1 + filtered.length) % filtered.length)
  const nextImage = () => setLightboxIndex(i => (i + 1) % filtered.length)

  const bentoSizes = [
    'col-span-2 row-span-2', '', 'row-span-2', '', 'col-span-2', '',
    '', 'col-span-2', '', '', '', 'row-span-2',
    'col-span-2', '', '', '', 'col-span-2', '',
    '', '', 'row-span-2', 'col-span-2', '', '',
  ]

  return (
    <>
      <PageBanner
        title="Proyectos"
        subtitle="Más de 1.000 proyectos realizados en Colombia. Galería de nuestro portafolio arquitectónico."
        img={`${import.meta.env.BASE_URL}img/fachadas-diferentes-materiales.jpg`}
        eyebrow="Portafolio"
      />

      <section className="py-12 lg:py-20 bg-white">
        <div className="container-main">

          {/* Filters */}
          <ScrollReveal className="flex flex-wrap gap-2 mb-10 lg:mb-14">
            {filters.map(f => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`font-heading font-semibold uppercase tracking-widest text-xs px-5 py-2.5 rounded-full border transition-all duration-200 ${
                  activeFilter === f.id
                    ? 'bg-brand-red border-brand-red text-white'
                    : 'border-dark/20 text-dark/60 hover:border-dark hover:text-dark bg-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </ScrollReveal>

          {/* Counter */}
          <ScrollReveal className="mb-6">
            <p className="font-body text-sm text-dark/40">
              Mostrando <strong className="text-dark">{filtered.length}</strong> proyectos
            </p>
          </ScrollReveal>

          {/* Bento Grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-[200px] sm:auto-rows-[220px] lg:auto-rows-[240px]"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => {
                const sizeClass = bentoSizes[i % bentoSizes.length] || ''
                const isWide = sizeClass.includes('col-span-2')
                const isTall = sizeClass.includes('row-span-2')

                return (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.88 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className={`relative overflow-hidden rounded-2xl bg-dark cursor-pointer group ${isWide ? 'sm:col-span-2' : ''} ${isTall ? 'row-span-2' : ''}`}
                    onClick={() => openLightbox(i)}
                  >
                    <img src={p.img} alt={p.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <p className="font-heading font-bold text-base uppercase text-white tracking-wide">{p.title}</p>
                      <p className="text-brand-red text-[10px] font-heading uppercase tracking-widest mt-1 capitalize">{p.category}</p>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-light-2">
        <div className="container-main">
          <ScrollReveal>
            <div className="rounded-3xl bg-dark relative overflow-hidden p-12 lg:p-20 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark to-dark-3" />
              <div className="relative z-10">
                <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-6 bg-brand-red/15 px-4 py-2 rounded-full">
                  Tu proyecto
                </span>
                <h2 className="font-heading font-bold uppercase text-white leading-none tracking-tight mb-8"
                  style={{ fontSize: 'clamp(2.4rem, 5vw, 5.5rem)' }}>
                  ¿Tu Proyecto,<br /><span className="text-brand-red">el Próximo?</span>
                </h2>
                <a href="https://api.whatsapp.com/send?phone=573182545222&text=Hola,%20estoy%20interesado%20en%20un%20proyecto%20de%20fachada."
                  target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Hablar con un especialista <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </>
  )
}
