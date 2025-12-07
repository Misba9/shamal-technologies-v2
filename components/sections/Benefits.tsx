'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const benefits = [
  {
    id: 1,
    title: 'Scalable Solutions',
    description: 'Build for growth with architecture that scales with your business.',
    icon: '📈',
  },
  {
    id: 2,
    title: 'Expert Team',
    description: 'Work with experienced developers and designers who understand your needs.',
    icon: '👥',
  },
  {
    id: 3,
    title: 'Fast Delivery',
    description: 'Agile development process ensures quick time-to-market.',
    icon: '⚡',
  },
  {
    id: 4,
    title: '24/7 Support',
    description: 'Round-the-clock support to keep your systems running smoothly.',
    icon: '🛡️',
  },
  {
    id: 5,
    title: 'Cost Effective',
    description: 'Optimized solutions that deliver maximum value for your investment.',
    icon: '💰',
  },
  {
    id: 6,
    title: 'Innovation',
    description: 'Stay ahead with cutting-edge technology and best practices.',
    icon: '💡',
  },
]

export default function Benefits() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll('.benefit-item')

      items?.forEach((item, index) => {
        gsap.fromTo(
          item,
          {
            opacity: 0,
            y: 50,
            rotationY: -15,
          },
          {
            opacity: 1,
            y: 0,
            rotationY: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-sm sm:text-base font-semibold text-primary-500 uppercase tracking-wide mb-2">
            BENEFITS
          </h3>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            How Better Data and Insights Empower Your Team
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Because accurate, real-time insights enable...
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.id}
              className="benefit-item group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Icon */}
              <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>

              {/* Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

