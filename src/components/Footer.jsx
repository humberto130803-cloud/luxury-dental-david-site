import { FiMapPin, FiPhone, FiClock, FiInstagram } from 'react-icons/fi'
import config from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.jpg" alt="Logo" className="w-12 h-12 rounded-full object-cover border-2 border-primary" />
              <div>
                <h3 className="font-heading text-xl font-bold">{config.businessName}</h3>
                <p className="text-primary text-sm">{config.doctorTitle}</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              {config.tagline}. Clínica dental premium especializada en odontología estética en David, Chiriquí.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold mb-6 text-primary">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-sm">
                <FiMapPin className="text-primary mt-1 flex-shrink-0" />
                <span className="text-white/70">{config.address}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <FiPhone className="text-primary flex-shrink-0" />
                <a href={`tel:+507${config.phone.replace('-', '')}`} className="text-white/70 hover:text-primary transition-colors">
                  {config.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <FiInstagram className="text-primary flex-shrink-0" />
                <a href={config.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-primary transition-colors">
                  {config.instagram}
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold mb-6 text-primary">Horario</h4>
            <div className="space-y-2">
              {config.hours.map((h) => (
                <div key={h.day} className="flex justify-between text-sm">
                  <span className="text-white/70">{h.day}</span>
                  <span className={h.time === 'Cerrado' ? 'text-accent' : 'text-white/50'}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} {config.businessName}. Todos los derechos reservados.
          </p>
          <p className="text-white/40 text-sm">
            Desarrollado por{' '}
            <a href="https://axiomsais.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-gold-soft transition-colors">
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
