'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { ComponentProps, ReactNode } from 'react'

const easing = [0.22, 1, 0.36, 1] as const

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
}

const offsets = {
  up: { x: 0, y: 24 },
  down: { x: 0, y: -20 },
  left: { x: 24, y: 0 },
  right: { x: -24, y: 0 },
}

export function Reveal({ children, className, delay = 0, direction = 'up' }: RevealProps) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay, ease: easing }}
    >
      {children}
    </motion.div>
  )
}

export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.13 } },
      }}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedCard({ children, className, ...props }: ComponentProps<typeof motion.article>) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <motion.article
      className={className}
      variants={{
        hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 },
        visible: { opacity: 1, y: 0 },
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.58, ease: easing }}
      {...props}
    >
      {children}
    </motion.article>
  )
}

export function AnimatedButton({ children, ...props }: ComponentProps<typeof motion.button>) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <motion.button
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.22, ease: easing }}
      {...props}
    >
      {children}
    </motion.button>
  )
}
