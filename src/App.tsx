/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import {
  Instagram,
  MapPin,
  Phone,
  Clock,
  ChevronRight,
  Star,
  Scissors,
  User,
  Shovel as Razor,
  Menu,
  X,
  MessageCircle
} from "lucide-react";
import { useState, useEffect } from "react";

// --- Types ---
interface Review {
  name: string;
  comment: string;
  rating: number;
}

interface Service {
  name: string;
  price: string;
  description: string;
  icon: any;
}

// --- Data ---
const REVIEWS: Review[] = [
  {
    name: "Josue Emanuel Feria Noa",
    comment: "Excelente servicio. El resultado superó mis expectativas. El barbero realmente se toma su tiempo para que todo quede simétrico y bien hecho. La atención demasiado buenaaa.",
    rating: 5
  },
  {
    name: "Paolo Chirinos",
    comment: "No puede existir mejor atención y calidad en Arequipa. Sócrates 10/10 🔝",
    rating: 5
  },
  {
    name: "Moises Quispe Soncco",
    comment: "Muy buena atención",
    rating: 5
  },
  {
    name: "Mauricio Lopez",
    comment: "Gran barberia, los cortes muy bien hechos y atención de buena calidad, sin duda todo 10/10",
    rating: 5
  },
  {
    name: "Dany S.I.",
    comment: "Excelente servicio me encantó se volverá mi barbería oficial 100% recomendado atención espectacular 💯 la mejor barbería de Arequipa.",
    rating: 5
  },
  {
    name: "Kevin Monge carpio",
    comment: "Excelente Servicio de semi ondulación, te atienden con una calidez A1 poco vista en otras barberías y no te aburres en la espera te hacen sentir como en casa.",
    rating: 5
  }
];

const SERVICES: Service[] = [
  {
    name: "Corte Clásico",
    price: "S/ 35",
    description: "Corte tradicional con terminados a navaja y lavado premium.",
    icon: Scissors
  },
  {
    name: "Barba Real",
    price: "S/ 25",
    description: "Perfilado de barba con toalla caliente y aceites esenciales.",
    icon: Razor
  },
  {
    name: "Sócrates Signature",
    price: "S/ 50",
    description: "Corte de cabello + Barba + Ritual exfoliante facial.",
    icon: Star
  },
  {
    name: "Ondulación Semi",
    price: "S/ 60+",
    description: "Tratamiento de textura para un look moderno y duradero.",
    icon: User
  }
];

// --- Components ---

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "glass py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center overflow-hidden flex-shrink-0">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F966c8ed56e9d4210bb8c6ec8e3e7d458%2F11009c898572410eb3d65331b37c7d60?format=webp&width=800&height=1200"
              alt="Sócrates Logo"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="font-display font-bold text-2xl tracking-tighter uppercase italic">
            SÓCRATES
            <span className="block text-[10px] tracking-[0.3em] font-light non-italic text-gray-400 -mt-1">BARBER SHOP</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase">
          <a href="#services" className="hover:text-gray-400 transition-colors">Servicios</a>
          <a href="#reviews" className="hover:text-gray-400 transition-colors">Reseñas</a>
          <a href="#location" className="hover:text-gray-400 transition-colors">Contacto</a>
          <a
            href="https://wa.me/51948379876?text=Hola%20Sócrates%2C%20quisiera%20agendar%20una%20cita%20para%20un%20corte.%20¿Cuál%20es%20tu%20disponibilidad%3F"
            target="_blank"
            className="px-6 py-2 border border-white hover:bg-white hover:text-black transition-all duration-300 rounded-full"
          >
            Reservar
          </a>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full glass p-6 md:hidden flex flex-col gap-6 text-center tracking-widest uppercase text-sm"
        >
          <a href="#services" onClick={() => setIsMenuOpen(false)}>Servicios</a>
          <a href="#reviews" onClick={() => setIsMenuOpen(false)}>Reseñas</a>
          <a href="#location" onClick={() => setIsMenuOpen(false)}>Contacto</a>
        </motion.div>
      )}
    </nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F966c8ed56e9d4210bb8c6ec8e3e7d458%2F4baa78bd064746e8a55e3c1e8f9a31ff?format=webp&width=2400&height=3600"
          alt="Barber Shop Interior"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-brand-black" />
      </motion.div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-base md:text-lg font-bold tracking-[0.3em] uppercase text-white mb-6 font-display px-6 py-2 border border-white/30 inline-block rounded-full">Arequipa - Yanahuara</h2>
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-8">
            PRECISIÓN <br /> <span className="text-gradient">CON CLASE.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl mx-auto font-light">
            Experiencia premium de barbería tradicional combinada con técnicas modernas. 
            Calidez A1 para que te sientas como en casa.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/51948379876?text=Hola%20Sócrates%20Barber%20Shop%2C%20quisiera%20agendar%20una%20cita%20para%20un%20corte%20de%20calidad.%20¿Tienen%20disponibilidad%20próximamente%3F"
              target="_blank"
              className="group relative px-10 py-5 bg-white text-black font-bold uppercase tracking-widest overflow-hidden transition-all duration-300 flex items-center gap-3"
            >
              <span className="relative z-10">Agendar Cita</span>
              <MessageCircle size={20} className="relative z-10" />
              <div className="absolute inset-0 bg-gray-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a 
              href="#services" 
              className="px-10 py-5 border border-white/20 hover:border-white transition-colors uppercase tracking-widest text-sm"
            >
              Ver Servicios
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
}

