import { motion } from 'framer-motion'
import { FiMapPin, FiClock, FiPhone } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import config from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Encuéntranos</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-dark mb-4">
            Visítanos en David, Chiriquí
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="text-primary text-xl" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-primary-dark mb-1">Dirección</h3>
                  <p className="text-warm-gray">{config.address}</p>
                  <p className="text-warm-gray text-sm mt-1">Al comienzo de la vía rápida</p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <FiPhone className="text-primary text-xl" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-primary-dark mb-1">Contacto</h3>
                  <p className="text-warm-gray">{config.phone}</p>
                  <a
                    href={config.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium text-sm mt-1"
                  >
                    <FaWhatsapp /> Escribir por WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <FiClock className="text-primary text-xl" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-primary-dark mb-3">Horario</h3>
                  <div className="space-y-2">
                    {config.hours.map((h) => (
                      <div key={h.day} className="flex justify-between text-sm">
                        <span className="text-primary-dark font-medium">{h.day}</span>
                        <span className={h.time === 'Cerrado' ? 'text-accent' : 'text-warm-gray'}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-lg h-[400px] lg:h-full min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.5!2d-82.431!3d8.427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa5610d6c5c2e73%3A0x1!2sPlaza%20Las%20Am%C3%A9ricas%2C%20David!5e0!3m2!1ses!2spa!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Luxury Dental David"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
