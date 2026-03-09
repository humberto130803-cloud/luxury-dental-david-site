import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import config from '../siteConfig'

export default function Reviews() {
  return (
    <section id="resenas" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Testimonios</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-dark mb-4">
            Lo que dicen nuestros pacientes
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex text-primary">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} className="fill-primary" />
              ))}
            </div>
            <span className="text-warm-gray font-medium">5.0 en Google</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {config.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-cream rounded-3xl p-8 relative"
            >
              <div className="absolute -top-4 left-8 text-6xl text-primary/20 font-heading">"</div>
              <div className="flex text-primary mb-4 mt-2">
                {[...Array(review.rating)].map((_, j) => (
                  <FiStar key={j} className="fill-primary text-sm" />
                ))}
              </div>
              <p className="text-warm-gray leading-relaxed mb-6 italic">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">{review.name[0]}</span>
                </div>
                <div>
                  <p className="font-semibold text-primary-dark text-sm">{review.name}</p>
                  <p className="text-warm-gray text-xs">Paciente verificado</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
