'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const blogPosts = [
  {
    id: 1,
    title: 'The Rise of Larger VTOL Fixed-Wing Drones: Shaping the Future of Surveying, Led by Shamal Technologies',
    excerpt: 'Exploring how larger VTOL fixed-wing drones are revolutionizing surveying capabilities and precision.',
    image: '/aerial-drone-footage-over-saudi-arabia-desert-land.jpg',
    date: '9 Nov 2024',
    category: 'Technology',
  },
  {
    id: 2,
    title: 'Elevating Construction: How Drones are Building the Future of Saudi Arabia from Above',
    excerpt: 'Discover how drone technology is transforming construction monitoring and project management in Saudi Arabia.',
    image: '/drone-surveying-construction-site.jpg',
    date: '9 Nov 2024',
    category: 'Construction',
  },
  {
    id: 3,
    title: "The Sky's the Limit: The Case for Drones in Environmental Monitoring",
    excerpt: 'Learn how drones are enabling more effective and comprehensive environmental monitoring and conservation efforts.',
    image: '/assets/images/services/environmental-monitoring-using-drone-in-saudi-arabia.jpg',
    date: '9 Nov 2024',
    category: 'Environmental',
  },
]

export default function BlogPreview() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.blog-card')

      cards?.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 80,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power3.out',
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
            Featured Articles
          </h3>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Stay up to date with the Latest Innovations and Success Stories in Drone Technology
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <motion.article
              key={post.id}
              className="blog-card group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              whileHover={{ y: -8 }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary-600 text-white text-sm font-semibold rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-3">
                  Date: {post.date}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center text-primary-600 font-semibold group-hover:gap-2 transition-all">
                  Read More
                  <svg
                    className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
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
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <button className="px-8 py-4 bg-primary-600 text-white rounded-full font-semibold hover:bg-primary-700 transition-colors duration-300 transform hover:scale-105">
            Explore All Media
          </button>
        </motion.div>
      </div>
    </section>
  )
}

