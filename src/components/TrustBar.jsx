import { motion } from 'framer-motion'
import { FiShield, FiAward, FiHeart, FiClock } from 'react-icons/fi'

const badges = [
  { icon: FiAward, label: 'Odontología Estética', sub: 'Especializada' },
  { icon: FiShield, label: 'Equipos Modernos', sub: 'Tecnología avanzada' },
  { icon: FiHeart, label: 'Atención Premium', sub: 'Experiencia de lujo' },
  { icon: FiClock, label: 'Resultados Inmediatos', sub: 'En una sola visita' },
]

export default function TrustBar() {
  return (
    <section className="relative -mt-12 z-20 max-w-6xl mx-auto px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-3 sm:gap-4"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                <badge.icon className="text-primary text-xl sm:text-2xl" />
              </div>
              <div>
                <p className="font-semibold text-primary-dark text-sm sm:text-base leading-tight">{badge.label}</p>
                <p className="text-warm-gray text-xs sm:text-sm">{badge.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
