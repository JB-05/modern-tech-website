'use client'

import { motion } from 'framer-motion'
import { Code, Network, Brain } from 'lucide-react'

const capabilities = [
  {
    name: 'Product Engineering',
    description: 'Building reliable, well-structured software from the ground up.',
    icon: Code,
  },
  {
    name: 'System Design',
    description:
      'Designing foundations that support growth without premature complexity.',
    icon: Network,
  },
  {
    name: 'Applied Intelligence',
    description:
      'Thoughtful use of data and automation where it adds real value.',
    icon: Brain,
  },
]

export default function CoreCapabilities() {
  return (
    <section
      id="capabilities"
      className="py-32 bg-background px-6 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-3xl lg:text-4xl font-normal text-text-primary leading-relaxed mb-20 max-w-4xl"
        >
          What we build today is shaped by what needs to exist tomorrow.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16"
        >
          {capabilities.map((capability, index) => {
            const Icon = capability.icon
            return (
              <motion.div
                key={capability.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group"
              >
                <div className="mb-4">
                  <Icon
                    className="w-6 h-6 text-text-muted group-hover:text-accent-violet transition-colors duration-300"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-xl font-medium text-text-primary mb-3">
                  {capability.name}
                </h3>
                <p className="text-base text-text-muted font-normal leading-relaxed">
                  {capability.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
