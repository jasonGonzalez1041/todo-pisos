'use client'

import { forwardRef, useState, useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FloatingWhatsAppProps {
  phoneNumber?: string
  className?: string
}

const FloatingWhatsApp = forwardRef<HTMLDivElement, FloatingWhatsAppProps>(
  ({ phoneNumber = '50672904200', className }, ref) => {
    const [isVisible, setIsVisible] = useState(false)
    const [showTooltip, setShowTooltip] = useState(false)

    useEffect(() => {
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 1000)

      const tooltipTimer = setTimeout(() => {
        setShowTooltip(true)
      }, 3000)

      return () => {
        clearTimeout(timer)
        clearTimeout(tooltipTimer)
      }
    }, [])

    useEffect(() => {
      if (showTooltip) {
        const hideTooltipTimer = setTimeout(() => {
          setShowTooltip(false)
        }, 5000)

        return () => clearTimeout(hideTooltipTimer)
      }
    }, [showTooltip])

    const handleClick = () => {
      const message = encodeURIComponent(
        `¡Hola! Vi tu landing de pisos flotantes y me interesa cotizar:
✅ Modelo: 
✅ M² aproximados: 
✅ Ciudad: 
¿Me mandas precios y disponibilidad? ¡Gracias!`
      )
      window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
    }

    if (!isVisible) return null

    return (
      <div
        ref={ref}
        className={cn(
          "fixed bottom-4 right-4 z-50 flex items-end gap-2",
          className
        )}
      >
        {/* Tooltip */}
        {showTooltip && (
          <div className="relative animate-in slide-in-from-right-2 fade-in-0 duration-300">
            <div className="max-w-xs rounded-lg bg-white p-3 shadow-lg ring-1 ring-black/5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    ¡Cotiza tu piso ya! 
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    Respuesta inmediata por WhatsApp
                  </p>
                </div>
                <button
                  onClick={() => setShowTooltip(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="absolute bottom-4 right-2 h-2 w-2 rotate-45 bg-white ring-1 ring-black/5" />
          </div>
        )}

        {/* WhatsApp Button */}
        <button
          onClick={handleClick}
          className={cn(
            "group relative flex h-14 w-14 items-center justify-center rounded-full bg-green-500 shadow-lg transition-all duration-300 hover:bg-green-600 hover:scale-110 hover:shadow-xl",
            "animate-in zoom-in-0 duration-500"
          )}
          aria-label="Contactar por WhatsApp"
        >
          {/* Pulse animation */}
          <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
          <div className="absolute inset-0 rounded-full bg-green-500 animate-pulse opacity-30" />
          
          {/* Icon */}
          <MessageCircle className="h-7 w-7 text-white relative z-10" />
          
          {/* Floating animation */}
          <style jsx>{`
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-5px); }
            }
            .group {
              animation: float 3s ease-in-out infinite;
            }
          `}</style>
        </button>
      </div>
    )
  }
)

FloatingWhatsApp.displayName = 'FloatingWhatsApp'

export default FloatingWhatsApp