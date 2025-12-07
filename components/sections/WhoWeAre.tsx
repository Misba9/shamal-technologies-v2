'use client'

import { motion } from 'framer-motion'

const features = [
  {
    title: 'Customer-Centric Partnership:',
    description: 'Success is a shared journey. We build long-term partnerships, focusing on personalized service and support. Our team becomes an extension of yours, ensuring a smooth and successful journey.',
  },
  {
    title: 'Adapting to Your Evolving Needs:',
    description: 'We understand that no two projects are the same. We are agile in the face of change, and readily adapt to evolving project requirements to continuously deliver exceptional results.',
  },
  {
    title: 'Locally Owned with Global Expertise:',
    description: 'We invest in cutting-edge drone technology and employ highly skilled Saudi-led experts. As a 100% Saudi-owned and operated company, we deliver globally competitive solutions with seamless regional execution.',
  },
]

export default function WhoWeAre() {
  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Who We Are
          </h2>
          <h3 className="text-2xl sm:text-3xl font-semibold text-primary-600 mb-6">
            What Makes Shamal Different?
          </h3>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We combine our in-depth local knowledge with state-of-the-art global technology to propel KSA towards realizing Vision 2030.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <h4 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h4>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

