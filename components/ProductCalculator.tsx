'use client'

import * as React from 'react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calculator, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'

interface ProductCalculatorProps {
  productName: string
  className?: string
}

const ProductCalculator = React.forwardRef<
  HTMLDivElement,
  ProductCalculatorProps
>(({ productName, className }, ref) => {
  const [length, setLength] = useState<string>('')
  const [width, setWidth] = useState<string>('')
  const [boxCoverage, setBoxCoverage] = useState<string>('')
  const [isPatternedFloor, setIsPatternedFloor] = useState(false)
  const [showValidation, setShowValidation] = useState(false)

  const lengthNum = parseFloat(length) || 0
  const widthNum = parseFloat(width) || 0
  const boxCoverageNum = parseFloat(boxCoverage) || 0
  const extraPercentage = isPatternedFloor ? 15 : 10

  const totalArea = lengthNum * widthNum
  const areaWithExtra = totalArea * (1 + extraPercentage / 100)
  const boxesNeeded = boxCoverageNum > 0 ? Math.ceil(areaWithExtra / boxCoverageNum) : 0

  const isFormValid = lengthNum > 0 && widthNum > 0 && boxCoverageNum > 0

  useEffect(() => {
    if (!isFormValid && (length || width || boxCoverage)) {
      setShowValidation(true)
    } else {
      setShowValidation(false)
    }
  }, [length, width, boxCoverage, isFormValid])

  const handleWhatsAppQuote = () => {
    if (!isFormValid) {
      setShowValidation(true)
      return
    }

    const message = encodeURIComponent(
      `Hi! I want a quote for:
Model: ${productName}
Total area needed: ${areaWithExtra.toFixed(2)} m² (includes +${extraPercentage}% extra)
Boxes required: ${boxesNeeded} boxes
City/Delivery: [leave blank]
Please send me installed price and availability! Thanks!`
    )
    window.open(`https://wa.me/50672904200?text=${message}`, '_blank')
  }

  return (
    <div ref={ref} className={cn('w-full', className)}>
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="calculator" className="border-none">
          <AccordionTrigger className="hover:no-underline p-0">
            <motion.div
              className="flex items-center gap-2 w-full py-3 px-4 bg-gradient-to-r from-sky-50 to-blue-50 rounded-lg border border-sky-200 hover:border-sky-300 transition-all group"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <Calculator className="h-4 w-4 text-sky-600" />
              <span className="text-sm font-medium text-sky-700 group-hover:text-sky-800">
                Calculate how much you need
              </span>
              <div className="ml-auto flex items-center gap-1">
                <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-sky-600 font-medium">Smart Calculator</span>
              </div>
            </motion.div>
          </AccordionTrigger>
          
          <AccordionContent className="pt-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 bg-white rounded-lg border border-gray-200 p-4"
            >
              {/* Input Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`length-${productName}`} className="text-sm font-medium text-gray-700">
                    Length (m)
                  </Label>
                  <Input
                    id={`length-${productName}`}
                    type="number"
                    placeholder="e.g. 5.5"
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    className="h-10"
                    step="0.1"
                    min="0"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor={`width-${productName}`} className="text-sm font-medium text-gray-700">
                    Width (m)
                  </Label>
                  <Input
                    id={`width-${productName}`}
                    type="number"
                    placeholder="e.g. 4.2"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    className="h-10"
                    step="0.1"
                    min="0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor={`coverage-${productName}`} className="text-sm font-medium text-gray-700">
                  Box coverage (m² per box)
                </Label>
                <Input
                  id={`coverage-${productName}`}
                  type="number"
                  placeholder="Check product box (e.g. 2.5)"
                  value={boxCoverage}
                  onChange={(e) => setBoxCoverage(e.target.value)}
                  className="h-10"
                  step="0.1"
                  min="0"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="space-y-1">
                  <Label className="text-sm font-medium text-gray-700">Extra material</Label>
                  <p className="text-xs text-gray-500">
                    {isPatternedFloor ? '15% for patterned floors' : '10% standard recommendation'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">10%</span>
                  <Switch
                    checked={isPatternedFloor}
                    onCheckedChange={setIsPatternedFloor}
                    className="data-[state=checked]:bg-sky-500"
                  />
                  <span className="text-sm text-gray-600">15%</span>
                </div>
              </div>

              {/* Validation Warning */}
              <AnimatePresence>
                {showValidation && !isFormValid && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-3 bg-amber-50 border border-amber-200 rounded-lg"
                  >
                    <p className="text-sm text-amber-700">
                      💡 Please fill in all measurements to see the calculation
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Results */}
              <AnimatePresence>
                {isFormValid && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-3 p-4 bg-gradient-to-br from-sky-50 to-blue-50 rounded-lg border border-sky-200"
                  >
                    <h4 className="font-semibold text-sky-800 flex items-center gap-2">
                      <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                      Calculation Results
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                      <div className="bg-white/70 p-3 rounded-md">
                        <p className="text-gray-600">Total area</p>
                        <p className="font-semibold text-gray-800">{totalArea.toFixed(2)} m²</p>
                      </div>
                      <div className="bg-white/70 p-3 rounded-md">
                        <p className="text-gray-600">Area + {extraPercentage}% extra</p>
                        <p className="font-semibold text-sky-700">{areaWithExtra.toFixed(2)} m²</p>
                      </div>
                      <div className="bg-white/70 p-3 rounded-md">
                        <p className="text-gray-600">Boxes needed</p>
                        <p className="font-bold text-sky-800 text-lg">{boxesNeeded} boxes</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* WhatsApp Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  onClick={handleWhatsAppQuote}
                  size="lg"
                  className={cn(
                    "w-full h-12 text-base font-semibold bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl transition-all",
                    !isFormValid && "opacity-75 cursor-not-allowed"
                  )}
                  disabled={!isFormValid}
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Get Quote on WhatsApp
                  {isFormValid && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="ml-2 px-2 py-1 bg-white/20 rounded-full text-xs"
                    >
                      {boxesNeeded} boxes
                    </motion.div>
                  )}
                </Button>
              </motion.div>
            </motion.div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
})

ProductCalculator.displayName = 'ProductCalculator'

export { ProductCalculator }