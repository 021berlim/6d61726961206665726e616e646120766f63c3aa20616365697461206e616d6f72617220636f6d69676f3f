"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect, useCallback } from "react"
import { Fireflies } from "@/components/decorative/fireflies"

interface TimedMessage {
  text: string
  duration: number
  isFinal?: boolean
}

interface TimedScreenProps {
  messages: TimedMessage[]
  onComplete: () => void
  backgroundColor?: "dark" | "light"
  textColor?: "light" | "dark" | "muted"
}

export function TimedScreen({ 
  messages, 
  onComplete, 
  textColor = "light"
}: TimedScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(-1)
  const [isVisible, setIsVisible] = useState(false)

  const getTextColor = () => {
    switch (textColor) {
      case "light": return "#f5f2ea"
      case "dark": return "#2d2620"
      case "muted": return "rgba(230, 220, 200, 0.85)"
    }
  }

  const showNextMessage = useCallback(() => {
    if (currentIndex >= messages.length - 1) {
      onComplete()
      return
    }
    
    setCurrentIndex(prev => prev + 1)
    setIsVisible(true)
  }, [currentIndex, messages.length, onComplete])

  useEffect(() => {
    const startTimer = setTimeout(() => {
      showNextMessage()
    }, 1200)

    return () => clearTimeout(startTimer)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (currentIndex < 0 || currentIndex >= messages.length) return

    const message = messages[currentIndex]
    
    const hideTimer = setTimeout(() => {
      setIsVisible(false)
      
      const nextTimer = setTimeout(() => {
        if (message.isFinal) {
          onComplete()
        } else {
          showNextMessage()
        }
      }, 800)

      return () => clearTimeout(nextTimer)
    }, message.duration)

    return () => clearTimeout(hideTimer)
  }, [currentIndex, messages, onComplete, showNextMessage])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="h-screen h-[100dvh] flex items-center justify-center px-4 py-4 relative overflow-hidden"
      style={{ 
        background: "radial-gradient(ellipse at center, #2a2a1a 0%, #1a1410 50%, #0d0a08 100%)"
      }}
    >
      <Fireflies count={20} />

      {/* Glow central animado */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.08, 0.15, 0.08],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[min(600px,90vw)] aspect-square rounded-full"
          style={{ background: "radial-gradient(circle, rgba(74, 159, 122, 0.3) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{
            scale: [1.15, 1, 1.15],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/3 right-1/4 w-full max-w-[min(400px,70vw)] aspect-square rounded-full"
          style={{ background: "radial-gradient(circle, rgba(180, 150, 50, 0.2) 0%, transparent 70%)" }}
        />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
        <AnimatePresence mode="wait">
          {isVisible && currentIndex >= 0 && currentIndex < messages.length && (
            <motion.p
              key={currentIndex}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="text-3xl md:text-4xl lg:text-5xl leading-relaxed"
              style={{ 
                fontFamily: "var(--font-dancing), var(--font-playfair), cursive",
                color: getTextColor(),
                textShadow: "0 2px 20px rgba(0, 0, 0, 0.5)"
              }}
            >
              {messages[currentIndex].text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
