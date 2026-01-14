"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart } from "lucide-react"
import Particles from "@tsparticles/react"
import { loadFireworksPreset } from "@tsparticles/preset-fireworks"
import type { Engine } from "@tsparticles/engine"
import { Fireflies } from "@/components/decorative/fireflies"

// tsParticles será usado para os fogos (preset fireworks)

function FloatingHeart({ delay, x }: { delay: number; x: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{
        opacity: [0, 0.6, 0.6, 0],
        y: [100, -100],
      }}
      transition={{
        delay,
        duration: 4,
        repeat: Infinity,
        repeatDelay: Math.random() * 2,
      }}
      className="absolute bottom-0 pointer-events-none"
      style={{ left: `${x}%` }}
    >
      <Heart 
        className="w-5 h-5 md:w-6 md:h-6" 
        style={{ 
          color: "#4a9f7a", 
          fill: "rgba(74, 159, 122, 0.4)" 
        }} 
      />
    </motion.div>
  )
}

export function FireworksScene() {
  const [showPhoto, setShowPhoto] = useState(false)
  const [showFinalText, setShowFinalText] = useState(false)

  useEffect(() => {
    // Show final text after a short delay; photo/varal can show later
    const photoTimer = setTimeout(() => setShowPhoto(true), 20000) // 20 segundos
    const finalTimer = setTimeout(() => setShowFinalText(true), 800) // show final text quickly
    return () => {
      clearTimeout(photoTimer)
      clearTimeout(finalTimer)
    }
  }, [])

  // fireworks antigos removidos — usando tsParticles abaixo

  const hearts = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    delay: Math.random() * 3,
    x: Math.random() * 90 + 5,
  }))

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-screen h-[100dvh] flex items-center justify-center px-4 py-4 relative overflow-hidden"
      style={{ 
        background: "radial-gradient(ellipse at center, #2a2a1a 0%, #1a1410 50%, #0d0a08 100%)"
      }}
    >
      <Fireflies count={30} />

      {/* Glow animado */}
      <motion.div 
        animate={{
          opacity: [0.1, 0.2, 0.1],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(74, 159, 122, 0.15) 0%, transparent 70%)"
        }}
      />

      {/* Fireworks via tsParticles (preset) - canvas sits at zIndex 0 (behind content) */}
      {/* tsParticles component: cast to any to avoid minor typing mismatch between versions */}
      {(() => {
        const ParticlesComponent: any = Particles
        const particlesInit = async (engine: Engine | any) => { await loadFireworksPreset(engine) }
        return (
          <ParticlesComponent
            id="tsparticles-fireworks"
            init={particlesInit}
            options={{
              preset: "fireworks",
              fullScreen: { enable: false },
              detectRetina: true,
              fpsLimit: 60,
              interactivity: { detectsOn: "canvas" },
              particles: {
                color: { value: ["#4a9f7a", "#8fd4a8", "#d4af37", "#f5d3b3", "#7c4a9e"] }
              },
              emitters: { direction: "none", life: { count: 0 } }
            }}
            style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}
          />
        )
      })()}

      {/* Floating hearts */}
      {hearts.map((h) => (
        <FloatingHeart key={h.id} delay={h.delay} x={h.x} />
      ))}

      {/* Conteúdo centralizado */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <AnimatePresence>
          {(showPhoto || showFinalText) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="flex flex-col items-center justify-center"
            >
              {/* Coração */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="mb-6"
              >
                <Heart 
                  className="w-12 h-12 md:w-14 md:h-14" 
                  style={{ 
                    color: "#4a9f7a",
                    fill: "rgba(74, 159, 122, 0.5)",
                    filter: "drop-shadow(0 0 15px rgba(74, 159, 122, 0.6))"
                  }} 
                />
              </motion.div>

              {/* Conteúdo final (texto) */}
              {showFinalText && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="text-center max-w-lg mx-4 pointer-events-auto"
                >
                  <p 
                    className="text-xl md:text-2xl lg:text-3xl mb-2"
                    style={{ 
                      fontFamily: "var(--font-dancing), cursive",
                      fontStyle: "italic",
                      color: "rgba(230, 220, 200, 0.95)"
                    }}
                  >
                    Obrigado por estar comigo.
                  </p>
                  <p 
                    className="text-3xl md:text-4xl lg:text-5xl"
                    style={{ 
                      fontFamily: "var(--font-playfair)",
                      color: "#8fd4a8"
                    }}
                  >
                    Eu Te amo, Paixão ❤️
                  </p>
                  <p 
                    className="text-xs mt-8"
                    style={{ color: "rgba(200, 190, 170, 0.45)" }}
                  >
                    João David & Maria Fernanda
                  </p>
                </motion.div>
              )}

              {/* Varal de fotos polaroid (aparece na última parte) - movido para fora do container central */}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* Varal removido conforme solicitado */}
    </motion.div>
  )
}