function SectionHeading({ title, subtitle, centered = true }: { title: string, subtitle: string, centered?: boolean }) {
  return (
    <div className={`mb-16 ${centered ? "text-center" : ""}`}>
      <motion.span 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-[10px] tracking-[0.4em] uppercase text-gray-500 font-bold block mb-2"
      >
        {subtitle}
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-display font-medium"
      >
        {title}
      </motion.h2>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-brand-near-black">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Servicios Premium" subtitle="Arte y Técnica" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 border border-white/5 hover:border-white/20 transition-all duration-500 bg-brand-black/40 group"
            >
              <div className="mb-6 p-3 w-fit bg-white/5 group-hover:bg-white group-hover:text-brand-black transition-colors duration-500">
                <service.icon size={24} strokeWidth={1.5} />
              </div>
              <div className="flex justify-between items-baseline mb-4">
                <h3 className="text-xl font-display font-bold">{service.name}</h3>
                <span className="text-gray-400 font-mono text-sm">{service.price}</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  const productCategories = [
    {
      title: "Polvos Texturizadores",
      subtitle: "TEXTURA Y VOLUMEN",
      description: "Polvos profesionales para dar textura, volumen y movimiento a cualquier tipo de cabello. Ideal para peinados excepcionales con acabado natural.",
      image: "https://cdn.builder.io/api/v1/image/assets%2F966c8ed56e9d4210bb8c6ec8e3e7d458%2Fba344f9d65394cdf9f1d54c724544e06?format=webp&width=2400&height=3600",
      features: [
        "Textura profesional",
        "Fácil aplicación",
        "Acabado natural"
      ]
    },
    {
      title: "Ceras para el Cabello",
      subtitle: "ESTILO Y FIJACIÓN",
      description: "Colección completa de ceras de estilo con diferentes niveles de fijación. Desde cremas de formación hasta pastas y pomadas para looks únicos.",
      image: "https://cdn.builder.io/api/v1/image/assets%2F966c8ed56e9d4210bb8c6ec8e3e7d458%2F52dc5dbe48b24c408403fc074eac8e6b?format=webp&width=2400&height=3600",
      features: [
        "Múltiples niveles de fijación",
        "Acabados versátiles",
        "Control total del estilo"
      ]
    },
    {
      title: "Perfumes de Diseñador",
      subtitle: "FRAGANCIAS PREMIUM",
      description: "Las mejores fragancias de lujo en un solo lugar. Marcas reconocidas mundialmente para que encuentres tu aroma perfecto.",
      image: "https://cdn.builder.io/api/v1/image/assets%2F966c8ed56e9d4210bb8c6ec8e3e7d458%2Fbdaf6d4dcc384fbd8ad25148435df624?format=webp&width=2400&height=3600",
      features: [
        "Marcas premium",
        "Aromas sofisticados",
        "Larga duración"
      ]
    }
  ];

  return (
    <section id="products" className="py-32 px-6 bg-brand-near-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-white blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading title="Productos Premium" subtitle="Catálogo Exclusivo" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {productCategories.map((product, idx) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative h-[650px] md:h-[750px] w-full mb-8 overflow-hidden rounded-lg bg-brand-black/50 border border-white/5 group-hover:border-white/20 transition-all duration-500">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-40 group-hover:opacity-30 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow">
                <span className="text-[10px] tracking-[0.4em] uppercase text-gray-500 font-bold mb-2">
                  {product.subtitle}
                </span>
                <h3 className="text-2xl font-display font-bold mb-4 text-white">
                  {product.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                  {product.description}
                </p>

                {/* Features */}
                <div className="space-y-3 mb-8 pt-6 border-t border-white/10">
                  {product.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <a
                  href="https://wa.me/51948379876?text=Hola%2C%20quisiera%20consultar%20sobre%20los%20productos%20disponibles%20y%20sus%20precios.%20¿Tienen%20en%20stock%3F"
                  target="_blank"
                  className="group/btn relative w-full px-6 py-3 bg-white/5 border border-white/10 hover:bg-white hover:text-black text-white font-bold uppercase tracking-widest text-sm transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10">Consultar Stock</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-20 p-8 md:p-12 bg-gradient-to-r from-white/5 to-white/10 border border-white/10 rounded-lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h4 className="text-white font-display font-bold mb-2 text-lg">Productos Certificados</h4>
              <p className="text-gray-400 text-sm">Todos nuestros productos son originales y certificados por las marcas</p>
            </div>
            <div>
              <h4 className="text-white font-display font-bold mb-2 text-lg">Asesoría Profesional</h4>
              <p className="text-gray-400 text-sm">Nuestro equipo te ayudará a encontrar el producto perfecto para ti</p>
            </div>
            <div>
              <h4 className="text-white font-display font-bold mb-2 text-lg">Compra Directa</h4>
              <p className="text-gray-400 text-sm">Disponibles en nuestra barbería para que los veas y pruebes antes</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="reviews" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-white blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading title="Lo que dicen de nosotros" subtitle="Experiencia Real" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 glass rounded-2xl flex flex-col h-full"
            >
              <div className="flex gap-1 mb-4 text-white/80">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-gray-300 italic mb-6 flex-grow leading-relaxed">"{review.comment}"</p>
              <div className="flex items-center gap-3 pt-6 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold ring-1 ring-white/20">
                  {review.name[0]}
                </div>
                <span className="text-sm font-medium tracking-wide uppercase text-gray-400">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Collaboration() {
  return (
    <section id="collaboration" className="py-32 px-6 relative overflow-hidden bg-brand-black">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-white blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F966c8ed56e9d4210bb8c6ec8e3e7d458%2F561d4031b8b64360897b6aefaa7b38b3?format=webp&width=800&height=1200"
                alt="Arequipa Combat Club Logo"
                className="h-16 object-contain mb-6"
                referrerPolicy="no-referrer"
              />
            </div>

            <SectionHeading
              title="Colaboración Estratégica"
              subtitle="Fortaleza y Precisión"
              centered={false}
            />

            <p className="text-gray-300 text-lg leading-relaxed mb-8 font-light">
              Nos enorgullece colaborar con <span className="font-semibold text-white">Arequipa Combat Club</span>, un instituto dedicado al desarrollo, innovación y capacitación en artes marciales.
            </p>

            <p className="text-gray-400 text-base leading-relaxed mb-8">
              Así como en el ring se requiere precisión y técnica depurada, en nuestros servicios de barbería buscamos la excelencia en cada detalle. Ambas disciplinas comparten un compromiso: entrenar con pasión, ejecutar con maestría y respetar la tradición.
            </p>

            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-1 h-8 bg-gradient-to-b from-white to-transparent mt-1" />
                <div>
                  <h4 className="font-display font-bold text-white mb-1 uppercase tracking-wider">Disciplina</h4>
                  <p className="text-gray-500 text-sm">Entrenamientos especializados en artes marciales</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-1 h-8 bg-gradient-to-b from-white to-transparent mt-1" />
                <div>
                  <h4 className="font-display font-bold text-white mb-1 uppercase tracking-wider">Innovación</h4>
                  <p className="text-gray-500 text-sm">Técnicas modernas combinadas con tradición</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-1 h-8 bg-gradient-to-b from-white to-transparent mt-1" />
                <div>
                  <h4 className="font-display font-bold text-white mb-1 uppercase tracking-wider">Comunidad</h4>
                  <p className="text-gray-500 text-sm">Espacios para entrenar, crecer y conectar</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/51948379876?text=Hola%2C%20quisiera%20conocer%20más%20sobre%20la%20colaboración%20entre%20Sócrates%20Barber%20Shop%20y%20Arequipa%20Combat%20Club.%20¿Cuál%20es%20la%20información%3F"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors"
              target="_blank"
            >
              Conoce Más <ChevronRight size={18} />
            </a>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] md:h-[600px] w-full group overflow-hidden"
          >
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F966c8ed56e9d4210bb8c6ec8e3e7d458%2F64b0555f1dfa432f9a9a90ddb9807337?format=webp&width=800&height=1200"
              alt="Arequipa Combat Club Training Facility"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-1000" />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="location" className="py-24 px-6 bg-brand-near-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/20 flex items-center justify-center overflow-hidden flex-shrink-0">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F966c8ed56e9d4210bb8c6ec8e3e7d458%2F11009c898572410eb3d65331b37c7d60?format=webp&width=800&height=1200"
                alt="Sócrates Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold uppercase tracking-tighter">SÓCRATES</h3>
              <p className="text-gray-400 text-sm tracking-widest">BARBER SHOP</p>
            </div>
          </div>
          <SectionHeading title="Ubicación y Horario" subtitle="Visítanos" centered={false} />
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 rounded-full"><MapPin size={20} /></div>
              <div>
                <h4 className="text-lg font-display uppercase tracking-widest mb-1 text-white">Dirección</h4>
                <p className="text-gray-400">Arequipa - Yanahuara</p>
                <a 
                  href="https://maps.app.goo.gl/iC8SRdzYjgew5DfY9?g_st=iw" 
                  target="_blank" 
                  className="text-sm text-gray-500 hover:text-white underline mt-2 inline-block"
                >
                  Ver en Google Maps
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 rounded-full"><Clock size={20} /></div>
              <div>
                <h4 className="text-lg font-display uppercase tracking-widest mb-1 text-white">Atención</h4>
                <p className="text-gray-400">Lunes - Domingo</p>
                <p className="text-gray-400">10:00 AM - 08:00 PM</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 rounded-full"><Phone size={20} /></div>
              <div>
                <h4 className="text-lg font-display uppercase tracking-widest mb-1 text-white">WhatsApp</h4>
                <p className="text-gray-400">948 379 876</p>
              </div>
            </div>
            
            <div className="pt-8">
              <a
                href="https://wa.me/51948379876?text=Hola%20Sócrates%20Barber%20Shop%2C%20me%20gustaría%20solicitar%20una%20cita%20para%20un%20corte%20o%20servicio.%20¿Cuál%20es%20tu%20disponibilidad%3F"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors"
                target="_blank"
              >
                Solicitar Cita <ChevronRight size={18} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="relative h-[400px] md:h-[500px] w-full group overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
          <img 
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=2070" 
            alt="Barber Detail" 
            className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-brand-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="font-display font-bold text-xl tracking-tighter uppercase italic">
          SÓCRATES
          <span className="block text-[8px] tracking-[0.3em] font-light non-italic text-gray-500 -mt-1 uppercase">BARBER SHOP</span>
        </div>
        <div className="text-[10px] tracking-[0.2em] text-gray-600 uppercase font-medium">
          &copy; 2024 Sócrates Barber Shop. Todos los derechos reservados.
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
          <a href="https://wa.me/51948379876?text=Hola%20Sócrates%20Barber%20Shop%2C%20me%20gustaría%20contactarme%20para%20más%20información." target="_blank" className="text-gray-400 hover:text-white transition-colors"><Phone size={20} /></a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="bg-brand-black min-h-screen selection:bg-white selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Products />
        <Testimonials />
        <Collaboration />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
