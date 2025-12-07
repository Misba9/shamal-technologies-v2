'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const partners = [
  { name: 'Partner 1', logo: '/trusted-by/1.png' },
  { name: 'Partner 2', logo: '/trusted-by/2.png' },
  { name: 'Partner 3', logo: '/trusted-by/3.png' },
  { name: 'Partner 4', logo: '/trusted-by/4.png' },
  { name: 'Partner 5', logo: '/trusted-by/5.png' },
  { name: 'Partner 6', logo: '/trusted-by/6.png' },
  { name: 'Partner 7', logo: '/trusted-by/7.png' },
  { name: 'Partner 8', logo: '/trusted-by/8.png' },
  { name: 'Partner 9', logo: '/trusted-by/9.png' },
]

export default function TrustedPartners() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsToShow = 6 // Show 6 logos at a time

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.max(0, partners.length - itemsToShow)
      if (maxIndex === 0) return 0 // If all items fit, don't scroll
      return prev >= maxIndex ? 0 : prev + 1
    })
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.max(0, partners.length - itemsToShow)
      if (maxIndex === 0) return 0 // If all items fit, don't scroll
      return prev <= 0 ? maxIndex : prev - 1
    })
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Trusted to Deliver by Saudi Arabia's Best
          </h2>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <motion.div
              className="flex transition-transform duration-500 ease-in-out"
              animate={{ x: `-${currentIndex * (100 / itemsToShow)}%` }}
            >
              {partners.map((partner, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-1/6 px-4 flex items-center justify-center"
                >
                  <div className="w-full h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={150}
                      height={80}
                      className="object-contain max-h-20 w-auto"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label="Previous slide"
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label="Next slide"
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

