import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import config from '../siteConfig'

export default function CTA() {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1920&q=80"
          alt="Sonrisa perfecta"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/90 via-primary-dark/80 to-primary/70" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            ¿Listo para transformar tu sonrisa?
          </h2>
          <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
            Agenda tu consulta hoy y descubre cómo podemos ayudarte a lograr la sonrisa que siempre soñaste
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={config.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-primary hover:bg-gold-soft text-white px-10 py-5 rounded-full text-lg font-semibold transition-all shadow-2xl flex items-center gap-3"
            >
              <FaWhatsapp className="text-2xl" />
              Agendar Mi Cita Ahora
            </a>
            <a
              href={`tel:+507${config.phone.replace('-', '')}`}
              className="text-white/80 hover:text-primary border border-white/30 hover:border-primary px-10 py-5 rounded-full text-lg font-medium transition-all"
            >
              Llamar: {config.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
