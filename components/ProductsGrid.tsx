'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ProductCalculator } from './ProductCalculator'

interface Product {
  name: string
  image: string
}

const products: Product[] = [
  {
    name: 'Piso Flotante Caoba',
    image: 'https://cdnx.jumpseller.com/joytek/image/65225925/thumb/306/306?1752009064'
  },
  {
    name: 'Piso Flotante Roble Gris',
    image: 'https://cdnx.jumpseller.com/joytek/image/65225882/thumb/306/306?1752008936'
  },
  {
    name: 'Piso Flotante Amaretto',
    image: 'https://cdnx.jumpseller.com/joytek/image/65225681/thumb/306/306?1752008537'
  },
  {
    name: 'Piso Flotante Titanium',
    image: 'https://cdnx.jumpseller.com/joytek/image/68044280/thumb/306/306?1759236901'
  },
  {
    name: 'Piso Flotante Cedro',
    image: 'https://cdnx.jumpseller.com/joytek/image/65225761/thumb/306/306?1752008781'
  },
  {
    name: 'Piso Flotante Teca Gris',
    image: 'https://cdnx.jumpseller.com/joytek/image/65225711/thumb/306/306?1752008648'
  },
  {
    name: 'Piso Flotante Milan',
    image: 'https://cdnx.jumpseller.com/joytek/image/62087323/thumb/306/306?1743691632'
  },
  {
    name: 'Piso Flotante Florencia',
    image: 'https://cdnx.jumpseller.com/joytek/image/62087939/thumb/306/306?1743692059'
  },
  {
    name: 'Piso Flotante Palermo',
    image: 'https://cdnx.jumpseller.com/joytek/image/62087998/thumb/306/306?1743692185'
  },
  {
    name: 'Piso Flotante Viena Roble',
    image: 'https://cdnx.jumpseller.com/joytek/image/49276131/thumb/306/306?1743692308'
  },
  {
    name: 'Piso Flotante Oak Grey',
    image: 'https://cdnx.jumpseller.com/joytek/image/49276261/thumb/306/306?1743692358'
  },
  {
    name: 'Piso Flotante Encino Grey',
    image: 'https://cdnx.jumpseller.com/joytek/image/49276600/thumb/306/306?1717081441'
  },
  {
    name: 'Piso Flotante Olmo Grey',
    image: 'https://cdnx.jumpseller.com/joytek/image/49276165/thumb/306/306?1717080343'
  },
  {
    name: 'Piso Flotante Silver',
    image: 'https://cdnx.jumpseller.com/joytek/image/42357547/thumb/306/306?1700506253'
  },
  {
    name: 'Piso Flotante Bosque Oscuro',
    image: 'https://cdnx.jumpseller.com/joytek/image/49276274/thumb/306/306?1717080489'
  },
  {
    name: 'Piso Flotante Olivo',
    image: 'https://cdnx.jumpseller.com/joytek/image/42357675/thumb/306/306?1743692479'
  },
  {
    name: 'Piso Flotante Haya',
    image: 'https://cdnx.jumpseller.com/joytek/image/42357298/thumb/306/306?1700503541'
  }
]

const ProductsGrid = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const handleProductClick = (productName: string) => {
    const message = encodeURIComponent(
      `¡Hola! Vi tu landing de pisos flotantes y me interesa cotizar:
✅ Modelo: ${productName}
✅ M² aproximados: 
✅ Ciudad: 
¿Me mandas precios y disponibilidad? ¡Gracias!`
    )
    window.open(`https://wa.me/50672904200?text=${message}`, '_blank')
  }

  return (
    <div className="mt-16">
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product, index) => (
          <div key={index} className="space-y-0">
            <div
              className="group relative cursor-pointer overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:ring-sky-500"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => handleProductClick(product.name)}
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className={cn(
                    "object-cover transition-transform duration-300",
                    hoveredIndex === index ? "scale-110" : "scale-100"
                  )}
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div
                  className={cn(
                    "absolute inset-0 bg-black/0 transition-all duration-300",
                    hoveredIndex === index ? "bg-black/20" : ""
                  )}
                />
                <div
                  className={cn(
                    "absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300",
                    hoveredIndex === index ? "opacity-100" : ""
                  )}
                >
                  <div className="rounded-full bg-green-600 p-3 shadow-lg">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 group-hover:text-sky-600 transition-colors">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Clic para cotizar por WhatsApp
                </p>
              </div>
            </div>
            
            {/* Smart Calculator */}
            <div className="px-4 pb-4">
              <ProductCalculator productName={product.name} />
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-sm text-sky-800">
          <span className="font-semibold">💡 Tip:</span>
          Haz clic en cualquier piso para cotizar al instante por WhatsApp
        </div>
      </div>
    </div>
  )
}

ProductsGrid.displayName = 'ProductsGrid'

export default ProductsGrid