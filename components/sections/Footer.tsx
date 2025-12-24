'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative bg-background-elevated py-24 px-6 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          <div className="max-w-2xl">
            <div className="mb-8">
              <Image
                src="/Ugenix Logo Long.svg"
                alt="Ugenix"
                width={160}
                height={36}
                className="h-8 w-auto"
              />
            </div>
            <p className="text-2xl sm:text-3xl lg:text-4xl font-normal text-text-primary leading-relaxed mb-8">
              If you're building something that needs care, we should talk.
            </p>
            <p className="text-base text-text-muted font-normal mb-8 leading-relaxed">
              We work with teams that value technical excellence and long-term
              thinking.
            </p>
            <motion.a
              href="#contact"
              className="inline-block text-base font-medium text-text-primary border-b border-text-primary/30 hover:border-accent-violet transition-colors duration-300 pb-1"
              whileHover={{ opacity: 0.8 }}
            >
              Get in touch
            </motion.a>
          </div>
          <div className="pt-12 border-t border-text-primary/10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="text-sm text-text-muted font-normal">
                © {new Date().getFullYear()} Ugenix. All rights reserved.
              </div>
              <nav className="flex flex-wrap gap-6 text-sm font-medium text-text-muted">
                <Link
                  href="#products"
                  className="hover:text-text-primary transition-colors"
                >
                  Products
                </Link>
                <Link
                  href="#capabilities"
                  className="hover:text-text-primary transition-colors"
                >
                  Capabilities
                </Link>
                <Link
                  href="#philosophy"
                  className="hover:text-text-primary transition-colors"
                >
                  Philosophy
                </Link>
                <Link
                  href="#contact"
                  className="hover:text-text-primary transition-colors"
                >
                  Contact
                </Link>
              </nav>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
