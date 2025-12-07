'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const services = [
  {
    id: 1,
    title: 'Aerial Data Capture',
    description: 'High-precision drone surveys and data collection using industry-leading equipment and certified pilots.',
    icon: '/assets/images/services-icons/Aerial-Survey.png',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Geospatial Analysis',
    description: 'Advanced processing and analysis of geospatial data to deliver actionable insights for your projects.',
    icon: '/assets/images/services-icons/GIS-remote-sensing.png',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    title: '3D Modeling & BIM',
    description: 'Transform captured data into detailed 3D models and Building Information Models for comprehensive project visualization.',
    icon: '/assets/images/services-icons/scan-cad.png',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    title: 'GIS & Remote Sensing',
    description: 'Comprehensive Geographic Information Systems and remote sensing solutions for spatial data management.',
    icon: '/assets/images/services-icons/GIS-remote-sensing.png',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 5,
    title: 'AI/ML Applications',
    description: 'Cutting-edge artificial intelligence and machine learning applications for automated data analysis and insights.',
    icon: '/assets/images/services-icons/ai-application-development.png',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    id: 6,
    title: 'Data Visualization',
    description: 'Interactive dashboards and visualization platforms including our feature-rich ShamalOnline analytics platform.',
    icon: '/assets/images/services-icons/GIS-remote-sensing.png',
    color: 'from-teal-500 to-cyan-500',
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.service-card')
      
      cards?.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 80,
            scale: 0.8,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.0,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: card,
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
      className="py-20 sm:py-24 lg:py-32 bg-white"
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
            OUR SERVICES
          </h3>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            From Data Capture to Advanced Analytics, We've Got You Covered
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="service-card group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              {/* Gradient Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              />
              
              {/* Icon */}
              <div className="w-16 h-16 mb-4 relative z-10 flex items-center justify-center">
                <Image
                  src={service.icon}
                  alt={service.title}
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              
              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3 relative z-10">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed relative z-10">
                {service.description}
              </p>

              {/* Hover Effect Arrow */}
              <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10">
                <svg
                  className="w-6 h-6 text-primary-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

