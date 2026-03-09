import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import config from '../siteConfig'

export default function Promo() {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&q=80"
          alt="Sonrisa brillante"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 to-primary/80" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-white/20 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Promociones Especiales
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Limpieza Dental desde <span className="text-accent-peach">$25</span>
            </h2>
            <p className="text-white/80 text-lg mb-4">
              Blanqueamiento dental profesional por solo <strong className="text-white">$100</strong>
            </p>
            <p className="text-white/60 mb-8">
              Agenda tu cita hoy y luce la sonrisa que mereces. Consulta disponibilidad por WhatsApp.
            </p>
            <a
              href={config.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-primary-dark px-8 py-4 rounded-full font-semibold hover:bg-cream transition-colors shadow-xl text-lg"
            >
              <FaWhatsapp className="text-green-600 text-xl" />
              Aprovechar Promoción
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden md:block"
          >
            <img
              src="/post_5.jpg"
              alt="Blanqueamiento dental antes y después"
              className="rounded-3xl shadow-2xl border-4 border-white/20"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
