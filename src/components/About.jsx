import { motion } from 'framer-motion'
import config from '../siteConfig'

export default function About() {
  return (
    <section id="nosotros" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80"
                alt="Consultorio dental"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-2xl shadow-xl hidden sm:block">
              <p className="text-3xl font-heading font-bold">5.0</p>
              <p className="text-sm font-light">★★★★★ Google</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Sobre Nosotros</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-dark mb-6 leading-tight">
              Experiencia dental premium en David
            </h2>
            <p className="text-warm-gray leading-relaxed mb-6">
              En <strong className="text-primary-dark">Luxury Dental David</strong>, liderada por el{' '}
              <strong className="text-primary-dark">{config.doctor}</strong>, especialista en{' '}
              <em>odontología estética</em>, nos dedicamos a transformar sonrisas con los más altos
              estándares de calidad y atención personalizada.
            </p>
            <p className="text-warm-gray leading-relaxed mb-8">
              Cada paciente recibe un plan de tratamiento único, diseñado para lograr resultados
              naturales y duraderos. Utilizamos materiales y técnicas de última generación en un
              ambiente cálido y acogedor donde tu comodidad es nuestra prioridad.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: '971+', label: 'Seguidores en Instagram' },
                { number: '5.0', label: 'Calificación en Google' },
                { number: '100%', label: 'Compromiso con tu sonrisa' },
                { number: '6+', label: 'Servicios especializados' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="bg-cream rounded-2xl p-4 text-center"
                >
                  <p className="text-2xl font-heading font-bold text-primary">{stat.number}</p>
                  <p className="text-xs text-warm-gray mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
