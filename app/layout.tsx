import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pisos Flotantes Premium - Instalación en 48h | Cotiza Ya',
  description: 'Los mejores pisos flotantes importados con instalación garantizada en 48h. ¡Cotiza gratis por WhatsApp! Calidad premium, precios competitivos.',
  keywords: 'pisos flotantes, instalación pisos, pisos laminados, pisos de madera, cotización gratis',
  openGraph: {
    title: 'Pisos Flotantes Premium - Instalación en 48h',
    description: 'Los mejores pisos flotantes importados con instalación garantizada en 48h. ¡Cotiza gratis por WhatsApp!',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}