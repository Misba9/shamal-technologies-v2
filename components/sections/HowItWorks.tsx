'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const steps = [
  {
    id: 1,
    title: 'Define Your Goals',
    description: "Let's start by discussing the outcomes you're looking to achieve. Our experienced team will work closely with you to understand your challenges and translate them into actionable data needs. Together, we'll craft a customized plan to achieve your goals.",
    icon: '🎯',
  },
  {
    id: 2,
    title: 'Capture Precise Data',
    description: 'We deploy industry-leading drones piloted by highly trained experts who prioritize safety and efficiency. But that\'s not all. We handle all necessary permits and airspace authorization, ensuring a smooth and compliant data collection process.',
    icon: '📸',
  },
  {
    id: 3,
    title: 'Process & Analyze Data.',
    description: 'Our in-house geomatics team transforms raw data into actionable insights. We create a range of immersive datasets tailored to your specific requirements. Want to go further? We offer analytical reports using cutting-edge industry software and AI/ML applications.',
    icon: '📊',
  },
  {
    id: 4,
    title: 'Visualize & Share Data',
    description: 'Collaboration is key. We share data with you concurrently with capture, ensuring you always have access to the latest information. Secure online access to your datasets is provided, along with the option of our feature-rich ShamalOnline visualization and analytics platform.',
    icon: '📱',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate timeline line
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: 'top' },
          {
            scaleY: 1,
            duration: 1.8,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }

      // Animate steps
      const steps = sectionRef.current?.querySelectorAll('.timeline-step')
      steps?.forEach((step, index) => {
        gsap.fromTo(
          step,
          {
            opacity: 0,
            x: index % 2 === 0 ? -80 : 80,
            scale: 0.7,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1.2,
            delay: index * 0.3,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: step,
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
      className="py-20 sm:py-24 lg:py-32 bg-gray-50 relative"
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
            HOW IT WORKS
          </h3>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Your End-to-End Solution, From Concept to Completion
          </h2>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-500 to-primary-700">
            <div
              ref={lineRef}
              className="absolute top-0 left-0 w-full bg-primary-600 origin-top"
              style={{ height: '100%' }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-12 md:space-y-20">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`timeline-step relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Step Content */}
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="inline-block text-5xl mb-4">{step.icon}</div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </div>

                {/* Timeline Dot */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full border-4 border-primary-600 flex items-center justify-center shadow-lg">
                    <span className="text-2xl md:text-3xl font-bold text-primary-600">
                      {step.id}
                    </span>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

