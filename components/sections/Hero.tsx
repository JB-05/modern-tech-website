'use client'

import { motion } from 'framer-motion'
import GlassButton from '@/components/GlassButton'
import InteractiveGridPattern from '@/components/InteractiveGridPattern'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-background px-6 sm:px-8 lg:px-12 pt-20 overflow-hidden"
    >
      <InteractiveGridPattern />
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-text-primary leading-tight mb-6">
            Engineering systems that scale.
          </h1>
          <p className="text-lg sm:text-xl text-text-muted font-normal mb-12 max-w-2xl">
            We build products with architectural integrity and operational
            discipline.
          </p>
          <GlassButton href="#contact">Start a conversation</GlassButton>
        </motion.div>
      </div>
    </section>
  )
}
