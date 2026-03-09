const siteConfig = {
  businessName: 'Luxury Dental David',
  tagline: 'Tu salud bucal es nuestra prioridad',
  heroHeadline: 'La sonrisa que siempre soñaste',
  heroSubtext: 'Odontología estética y general de primera clase en David, Chiriquí',
  phone: '6017-0066',
  whatsapp: 'https://wa.me/50760170066?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20cita%20en%20Luxury%20Dental.%20%C2%BFCu%C3%A1ndo%20tienen%20disponibilidad%3F',
  whatsappSimple: 'https://wa.me/50760170066',
  instagram: '@luxurydentaldavid',
  instagramUrl: 'https://www.instagram.com/luxurydentaldavid',
  address: 'Plaza Las Américas, Local #6, Calle Cuarta, David, Chiriquí',
  addressShort: 'Plaza Las Américas, David',
  doctor: 'Dr. Julian Leguizamón',
  doctorTitle: 'Odontología Estética',
  googleRating: 5.0,
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.5!2d-82.431!3d8.427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAve.%204a%20Este%2C%20David%2C%20Chiriqu%C3%AD!5e0!3m2!1ses!2spa!4v1700000000000',
  mapsLink: 'https://maps.google.com/?q=Plaza+Las+Americas+David+Chiriqui+Panama',

  hours: [
    { day: 'Lunes', time: '1:00 p.m. – 6:00 p.m.' },
    { day: 'Martes', time: '1:00 p.m. – 6:00 p.m.' },
    { day: 'Miércoles', time: '1:00 p.m. – 6:00 p.m.' },
    { day: 'Jueves', time: '1:00 p.m. – 6:00 p.m.' },
    { day: 'Viernes', time: '1:00 p.m. – 6:00 p.m.' },
    { day: 'Sábado', time: 'Cerrado' },
    { day: 'Domingo', time: 'Cerrado' },
  ],

  services: [
    {
      name: 'Diseño de Sonrisa',
      description: 'Transformamos tu sonrisa con carillas y restauraciones estéticas personalizadas para un resultado natural y deslumbrante.',
      icon: 'smile',
    },
    {
      name: 'Blanqueamiento Dental',
      description: 'Recupera el brillo natural de tus dientes con nuestro tratamiento de blanqueamiento profesional seguro y efectivo.',
      icon: 'whitening',
    },
    {
      name: 'Carillas Dentales',
      description: 'Láminas ultra finas que corrigen forma, color y alineación para una sonrisa perfecta de forma mínimamente invasiva.',
      icon: 'veneer',
    },
    {
      name: 'Limpieza Dental',
      description: 'Limpieza profesional profunda para mantener tus encías sanas y prevenir enfermedades periodontales.',
      icon: 'cleaning',
    },
    {
      name: 'Endodoncia',
      description: 'Tratamiento de conducto con tecnología avanzada para salvar tus dientes naturales sin dolor.',
      icon: 'root',
    },
    {
      name: 'Prótesis Dental',
      description: 'Restauraciones protésicas de alta calidad que devuelven función y estética a tu sonrisa.',
      icon: 'prosthesis',
    },
    {
      name: 'Calzas y Restauraciones',
      description: 'Reparamos y restauramos tus dientes con materiales estéticos que se integran naturalmente.',
      icon: 'filling',
    },
    {
      name: 'Odontología General',
      description: 'Consultas, evaluaciones y tratamientos preventivos para toda la familia con atención personalizada.',
      icon: 'general',
    },
  ],

  reviews: [
    {
      name: 'María G.',
      rating: 5,
      text: 'Excelente atención y resultados increíbles. Mi diseño de sonrisa quedó perfecto. ¡Totalmente recomendado!',
    },
    {
      name: 'Carlos R.',
      rating: 5,
      text: 'Muy profesional y el ambiente es muy agradable. Me hicieron un blanqueamiento y quedé encantado con el resultado.',
    },
    {
      name: 'Ana P.',
      rating: 5,
      text: 'El mejor dentista de David. Atención de primera, muy cuidadoso y los resultados hablan por sí solos.',
    },
  ],

  faq: [
    {
      q: '¿Cuál es el horario de atención?',
      a: 'Atendemos de lunes a viernes de 1:00 p.m. a 6:00 p.m. Los sábados y domingos permanecemos cerrados.',
    },
    {
      q: '¿Dónde están ubicados?',
      a: 'Estamos en Plaza Las Américas, local #6, Calle Cuarta, David, Chiriquí. Al comienzo de la vía rápida.',
    },
    {
      q: '¿Cómo puedo agendar una cita?',
      a: 'Puedes escribirnos directamente por WhatsApp al 6017-0066 o llamarnos al mismo número para agendar tu cita.',
    },
    {
      q: '¿Qué métodos de pago aceptan?',
      a: 'Aceptamos efectivo y transferencias bancarias. Consulta con nosotros para más opciones de pago.',
    },
    {
      q: '¿Los tratamientos estéticos son dolorosos?',
      a: 'Utilizamos técnicas mínimamente invasivas y anestesia local para garantizar tu comodidad durante todo el procedimiento.',
    },
    {
      q: '¿Cuánto dura un blanqueamiento dental?',
      a: 'El procedimiento de blanqueamiento profesional dura aproximadamente 1 hora y los resultados son inmediatos.',
    },
  ],

  beforeAfter: [
    { image: '/post_6.jpg', label: 'Diseño de Sonrisa' },
    { image: '/post_8.jpg', label: 'Carillas Dentales' },
    { image: '/post_9.jpg', label: 'Restauración Estética' },
    { image: '/post_11.jpg', label: 'Prótesis Dental' },
    { image: '/post_12.jpg', label: 'Carillas de Porcelana' },
  ],

  gallery: [
    '/post_1.jpg',
    '/post_2.jpg',
    '/post_3.jpg',
    '/post_4.jpg',
    '/post_5.jpg',
    '/post_7.jpg',
    '/post_10.jpg',
  ],
}

export default siteConfig
