import { motion } from 'framer-motion'

export default function PageBanner({ title, subtitle, img, eyebrow }) {
  return (
    <section className="bg-white px-3 sm:px-5 lg:px-8 pt-14 pb-3">
      <div className="relative h-[45vh] min-h-[280px] max-h-[420px] rounded-3xl overflow-hidden">
        {img && (
          <img src={img} alt={title} className="absolute inset-0 w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/55 via-dark/35 to-dark/85" />

        <div className="absolute inset-0 flex flex-col justify-end px-8 sm:px-12 lg:px-14 pb-10 lg:pb-12">
          {eyebrow && (
            <motion.span
              className="inline-block self-start font-body text-[10px] uppercase tracking-[0.35em] text-white/80 mb-4 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full border border-white/20"
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              {eyebrow}
            </motion.span>
          )}
          <motion.h1
            className="font-heading font-bold uppercase text-white leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 6rem)' }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              className="mt-4 text-white/65 font-body text-sm sm:text-base max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  )
}
