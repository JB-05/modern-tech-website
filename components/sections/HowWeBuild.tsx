'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    step: '01',
    title: 'Understand the problem',
    description:
      'We start with first principles. Understanding constraints, requirements, and the actual problem space before proposing solutions.',
  },
  {
    step: '02',
    title: 'Design for scale',
    description:
      'Architecture decisions are made with growth in mind. We build systems that can evolve without requiring complete rewrites.',
  },
  {
    step: '03',
    title: 'Ship incrementally',
    description:
      'We deliver value continuously. Each iteration is production-ready, tested, and monitored from day one.',
  },
  {
    step: '04',
    title: 'Operate with discipline',
    description:
      'Reliability is not an afterthought. We instrument, monitor, and maintain systems with the same rigor as we build them.',
  },
]

export default function HowWeBuild() {
  return (
    <section
      id="how-we-build"
      className="py-32 bg-background-light px-6 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-3xl lg:text-4xl font-normal text-text-primary leading-relaxed mb-20 max-w-4xl"
        >
          Every product begins with understanding, not assumptions.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-20"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="flex flex-col md:flex-row gap-8 md:gap-16"
            >
              <div className="md:w-32 flex-shrink-0">
                <span className="text-sm font-medium text-text-muted">
                  {step.step}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-text-primary mb-4">
                  {step.title}
                </h3>
                <p className="text-base text-text-muted font-normal leading-relaxed max-w-2xl">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
