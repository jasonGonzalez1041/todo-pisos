import { Metadata } from 'next'
import { Star, Clock, Shield, Truck, CheckCircle, Phone, MapPin, Mail } from 'lucide-react'
import ProductsGrid from '@/components/ProductsGrid'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'

export const metadata: Metadata = {
  title: 'Pisos Flotantes Premium - Instalación en 48h | Los Mejores Precios',
  description: 'Pisos flotantes premium importados con instalación en 48 horas. Cotiza por WhatsApp y obtén el mejor precio. Garantía total y materiales de primera calidad.',
  keywords: 'pisos flotantes, pisos laminados, instalación pisos, pisos premium, cotización pisos',
  openGraph: {
    title: 'Pisos Flotantes Premium - Instalación en 48h',
    description: 'Los mejores pisos flotantes importados con instalación rápida. Cotiza ahora por WhatsApp.',
    type: 'website',
    locale: 'es_ES',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pisos Flotantes Premium - Instalación en 48h',
    description: 'Los mejores pisos flotantes importados. Cotiza por WhatsApp.',
  }
}

const benefits = [
  {
    icon: Clock,
    title: 'Instalación en 48h',
    description: 'Instalamos tu piso flotante en máximo 48 horas garantizado'
  },
  {
    icon: Shield,
    title: 'Garantía Total',
    description: '5 años de garantía en material y 2 años en instalación'
  },
  {
    icon: CheckCircle,
    title: 'Materiales Premium',
    description: 'Solo importamos pisos de primera calidad certificados'
  },
  {
    icon: Truck,
    title: 'Envío Gratis',
    description: 'Entrega gratuita en toda la zona metropolitana'
  },
  {
    icon: Star,
    title: 'Mejor Precio',
    description: 'Te garantizamos el mejor precio del mercado'
  },
  {
    icon: Phone,
    title: 'Asesoría Gratis',
    description: 'Te ayudamos a elegir el piso perfecto para tu espacio'
  }
]

const testimonials = [
  {
    name: 'María González',
    location: 'San José',
    text: 'Excelente servicio! Instalaron mi piso en un día y medio. La calidad es increíble, se ve hermoso.',
    rating: 5
  },
  {
    name: 'Carlos Rodríguez',
    location: 'Cartago',
    text: 'Muy profesionales. El precio fue el mejor que encontré y la instalación perfecta. 100% recomendados.',
    rating: 5
  },
  {
    name: 'Ana Jiménez',
    location: 'Heredia',
    text: 'Mi casa quedó transformada! El piso Roble Gris es hermoso y la instalación fue súper rápida.',
    rating: 5
  },
  {
    name: 'Roberto Mora',
    location: 'Alajuela',
    text: 'Excelente atención por WhatsApp. Me cotizaron al instante y cumplieron con todo lo prometido.',
    rating: 5
  }
]

const whatsappMessage = encodeURIComponent(
  `¡Hola! Vi tu landing de pisos flotantes y me interesa cotizar:
✅ Modelo: (especificar modelo)
✅ M² aproximados: 
✅ Ciudad: 
¿Me mandas precios y disponibilidad? ¡Gracias!`
)

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-600 via-sky-700 to-blue-800">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-10" />
        
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Pisos Flotantes Premium
              <span className="block text-sky-200">Instalación en 48h</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-sky-100 sm:text-xl">
              Materiales importados de primera calidad. Instalación profesional garantizada. 
              Cotiza por WhatsApp y transforma tu hogar hoy mismo.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={`https://wa.me/50672904200?text=${whatsappMessage}`}
                className="inline-flex items-center gap-2 rounded-full bg-green-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:bg-green-700 hover:scale-105 hover:shadow-xl"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone className="h-6 w-6" />
                Cotizar por WhatsApp
              </a>
              <div className="text-center text-sky-200">
                <p className="text-sm">✅ Respuesta inmediata</p>
                <p className="text-sm">✅ Sin compromiso</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Nuestros Pisos Flotantes Premium
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              Todos nuestros pisos son importados, resistentes al agua y con garantía total
            </p>
          </div>
          <ProductsGrid />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              ¿Por qué elegir nuestros pisos?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              La mejor calidad, servicio y garantía del mercado
            </p>
          </div>
          
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <div
                  key={index}
                  className="relative rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-lg hover:ring-sky-500"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-sky-600">
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-gray-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-sky-600 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¡Cotiza por WhatsApp en 30 segundos!
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-sky-100">
              Obtén tu cotización personalizada al instante. Sin vueltas, sin demoras, sin complicaciones.
            </p>
            <div className="mt-10">
              <a
                href={`https://wa.me/50672904200?text=${whatsappMessage}`}
                className="inline-flex items-center gap-3 rounded-full bg-green-600 px-12 py-6 text-xl font-bold text-white shadow-xl transition-all hover:bg-green-700 hover:scale-105 hover:shadow-2xl"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone className="h-8 w-8" />
                ¡Quiero mi cotización YA!
              </a>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="text-center text-sky-100">
                <div className="text-2xl font-bold">⚡</div>
                <p>Respuesta inmediata</p>
              </div>
              <div className="text-center text-sky-100">
                <div className="text-2xl font-bold">💰</div>
                <p>Mejor precio garantizado</p>
              </div>
              <div className="text-center text-sky-100">
                <div className="text-2xl font-bold">🏆</div>
                <p>Instalación profesional</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Lo que dicen nuestros clientes
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              Miles de clientes satisfechos respaldan nuestro trabajo
            </p>
          </div>
          
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200"
              >
                <div className="flex items-center gap-1 text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-gray-600 italic">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="mt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-white">Pisos Flotantes Premium</h3>
              <p className="mt-2 text-gray-400">
                Los mejores pisos flotantes con instalación profesional en 48 horas.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white">Contacto</h3>
              <div className="mt-2 space-y-2 text-gray-400">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>+506 7290-4200</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>info@pisosflotantes.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Costa Rica</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white">Horarios</h3>
              <div className="mt-2 text-gray-400">
                <p>Lunes a Viernes: 8:00 AM - 6:00 PM</p>
                <p>Sábados: 8:00 AM - 4:00 PM</p>
                <p>WhatsApp 24/7</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Pisos Flotantes Premium. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  )
}