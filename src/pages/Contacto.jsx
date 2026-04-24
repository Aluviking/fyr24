import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import ScrollReveal from '../components/ScrollReveal'

const WA_LINK = "https://api.whatsapp.com/send?phone=573182545222&text=Hola,%20estoy%20interesado%20en%20sus%20servicios%20de%20fachadas."

const contactInfo = [
  { icon: Phone, label: 'Teléfono', value: '+57 (601) 456 0709', href: 'tel:+576014560709' },
  { icon: Phone, label: 'WhatsApp / Celular', value: '+57 318 254 5222', href: WA_LINK },
  { icon: Mail, label: 'Correo Electrónico', value: 'recepcion@fyr24.com', href: 'mailto:recepcion@fyr24.com' },
  { icon: MapPin, label: 'Dirección', value: 'Cl. 47 Sur #19-21, Santa Lucía, Bogotá', href: null },
  { icon: Clock, label: 'Horario', value: 'Lun – Vie: 8:00am – 6:00pm', href: null },
]

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', correo: '', telefono: '', mensaje: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `Hola, me llamo *${form.nombre}*.\nTeléfono: ${form.telefono}\nCorreo: ${form.correo}\nMensaje: ${form.mensaje}`
    const url = `https://api.whatsapp.com/send?phone=573182545222&text=${encodeURIComponent(msg)}`
    window.open(url, '_blank')
    setSent(true)
    setTimeout(() => { setSent(false); setForm({ nombre: '', correo: '', telefono: '', mensaje: '' }) }, 5000)
  }

  const inputClass = "w-full bg-white rounded-xl px-4 py-3.5 text-dark text-sm font-body placeholder-dark/30 outline-none border border-dark/10 focus:border-brand-red transition-colors duration-300"

  return (
    <>
      <PageBanner
        title="Contacto"
        subtitle="Estamos atentos a cualquier información que requiera acerca de nuestro trabajo."
        img={`${import.meta.env.BASE_URL}img/diseno-fachadas-bogota.jpg`}
        eyebrow="Hablemos"
      />

      <section className="py-16 lg:py-24 bg-light-2">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">

            {/* Form */}
            <ScrollReveal>
              <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-sm">
                <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-5 bg-brand-red/10 px-4 py-2 rounded-full">
                  Escríbenos
                </span>
                <h2 className="font-heading font-bold text-4xl uppercase text-dark leading-none tracking-tight mb-8">
                  Cuéntanos tu<br /><span className="text-brand-red">Proyecto</span>
                </h2>

                {sent ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle size={32} className="text-brand-red" />
                    </div>
                    <p className="font-heading font-bold text-xl uppercase text-dark mb-2">¡Mensaje Enviado!</p>
                    <p className="font-body text-dark/50 text-sm">Te hemos redirigido a WhatsApp. ¡Pronto te contactamos!</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-heading uppercase text-xs tracking-widest text-dark/40 mb-2">Nombre *</label>
                        <input name="nombre" value={form.nombre} onChange={handleChange} required placeholder="Tu nombre completo" className={inputClass} />
                      </div>
                      <div>
                        <label className="block font-heading uppercase text-xs tracking-widest text-dark/40 mb-2">Teléfono *</label>
                        <input name="telefono" value={form.telefono} onChange={handleChange} required placeholder="3XX XXX XXXX" className={inputClass} />
                      </div>
                    </div>
                    <div>
                      <label className="block font-heading uppercase text-xs tracking-widest text-dark/40 mb-2">Correo electrónico *</label>
                      <input name="correo" type="email" value={form.correo} onChange={handleChange} required placeholder="tu@correo.com" className={inputClass} />
                    </div>
                    <div>
                      <label className="block font-heading uppercase text-xs tracking-widest text-dark/40 mb-2">Mensaje</label>
                      <textarea name="mensaje" value={form.mensaje} onChange={handleChange} rows={5} placeholder="Cuéntanos sobre tu proyecto de fachada..." className={`${inputClass} resize-none`} />
                    </div>
                    <div className="pt-2">
                      <button type="submit" className="btn-primary w-full sm:w-auto justify-center">
                        Enviar por WhatsApp <Send size={14} />
                      </button>
                      <p className="text-xs text-dark/30 font-body mt-3">Al enviar, serás redirigido a WhatsApp con tu mensaje listo.</p>
                    </div>
                  </form>
                )}
              </div>
            </ScrollReveal>

            {/* Info */}
            <ScrollReveal delay={0.15} className="flex flex-col gap-4">
              <span className="inline-block font-body text-[10px] uppercase tracking-[0.3em] text-brand-red mb-1 bg-brand-red/10 px-4 py-2 rounded-full self-start">
                Información de Contacto
              </span>

              <div className="space-y-3">
                {contactInfo.map((c, i) => {
                  const Icon = c.icon
                  return (
                    <div key={i} className="bg-white rounded-2xl px-5 py-4 flex items-center gap-4 shadow-sm">
                      <div className="w-10 h-10 bg-brand-red/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon size={16} className="text-brand-red" />
                      </div>
                      <div>
                        <p className="font-heading uppercase text-[10px] tracking-widest text-dark/40 mb-0.5">{c.label}</p>
                        {c.href ? (
                          <a href={c.href} target={c.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer"
                            className="font-body text-dark text-sm font-medium hover:text-brand-red transition-colors duration-200">
                            {c.value}
                          </a>
                        ) : (
                          <p className="font-body text-dark text-sm font-medium">{c.value}</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* WhatsApp direct CTA */}
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#25D366]/10 border border-[#25D366]/25 rounded-2xl p-5 hover:bg-[#25D366]/20 transition-colors duration-300 group">
                <div className="w-11 h-11 bg-[#25D366] flex items-center justify-center rounded-xl flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-bold uppercase text-sm text-dark tracking-wide group-hover:text-[#25D366] transition-colors">WhatsApp Directo</p>
                  <p className="font-body text-xs text-dark/50 mt-0.5">Respuesta en minutos</p>
                </div>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-6 bg-light-2">
        <div className="container-main">
          <ScrollReveal>
            <div className="rounded-3xl overflow-hidden h-72 lg:h-96 shadow-sm">
              <iframe
                title="Ubicación FYR Fachadas y Recubrimientos"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15906.62936576723!2d-74.0677408!3d4.6550529!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xbba38d1c1b9ad6d5!2sFachadas%20y%20Recubrimientos!5e0!3m2!1ses-419!2sco!4v1635036733402!5m2!1ses-419!2sco"
                className="w-full h-full border-0 filter grayscale contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
