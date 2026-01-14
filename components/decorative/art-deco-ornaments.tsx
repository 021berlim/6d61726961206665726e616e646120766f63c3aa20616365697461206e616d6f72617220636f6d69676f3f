"use client"

import { motion } from "framer-motion"

interface ArtDecoDividerProps {
  variant?: "gold" | "emerald" | "subtle"
  animated?: boolean
}

export function ArtDecoDivider({ variant = "gold", animated = true }: ArtDecoDividerProps) {
  const getColor = () => {
    switch (variant) {
      case "gold":
        return "#d4af37"
      case "emerald":
        return "#3ea678"
      case "subtle":
        return "#4a4035"
      default:
        return "#d4af37"
    }
  }

  const color = getColor()

  const LineComponent = animated ? motion.div : "div"
  const lineProps = animated
    ? {
        initial: { scaleX: 0, opacity: 0 },
        animate: { scaleX: 1, opacity: 1 },
        transition: { duration: 0.8, ease: "easeOut" as const },
      }
    : {}

  return (
    <div className="relative w-full my-3 flex items-center justify-center">
      {/* Linha esquerda */}
      <LineComponent
        className="h-px flex-1"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${color} 100%)`,
        }}
        {...lineProps}
      />

      {/* Ornamento central */}
      <motion.div
        className="px-3 flex items-center gap-1.5"
        initial={animated ? { scale: 0, rotate: -180 } : {}}
        animate={animated ? { scale: 1, rotate: 0 } : {}}
        transition={animated ? { delay: 0.4, duration: 0.6, type: "spring" } : {}}
      >
        <svg width="10" height="10" viewBox="0 0 12 12" fill={color}>
          <path d="M6 0 L8 4 L12 6 L8 8 L6 12 L4 8 L0 6 L4 4 Z" />
        </svg>
        <div
          className="w-1.5 h-1.5 rotate-45"
          style={{
            background: color,
            boxShadow: `0 0 6px ${color}`,
          }}
        />
        <svg width="10" height="10" viewBox="0 0 12 12" fill={color}>
          <path d="M6 0 L8 4 L12 6 L8 8 L6 12 L4 8 L0 6 L4 4 Z" />
        </svg>
      </motion.div>

      {/* Linha direita */}
      <LineComponent
        className="h-px flex-1"
        style={{
          background: `linear-gradient(90deg, ${color} 0%, transparent 100%)`,
        }}
        {...lineProps}
      />
    </div>
  )
}

// Ornamento decorativo de canto
export function CornerOrnament({ position = "top-left" }: { position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const getPositionClasses = () => {
    switch (position) {
      case "top-left":
        return "top-0 left-0"
      case "top-right":
        return "top-0 right-0 rotate-90"
      case "bottom-left":
        return "bottom-0 left-0 -rotate-90"
      case "bottom-right":
        return "bottom-0 right-0 rotate-180"
    }
  }

  return (
    <motion.svg
      className={`absolute ${getPositionClasses()} pointer-events-none opacity-30`}
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 0.3, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <path
        d="M0 0 L0 30 Q0 15, 15 15 L30 15 Q15 15, 15 0 Z"
        stroke="#d4af37"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M5 5 L5 25 Q5 15, 15 15 L25 15 Q15 15, 15 5 Z"
        stroke="#d4af37"
        strokeWidth="0.5"
        fill="none"
        opacity="0.5"
      />
      <circle cx="15" cy="15" r="2" fill="#d4af37" opacity="0.6" />
    </motion.svg>
  )
}
