'use client'

import { motion } from 'framer-motion'

const products = [
  {
    name: 'Platform Core',
    description: 'Infrastructure layer that powers our product ecosystem.',
    status: 'Live',
  },
  {
    name: 'Data Pipeline',
    description: 'Real-time processing system for high-volume data streams.',
    status: 'Live',
  },
  {
    name: 'Analytics Engine',
    description: 'Query and analysis system built for complex data workloads.',
    status: 'Beta',
  },
  {
    name: 'Research Lab',
    description: 'Experimental systems exploring next-generation architectures.',
    status: 'Research',
  },
]

export default function ProofProducts() {
  return (
    <section
      id="products"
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
          Our work takes shape as products, tools, and experiments in the real world.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-16"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12 pb-16 border-b border-text-primary/10 last:border-0"
            >
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-2xl font-semibold text-text-primary">
                    {product.name}
                  </h3>
                  <span className="text-xs font-medium text-text-muted uppercase tracking-wider ml-4 px-2 py-1 border border-text-primary/20 rounded">
                    {product.status}
                  </span>
                </div>
                <p className="text-base text-text-muted font-normal leading-relaxed">
                  {product.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
