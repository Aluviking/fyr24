import ScrollReveal from './ScrollReveal'

export default function SectionHeader({ eyebrow, title, subtitle, light = false, center = false }) {
  return (
    <ScrollReveal className={`mb-12 lg:mb-16 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <span className={`inline-block font-body text-[10px] uppercase tracking-[0.3em] mb-5 px-4 py-2 rounded-full ${
          light ? 'text-brand-red bg-brand-red/20' : 'text-brand-red bg-brand-red/10'
        }`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`font-heading font-bold text-4xl sm:text-5xl lg:text-6xl uppercase leading-none tracking-tight ${
        light ? 'text-white' : 'text-dark'
      }`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 font-body text-base leading-relaxed max-w-2xl ${center ? 'mx-auto' : ''} ${
          light ? 'text-white/60' : 'text-dark/60'
        }`}>
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  )
}
