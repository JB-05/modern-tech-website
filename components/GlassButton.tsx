'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface GlassButtonProps {
  href: string
  children: React.ReactNode
}

export default function GlassButton({ href, children }: GlassButtonProps) {
  return (
    <Link
      href={href}
      className="group relative inline-flex items-center justify-center px-8 py-3 text-base font-medium text-text-primary bg-background/30 backdrop-blur-md border border-text-primary/15 rounded-lg transition-all duration-500 overflow-hidden"
    >
      <motion.span
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="absolute inset-0 border border-accent-violet/50 rounded-lg"
      />
      <span className="relative z-10">{children}</span>
    </Link>
  )
}
