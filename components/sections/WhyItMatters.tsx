'use client'

import { motion } from 'framer-motion'

export default function WhyItMatters() {
  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-sm sm:text-base font-semibold text-primary-400 uppercase tracking-wide mb-2">
            WHY IT MATTERS
          </h3>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Because Poor Data Can Derail Your Project Timeline & Budget
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Your most critical project decisions depend on understandable, timely, and transparent data. 
            If you're relying on inaccurate, outdated, or incomplete data, you risk locking in bad decisions 
            that can send your entire project trajectory off course.
          </p>
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-primary-400">
            Why Shamal Technologies Matters
          </h3>
        </motion.div>
      </div>
    </section>
  )
}

