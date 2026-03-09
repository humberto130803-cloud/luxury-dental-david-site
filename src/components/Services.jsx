import { motion } from 'framer-motion'
import { FiSmile, FiSun, FiLayers, FiDroplet, FiTarget, FiGrid, FiTool, FiActivity } from 'react-icons/fi'
import config from '../siteConfig'

const iconMap = {
  smile: FiSmile,
  whitening: FiSun,
  veneer: FiLayers,
  cleaning: FiDroplet,
  root: FiTarget,
  prosthesis: FiGrid,
  filling: FiTool,
  general: FiActivity,
}

export default function Services() {
  return (
    <section id="servicios" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Nuestros Servicios</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-dark mb-4">
            Cuidamos cada detalle de tu sonrisa
          </h2>
          <p className="text-warm-gray max-w-2xl mx-auto">
            Ofrecemos una gama completa de tratamientos dentales con enfoque estético y funcional
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {config.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FiSmile
            return (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-cream hover:bg-primary rounded-3xl p-6 sm:p-8 transition-all duration-500 hover:shadow-xl cursor-default"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 group-hover:bg-white/20 flex items-center justify-center mb-5 transition-colors">
                  <Icon className="text-primary group-hover:text-white text-2xl transition-colors" />
                </div>
                <h3 className="font-heading text-xl font-bold text-primary-dark group-hover:text-white mb-3 transition-colors">
                  {service.name}
                </h3>
                <p className="text-warm-gray group-hover:text-white/80 text-sm leading-relaxed transition-colors">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href={config.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-gold-soft transition-colors shadow-lg"
          >
            Consultar Disponibilidad
          </a>
        </motion.div>
      </div>
    </section>
  )
}
