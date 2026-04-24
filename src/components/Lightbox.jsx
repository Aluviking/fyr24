import { useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  const current = images[currentIndex]

  const handleKey = useCallback((e) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowLeft') onPrev()
    if (e.key === 'ArrowRight') onNext()
  }, [onClose, onPrev, onNext])

  useEffect(() => {
    document.addEventListener('keydown', handleKey)
    document.body.classList.add('lightbox-open')
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.classList.remove('lightbox-open')
    }
  }, [handleKey])

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-dark/95 backdrop-blur-md" onClick={onClose} />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 w-10 h-10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors duration-200"
          aria-label="Cerrar"
        >
          <X size={22} />
        </button>

        {/* Counter */}
        <div className="absolute top-5 left-5 z-10 font-heading text-xs text-white/50 uppercase tracking-widest">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Prev */}
        <button
          onClick={onPrev}
          className="absolute left-4 sm:left-8 z-10 w-12 h-12 flex items-center justify-center border border-white/20 text-white hover:bg-white/10 transition-colors duration-200 disabled:opacity-30"
          aria-label="Anterior"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Image */}
        <motion.div
          key={currentIndex}
          className="relative z-10 max-w-5xl max-h-[80vh] mx-16 sm:mx-24 w-full"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
        >
          <img
            src={current.img}
            alt={current.title}
            className="w-full max-h-[75vh] object-contain"
          />
          <div className="mt-4 text-center">
            <p className="font-heading font-semibold uppercase tracking-widest text-sm text-white">{current.title}</p>
            <p className="text-xs text-white/40 font-body mt-1 capitalize">{current.category}</p>
          </div>
        </motion.div>

        {/* Next */}
        <button
          onClick={onNext}
          className="absolute right-4 sm:right-8 z-10 w-12 h-12 flex items-center justify-center border border-white/20 text-white hover:bg-white/10 transition-colors duration-200"
          aria-label="Siguiente"
        >
          <ChevronRight size={22} />
        </button>
      </motion.div>
    </AnimatePresence>,
    document.body
  )
}
