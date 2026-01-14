"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"
import { Fireflies } from "@/components/decorative/fireflies"

interface IntroProps {
  onStart: () => void
}

export function Intro({ onStart }: IntroProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="h-screen h-[100dvh] flex items-center justify-center px-4 py-4 relative overflow-hidden"
      style={{ 
        background: "radial-gradient(ellipse at center, #2a2a1a 0%, #1a1410 50%, #0d0a08 100%)"
      }}
    >
      {/* Fireflies - vaga-lumes mágicos */}
      <Fireflies count={12} />

      {/* Glow central dourado */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 45%, rgba(180, 150, 50, 0.15) 0%, rgba(120, 100, 30, 0.08) 40%, transparent 70%)"
        }}
      />

      {/* Conteúdo central - sem card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative z-10 text-center flex flex-col items-center"
      >
        {/* Ícone de coração verde */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8, type: "spring", bounce: 0.4 }}
          className="mb-6"
        >
          <Heart 
            className="w-12 h-12 md:w-14 md:h-14" 
            style={{ 
              color: "#4a9f7a",
              fill: "rgba(74, 159, 122, 0.3)",
              filter: "drop-shadow(0 0 8px rgba(74, 159, 122, 0.4))"
            }} 
          />
        </motion.div>

        {/* Nome Principal */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="text-4xl md:text-5xl lg:text-6xl font-normal mb-6"
          style={{ 
            fontFamily: "var(--font-playfair)",
            color: "#f5f2ea",
            letterSpacing: "0.02em"
          }}
        >
          João David & Maria Fernanda
        </motion.h1>

        {/* Subtítulo em itálico */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="text-xl md:text-2xl lg:text-3xl mb-2"
          style={{ 
            fontFamily: "var(--font-dancing), var(--font-playfair), cursive",
            fontStyle: "italic",
            color: "rgba(230, 220, 200, 0.9)"
          }}
        >
          Uma história de amor impossível
        </motion.p>

        {/* Parte destacada */}
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.7 }}
          className="text-2xl md:text-3xl lg:text-4xl mb-10"
          style={{ 
            fontFamily: "var(--font-dancing), var(--font-playfair), cursive",
            fontStyle: "italic",
            color: "#8fd4a8"
          }}
        >
          que deu certo.
        </motion.p>

        {/* Botão verde arredondado */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.6 }}
          whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(74, 159, 122, 0.4)" }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="px-8 py-4 rounded-full text-base md:text-lg font-medium tracking-wide transition-all duration-300"
          style={{
            background: "linear-gradient(135deg, #5aa882 0%, #7cb896 50%, #5aa882 100%)",
            color: "#1a2f25",
            boxShadow: "0 4px 20px rgba(74, 159, 122, 0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
            border: "1px solid rgba(124, 184, 150, 0.3)",
            fontFamily: "var(--font-playfair)"
          }}
        >
          Começar nossa história
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
