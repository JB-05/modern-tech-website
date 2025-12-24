'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Products', href: '#products' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'About', href: '#about' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const firstMenuItemRef = useRef<HTMLAnchorElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // Disable body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
      // Focus close button after animation
      setTimeout(() => {
        closeButtonRef.current?.focus()
      }, 100)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  // Handle ESC key to close menu
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [isMenuOpen])

  // Focus trap
  useEffect(() => {
    if (!isMenuOpen || !menuRef.current) return

    const menu = menuRef.current
    const focusableElements = menu.querySelectorAll(
      'a[href], button:not([disabled])'
    )
    const firstElement = focusableElements[0] as HTMLElement
    const lastElement = focusableElements[
      focusableElements.length - 1
    ] as HTMLElement

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus()
          e.preventDefault()
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus()
          e.preventDefault()
        }
      }
    }

    menu.addEventListener('keydown', handleTabKey)
    return () => menu.removeEventListener('keydown', handleTabKey)
  }, [isMenuOpen])

  const handleMenuClose = () => {
    setIsMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="fixed top-4 left-0 right-0 z-20 w-[80%] mx-auto"
      >
        <div className="flex items-center justify-between gap-10 lg:gap-40 px-6 py-3 bg-background/35 backdrop-blur-md border border-text-primary/12 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <Link
            href="/"
            className="flex items-center"
            onClick={handleMenuClose}
          >
            <Image
              src="/Ugenix Logo Long.svg"
              alt="Ugenix"
              width={140}
              height={32}
              priority
              className="h-7 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.slice(0, -1).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-normal text-text-primary hover:text-accent-violet transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            href="#contact"
            className="hidden lg:group relative lg:inline-flex items-center justify-center px-5 py-2 text-sm font-normal text-text-primary bg-background/25 backdrop-blur-sm border border-text-primary/12 rounded-md transition-all duration-500 overflow-hidden"
            onClick={handleMenuClose}
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="absolute inset-0 border border-accent-violet/50 rounded-md"
            />
            <span className="relative z-10">Contact</span>
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/50 rounded p-1"
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </div>
      </motion.nav>

      {/* Full-Screen Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="fixed inset-0 bg-background z-50 flex flex-col"
            aria-modal="true"
            role="dialog"
            aria-label="Navigation menu"
          >
            {/* Close Button - Top Right */}
            <div className="absolute top-6 right-6">
              <motion.button
                ref={closeButtonRef}
                onClick={handleMenuClose}
                className="text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-violet/50 rounded p-2"
                aria-label="Close menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: 0.1 }}
              >
                <X size={24} strokeWidth={1.5} />
              </motion.button>
            </div>

            {/* Navigation Items - Centered */}
            <nav className="flex flex-col items-center justify-center gap-12 px-6 w-full flex-1">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.05,
                    ease: 'easeOut',
                  }}
                >
                  <Link
                    ref={index === 0 ? firstMenuItemRef : null}
                    href={item.href}
                    onClick={handleMenuClose}
                    className="text-2xl font-normal text-text-primary hover:text-accent-violet transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent-violet/50 rounded px-2 py-1"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
