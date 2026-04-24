import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import ScrollReveal from '../components/ScrollReveal'
import { services } from '../data/services'

const WA_LINK = "https://api.whatsapp.com/send?phone=573182545222&text=Hola,%20estoy%20interesado%20en%20sus%20servicios%20de%20fachadas."

export default function Servicios() {
  return (
    <>
      <PageBanner
        title="Servicios"
        subtitle="Prestamos el servicio de suministro e instalación de materiales livianos para acabados arquitectónicos."
        img={`${import.meta.env.BASE_URL}img/arquitectura-fachadas-bogota.jpg`}
        eyebrow="Lo que hacemos"
      />

      {/* Intro */}
      <section className="py-14 bg-light-2">
        <div className="container-main">
          <ScrollReveal className="max-w-3xl">
            <p className="font-body text-lg text-dark/65 leading-relaxed">
              Acompañamos tu proyecto de fachada <strong className="text-dark font-semibold">de principio a fin</strong>: diseño, gestión, suministro e instalación con estándares de calidad superiores. Nuestro equipo multidisciplinario garantiza resultados que superan las expectativas.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services list */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container-main space-y-4">
          {services.map((s, i) => {
            const Icon = s.icon
            const isEven = i % 2 === 0
            return (
              <ScrollReveal key={s.id}>
                <div className={`grid lg:grid-cols-2 rounded-2xl overflow-hidden bg-light-2`}>
                  {/* Image */}
                  <div className={`relative overflow-hidden h-64 lg:h-[420px] bg-dark-3 ${!isEven ? 'lg:order-2' : ''}`}>
                    <img src={s.img} alt={s.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                    <div className="absolute inset-0 bg-dark/25" />
                    {s.national && (
                      <div className="absolute top-4 left-4 bg-brand-red text-white text-[10px] font-heading uppercase tracking-widest px-4 py-2 rounded-full">
                        Alta Demanda Nacional
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className={`p-8 lg:p-12 xl:p-16 flex flex-col justify-center ${!isEven ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                        <Icon size={20} className="text-brand-red" />
                      </div>
                      <span className="font-heading font-bold text-5xl text-dark/8">{s.number}</span>
                    </div>
                    <h2 className="font-heading font-bold uppercase text-dark leading-none tracking-tight mb-5"
                      style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
                      {s.name}
                    </h2>
                    <p className="font-body text-dark/65 text-sm leading-relaxed mb-6">{s.description}</p>
                    <ul className="space-y-2.5 mb-8">
                      {s.features.map((f, fi) => (
                        <li key={fi} className="flex items-center gap-3 text-sm font-body text-dark/70">
                          <span className="w-4 h-4 rounded-full bg-brand-red/10 flex items-center justify-center flex-shrink-0">
                            <Check size={9} className="text-brand-red" />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary self-start">
                      Solicitar servicio <ArrowRight size={15} />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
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
                  ¿Tienes un proyecto?
                </span>
                <h2 className="font-heading font-bold uppercase text-white leading-none tracking-tight mb-8"
                  style={{ fontSize: 'clamp(2.4rem, 5vw, 5.5rem)' }}>
                  Estamos Listos para<br /><span className="text-brand-red">Trabajar Contigo</span>
                </h2>
                <div className="flex flex-wrap gap-4 justify-center">
                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    WhatsApp <ArrowRight size={15} />
                  </a>
                  <Link to="/contacto" className="btn-outline">
                    Formulario de contacto
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
