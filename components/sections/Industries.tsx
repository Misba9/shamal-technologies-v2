'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function ProgressText({ progress }: { progress: MotionValue<number> }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const unsubscribe = progress.on('change', (latest) => {
      setDisplayValue(Math.round(latest))
    })
    return () => unsubscribe()
  }, [progress])

  return <span>{displayValue}%</span>
}

const industries = [
  {
    id: 1,
    title: 'Environmental',
    description: 'Empower smarter conservation with evidence-based insights by covering vast areas faster and capturing unparalleled detail.',
    image: '/assets/images/services/environmental-monitoring-using-drone-in-saudi-arabia.jpg',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 2,
    title: 'Construction',
    description: 'Gain control and visibility with precise surveys and immersive overviews to keep your construction projects on time and budget.',
    image: '/assets/images/services/construction-monitoring-using-drone-in-saudi-arabia.jpg',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 3,
    title: 'Inspection',
    description: 'Conduct inspections without risking human safety, using drones to access hard-to-reach areas so you never miss critical insights.',
    image: '/assets/images/services/asset-inspection-survey-using-drone-in-saudi-arabia.jpg',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 4,
    title: 'Mining',
    description: 'Maximise efficiency and ensure safety across vast and remote project areas with precise data you know you can trust.',
    image: '/assets/images/services/mining-survey--and-exploration-using-drones-in-saudi-arabia.jpg',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 5,
    title: 'Special Projects',
    description: 'Meet and exceed environmental regulations with advanced, precise, and efficient drone-based data collection and analysis.',
    image: '/assets/images/services/do-a-special-project-using-drone-in-saudi-arabia.jpg',
    color: 'from-indigo-500 to-blue-500',
  },
]

export default function Industries() {
  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const progressPercentage = useTransform(scrollYProgress, [0, 1], [0, 100])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = containerRef.current?.querySelectorAll('.industry-card')

      cards?.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        })

        gsap.fromTo(
          card,
          {
            opacity: 0,
            scale: 0.9,
            y: 100,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-sm sm:text-base font-semibold text-primary-500 uppercase tracking-wide mb-2">
            OUR INDUSTRIES
          </h3>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            See How Better Data Leads to Better Decisions Across Industries
          </h2>
        </motion.div>
      </div>

      {/* Vertical Scroll Container */}
      <div ref={containerRef} className="relative">
        {/* Progress Indicator */}
        <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-20 hidden lg:block">
          <div className="relative w-2 h-64 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              ref={progressRef}
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary-500 to-primary-700 rounded-full"
              style={{ 
                height: useTransform(progressPercentage, (v) => `${v}%`)
              }}
            />
          </div>
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 text-sm font-semibold text-primary-600 whitespace-nowrap">
            <ProgressText progress={progressPercentage} />
          </div>
        </div>

        {/* Industry Cards */}
        <div className="space-y-8 lg:space-y-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.id}
              className={`industry-card group relative h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl ${
                index === activeIndex ? 'ring-4 ring-primary-500' : ''
              }`}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <div className="relative w-full h-full">
                  <Image
                    src={industry.image}
                    alt={industry.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                  />
                </div>
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${industry.color} opacity-80 group-hover:opacity-70 transition-opacity duration-300 z-10`}
                />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8 lg:p-12">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="text-white mb-4">
                    <span className="text-sm font-semibold opacity-90">
                      Industry {industry.id} of {industries.length}
                    </span>
                  </div>
                  <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
                    {industry.title}
                  </h3>
                  <p className="text-lg sm:text-xl text-white/90 max-w-2xl leading-relaxed mb-6">
                    {industry.description}
                  </p>
                  <button className="px-6 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105 border-2 border-gray-900">
                    Know More
                  </button>
                </motion.div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-8 right-8 w-32 h-32 border-2 border-white/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-8 left-8 w-24 h-24 border-2 border-white/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

