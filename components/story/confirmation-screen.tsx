"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"
import { Fireflies } from "@/components/decorative/fireflies"

interface ConfirmationScreenProps {
  onYes: () => void
  onNo?: () => void
  imageUrl?: string
  question: string
  subtitle?: string
  singleButton?: boolean
  buttonText?: string
}

export function ConfirmationScreen({ 
  onYes, 
  onNo, 
  imageUrl, 
  question,
  subtitle,
  singleButton = false,
  buttonText = "Sim"
}: ConfirmationScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="h-screen h-[100dvh] flex items-center justify-center px-4 py-4 overflow-hidden"
      style={{ 
        background: "radial-gradient(ellipse at center, #2a2a1a 0%, #1a1410 50%, #0d0a08 100%)"
      }}
    >
      <Fireflies count={15} />

      {/* Glow central */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 45%, rgba(74, 159, 122, 0.1) 0%, rgba(120, 100, 30, 0.05) 40%, transparent 70%)"
        }}
      />

      {/* Conteúdo central */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="relative z-10 text-center flex flex-col items-center max-w-lg"
      >
        {/* Ícone de coração */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
          className="mb-6"
        >
          <Heart 
            className="w-10 h-10 md:w-12 md:h-12" 
            style={{ 
              color: "#4a9f7a",
              fill: "rgba(74, 159, 122, 0.3)",
              filter: "drop-shadow(0 0 8px rgba(74, 159, 122, 0.4))"
            }} 
          />
        </motion.div>

        {/* Question */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-3xl md:text-4xl lg:text-5xl font-normal mb-4"
          style={{ 
            fontFamily: "var(--font-playfair)", 
            color: "#f5f2ea"
          }}
        >
          {question}
        </motion.p>

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl mb-6"
            style={{ 
              fontFamily: "var(--font-dancing), var(--font-playfair), cursive",
              fontStyle: "italic",
              color: "rgba(230, 220, 200, 0.85)"
            }}
          >
            {subtitle}
          </motion.p>
        )}

        {/* Image */}
        {imageUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-8"
          >
            <img 
              src={imageUrl} 
              alt="" 
              className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full object-cover"
              style={{
                border: "2px solid rgba(74, 159, 122, 0.3)",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4), 0 0 30px rgba(74, 159, 122, 0.15)"
              }}
            />
          </motion.div>
        )}

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col gap-3 w-full max-w-xs"
        >
          {singleButton ? (
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(74, 159, 122, 0.4)" }}
              whileTap={{ scale: 0.97 }}
              onClick={onYes}
              className="px-8 py-4 rounded-full text-base md:text-lg font-medium tracking-wide transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #5aa882 0%, #7cb896 50%, #5aa882 100%)",
                color: "#1a2f25",
                boxShadow: "0 4px 20px rgba(74, 159, 122, 0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
                border: "1px solid rgba(124, 184, 150, 0.3)",
                fontFamily: "var(--font-playfair)"
              }}
            >
              {buttonText}
            </motion.button>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(74, 159, 122, 0.4)" }}
                whileTap={{ scale: 0.97 }}
                onClick={onYes}
                className="px-8 py-4 rounded-full text-base md:text-lg font-medium tracking-wide transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #5aa882 0%, #7cb896 50%, #5aa882 100%)",
                  color: "#1a2f25",
                  boxShadow: "0 4px 20px rgba(74, 159, 122, 0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
                  border: "1px solid rgba(124, 184, 150, 0.3)",
                  fontFamily: "var(--font-playfair)"
                }}
              >
                {buttonText}
              </motion.button>
              {onNo && (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onNo}
                  className="px-8 py-4 rounded-full text-base md:text-lg font-medium tracking-wide transition-all duration-300"
                  style={{
                    background: "transparent",
                    color: "rgba(200, 190, 170, 0.6)",
                    border: "1px solid rgba(200, 190, 170, 0.2)",
                    fontFamily: "var(--font-playfair)"
                  }}
                >
                  Não
                </motion.button>
              )}
            </>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
