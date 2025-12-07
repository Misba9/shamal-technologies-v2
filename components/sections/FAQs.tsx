'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    id: 1,
    question: "Can your drones handle the KSA climate?",
    answer: "Absolutely! We use world-class, reliable equipment operated by experienced pilots with thousands of successful flight hours under their belts.",
  },
  {
    id: 2,
    question: "Is drone data collection expensive?",
    answer: "Drone data collection is often more cost-effective than traditional methods. It reduces time, labor costs, and provides more comprehensive data. Contact us for a customized quote based on your project needs.",
  },
  {
    id: 3,
    question: "How secure is my data?",
    answer: "Data security is our top priority. We implement industry-standard encryption, secure cloud storage, and strict access controls. All data is handled in compliance with local regulations and international best practices.",
  },
  {
    id: 4,
    question: "Is drone operation complex?",
    answer: "Not for you! Our expert team handles all aspects of drone operations, including permits, flight planning, data collection, and processing. You simply receive the insights you need.",
  },
  {
    id: 5,
    question: "Are drones safe and legal to fly?",
    answer: "Yes. We are fully licensed and certified, and we handle all necessary permits and airspace authorizations. Safety is paramount in all our operations, and we strictly adhere to KSA aviation regulations.",
  },
  {
    id: 6,
    question: "Can drones be as effective as traditional methods?",
    answer: "Often more effective! Drones provide faster data collection, access to hard-to-reach areas, higher accuracy, and comprehensive coverage that traditional methods cannot match.",
  },
  {
    id: 7,
    question: "I'm unsure if drones can help with my specific project.",
    answer: "Let's discuss your project! Our team will assess your needs and determine if drone technology is the right solution. We offer free consultations to explore how we can help.",
  },
]

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-sm sm:text-base font-semibold text-primary-500 uppercase tracking-wide mb-2">
            FAQs
          </h3>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            How we make Drone Technology work for you
          </h2>
          <button className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
            View More
          </button>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <motion.svg
                  className="w-5 h-5 text-primary-600 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </motion.svg>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-4 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

