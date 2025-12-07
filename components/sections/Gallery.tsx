'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const galleryItems = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600',
    title: 'Team Collaboration',
    height: 'h-64',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600',
    title: 'Modern Workspace',
    height: 'h-80',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600',
    title: 'Innovation Hub',
    height: 'h-72',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600',
    title: 'Creative Space',
    height: 'h-96',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600',
    title: 'Tech Solutions',
    height: 'h-64',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600',
    title: 'Project Launch',
    height: 'h-80',
  },
  {
    id: 7,
    image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600',
    title: 'Client Meeting',
    height: 'h-72',
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600',
    title: 'Development Team',
    height: 'h-64',
  },
  {
    id: 9,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600',
    title: 'Success Story',
    height: 'h-80',
  },
]

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll('.gallery-item')

      items?.forEach((item, index) => {
        gsap.fromTo(
          item,
          {
            opacity: 0,
            scale: 0.8,
            y: 50,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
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
      className="py-20 sm:py-24 lg:py-32 bg-gray-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Our Gallery
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            A glimpse into our work, team, and culture
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 lg:gap-8">
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              className="gallery-item group relative mb-6 lg:mb-8 break-inside-avoid overflow-hidden rounded-2xl cursor-pointer"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              whileHover={{ scale: 1.02 }}
            >
              <div className={`relative ${item.height} overflow-hidden`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white text-xl font-bold">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

