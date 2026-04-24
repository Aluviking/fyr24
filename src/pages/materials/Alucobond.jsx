import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { materials } from '../../data/materials'
import ScrollReveal from '../../components/ScrollReveal'
import Lightbox from '../../components/Lightbox'

const WA_LINK = "https://api.whatsapp.com/send?phone=573182545222&text=Hola,%20estoy%20interesado%20en%20Alucobond.%20%C2%BFMe%20pueden%20dar%20m%C3%A1s%20informaci%C3%B3n?"

const material = materials.find(m => m.id === 'alucobond')
const galleryImages = material.gallery.map((img, i) => ({ id: i, img, title: `Alucobond — Proyecto ${i + 1}`, category: 'alucobond' }))

const B = import.meta.env.BASE_URL
const applications = [
  { title: 'Concesionarios', img: B + 'img/fachadas-aluminio-bogota.jpg' },
  { title: 'Bancos y Financieras', img: B + 'img/fachadas-alucobond-bogota.jpg' },
  { title: 'Centros Comerciales', img: B + 'img/fachadas-para-establecimientos-comerciales.jpg' },
  { title: 'Establecimientos Comerciales', img: B + 'img/fachadas-para-establecimientos-comerciales-fyr.jpg' },
]

export default function Alucobond() {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  return (
    <>
      {/* Hero — framed card (same as PageBanner) */}
      <section className="bg-white px-3 sm:px-5 lg:px-8 pt-14 pb-3">
        <div className="relative h-[55vh] min-h-[340px] max-h-[540px] rounded-3xl overflow-hidden">
          <img src={material.heroImg} alt="Alucobond FYR" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/55 via-dark/30 to-dark/90" />

          <div className="absolute inset-0 flex flex-col justify-end px-8 sm:px-12 lg:px-14 pb-10 lg:pb-12">
            <motion.span
              className="inline-block self-start font-body text-[10px] uppercase tracking-[0.35em] text-white/80 mb-4 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full border border-white/20"
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              Material Destacado
            </motion.span>
            <motion.div
              className="inline-block self-start mb-3 bg-brand-red px-4 py-1.5 rounded-full"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <span className="font-body text-[10px] uppercase tracking-widest text-white">{material.tagline}</span>
            </motion.div>
            <motion.h1
              className="font-heading font-bold uppercase text-white leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 7vw, 7rem)' }}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              {material.name}
            </motion.h1>
            <motion.p
              className="mt-4 text-white/65 font-body text-sm sm:text-base max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}>
              {material.description}
            </motion.p>
            <motion.div className="mt-6 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Solicitar Cotización <ArrowRight size={15} />
              </a>
              <Link to="/proyectos" className="btn-outline">Ver Proyectos</Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What is Alucobond */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/10 px-4 py-2 rounded-full">
                ¿Qué es?
              </span>
              <h2 className="font-heading font-bold text-4xl sm:text-5xl uppercase text-dark leading-none tracking-tight mb-6">
                El Material<br /><span className="text-brand-red">Líder en</span><br />Fachadas
              </h2>
              <p className="font-body text-dark/60 leading-relaxed mb-4">
                Alucobond es el panel de aluminio compuesto original, creado y desarrollado por 3A Composites. Está formado por dos láminas de aluminio con un núcleo de mineral no combustible, ofreciendo una combinación única de rigidez, ligereza y versatilidad estética.
              </p>
              <p className="font-body text-dark/60 leading-relaxed mb-8">
                Es el material preferido por arquitectos y diseñadores en todo el mundo para la creación de fachadas contemporáneas de alto impacto visual. En Colombia, FYR es uno de los instaladores con mayor experiencia en este material.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Garantía Material', value: '15 años' },
                  { label: 'Garantía Instalación', value: '180 días' },
                  { label: 'Acabados', value: '+100 opciones' },
                  { label: 'Peso', value: '4.7 kg/m²' },
                ].map((d, i) => (
                  <div key={i} className="bg-light-2 rounded-2xl p-5">
                    <p className="font-heading font-bold text-2xl text-brand-red">{d.value}</p>
                    <p className="font-body text-xs text-dark/50 uppercase tracking-widest mt-1">{d.label}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                <img src={`${import.meta.env.BASE_URL}img/aluminio-compuesto-o-alucobond.jpg`} alt="Alucobond" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 lg:py-24 bg-dark">
        <div className="container-main">
          <ScrollReveal className="mb-12">
            <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/15 px-4 py-2 rounded-full">
              Por qué elegirnos
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl uppercase text-white leading-none tracking-tight">
              Características
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {material.features.map((f, i) => (
              <ScrollReveal key={i} delay={i * 0.07}>
                <div className="flex items-start gap-4 bg-white/5 rounded-2xl p-6 border border-white/8 hover:border-brand-red/30 hover:bg-white/8 transition-all duration-300">
                  <span className="w-5 h-5 rounded-full bg-brand-red/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={10} className="text-brand-red" />
                  </span>
                  <p className="font-body text-sm text-white/70 leading-relaxed">{f}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="py-20 lg:py-24 bg-light-2">
        <div className="container-main">
          <ScrollReveal className="mb-10">
            <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/10 px-4 py-2 rounded-full">
              Ficha Técnica
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl uppercase text-dark leading-none tracking-tight">
              Especificaciones
            </h2>
          </ScrollReveal>
          <div className="max-w-2xl bg-white rounded-2xl overflow-hidden shadow-sm">
            {material.specs.map((s, i) => (
              <ScrollReveal key={i} delay={i * 0.06}
                className={`flex items-center justify-between px-6 py-4 ${i < material.specs.length - 1 ? 'border-b border-dark/8' : ''}`}>
                <span className="font-heading uppercase text-sm tracking-widest text-dark/50">{s.label}</span>
                <span className="font-heading font-bold text-dark">{s.value}</span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="container-main">
          <ScrollReveal className="mb-10">
            <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/10 px-4 py-2 rounded-full">
              Galería
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl uppercase text-dark leading-none tracking-tight">
              Proyectos Alucobond
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-[220px] lg:auto-rows-[260px]">
            {galleryImages.map((img, i) => (
              <ScrollReveal key={i} delay={i * 0.06}
                className={`relative overflow-hidden rounded-2xl bg-dark cursor-pointer group ${i === 0 ? 'sm:col-span-2 row-span-2' : ''}`}
                onClick={() => setLightboxIndex(i)}>
                <img src={img.img} alt={img.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="font-heading font-bold text-sm uppercase text-white tracking-wide">{img.title}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-20 lg:py-24 bg-light-2">
        <div className="container-main">
          <ScrollReveal className="mb-10">
            <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/10 px-4 py-2 rounded-full">
              Dónde se usa
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl uppercase text-dark leading-none tracking-tight">
              Aplicaciones
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {applications.map((a, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="relative overflow-hidden rounded-2xl bg-dark h-56 group cursor-default">
                  <img src={a.img} alt={a.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="font-heading font-bold text-sm uppercase text-white tracking-wide text-center">{a.title}</p>
                  </div>
                </div>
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
                  {material.tagline}
                </span>
                <h2 className="font-heading font-bold uppercase text-white leading-none tracking-tight mb-4"
                  style={{ fontSize: 'clamp(2.4rem, 5vw, 5.5rem)' }}>
                  ¿Tu Fachada en<br /><span className="text-brand-red">Alucobond?</span>
                </h2>
                <p className="font-body text-white/55 text-base max-w-md mx-auto mb-8 leading-relaxed">
                  Cotización sin costo. Asesoría personalizada con nuestros especialistas.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    Solicitar Cotización <ArrowRight size={15} />
                  </a>
                  <Link to="/contacto" className="btn-outline">Formulario de Contacto</Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex(i => (i - 1 + galleryImages.length) % galleryImages.length)}
          onNext={() => setLightboxIndex(i => (i + 1) % galleryImages.length)}
        />
      )}
    </>
  )
}
