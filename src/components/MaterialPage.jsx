import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import PageBanner from './PageBanner'
import ScrollReveal from './ScrollReveal'
import Lightbox from './Lightbox'

const WA_BASE = "https://api.whatsapp.com/send?phone=573182545222&text=Hola,%20estoy%20interesado%20en%20"

export default function MaterialPage({ material }) {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const galleryImages = material.gallery.map((img, i) => ({
    id: i,
    img,
    title: `${material.name} — Proyecto ${i + 1}`,
    category: material.id,
  }))

  const waLink = `${WA_BASE}${encodeURIComponent(material.name)}.%20%C2%BFMe%20pueden%20dar%20m%C3%A1s%20informaci%C3%B3n?`

  return (
    <>
      <PageBanner
        title={material.name}
        subtitle={material.description}
        img={material.heroImg}
        eyebrow={material.tagline}
      />

      {/* Overview */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/10 px-4 py-2 rounded-full">
                Material Premium
              </span>
              <h2 className="font-heading font-bold text-4xl sm:text-5xl uppercase text-dark leading-none tracking-tight mb-6">
                {material.name}<br /><span className="text-brand-red">en FYR</span>
              </h2>
              <p className="font-body text-dark/60 leading-relaxed mb-8">{material.description}</p>

              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { label: 'Garantía Material', value: '15 años' },
                  { label: 'Garantía Instalación', value: '180 días' },
                ].map((d, i) => (
                  <div key={i} className="bg-light-2 rounded-2xl p-5">
                    <p className="font-heading font-bold text-2xl text-brand-red">{d.value}</p>
                    <p className="font-body text-xs text-dark/50 uppercase tracking-widest mt-1">{d.label}</p>
                  </div>
                ))}
              </div>

              {/* Features */}
              <ul className="space-y-3">
                {material.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-body text-dark/70">
                    <span className="w-4 h-4 rounded-full bg-brand-red/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={9} className="text-brand-red" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-dark-3">
                <img src={material.heroImg} alt={material.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="py-16 bg-light-2">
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

      {/* Applications */}
      <section className="py-16 bg-dark">
        <div className="container-main">
          <ScrollReveal className="mb-10">
            <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/15 px-4 py-2 rounded-full">
              Usos
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl uppercase text-white leading-none tracking-tight">
              Aplicaciones
            </h2>
          </ScrollReveal>
          <div className="flex flex-wrap gap-3">
            {material.applications.map((a, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <span className="inline-block border border-white/15 rounded-full px-5 py-2.5 font-heading uppercase tracking-widest text-xs text-white/60 hover:border-brand-red hover:text-brand-red transition-colors duration-200 cursor-default">
                  {a}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {galleryImages.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container-main">
            <ScrollReveal className="mb-10">
              <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/10 px-4 py-2 rounded-full">
                Galería
              </span>
              <h2 className="font-heading font-bold text-4xl sm:text-5xl uppercase text-dark leading-none tracking-tight">
                Proyectos {material.name}
              </h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-[220px] lg:auto-rows-[260px]">
              {galleryImages.map((img, i) => (
                <ScrollReveal key={i} delay={i * 0.06}
                  className={`relative overflow-hidden rounded-2xl bg-dark cursor-pointer group ${i === 0 ? 'sm:col-span-2' : ''}`}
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
      )}

      {/* CTA */}
      <section className="py-16 bg-light-2">
        <div className="container-main">
          <ScrollReveal>
            <div className="rounded-3xl bg-dark relative overflow-hidden p-12 lg:p-20 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark to-dark-3" />
              <div className="relative z-10">
                <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-6 bg-brand-red/15 px-4 py-2 rounded-full">
                  {material.tagline}
                </span>
                <h2 className="font-heading font-bold uppercase text-white leading-none tracking-tight mb-8"
                  style={{ fontSize: 'clamp(2.4rem, 5vw, 5.5rem)' }}>
                  ¿Interesado en<br /><span className="text-brand-red">{material.name}?</span>
                </h2>
                <div className="flex flex-wrap gap-4 justify-center">
                  <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    Solicitar Cotización <ArrowRight size={15} />
                  </a>
                  <Link to="/contacto" className="btn-outline">Formulario de contacto</Link>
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
