"use client"

import { motion } from "framer-motion"
import { Fireflies } from "@/components/decorative/fireflies"
import { Heart } from "lucide-react"

interface StoryMoment {
  id: number
  title: string
  text: string
  date?: string | null
  hasImage?: boolean
  imageUrl?: string | null
}

interface StorySlideProps {
  moment: StoryMoment
  currentIndex: number
  totalMoments: number
  onContinue: () => void
}

export function StorySlide({ moment, currentIndex, totalMoments, onContinue }: StorySlideProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="h-screen h-[100dvh] flex flex-col items-center justify-center px-4 py-4 relative overflow-hidden"
      style={{ 
        background: "radial-gradient(ellipse at center, #2a2a1a 0%, #1a1410 50%, #0d0a08 100%)"
      }}
    >
      <Fireflies count={20} />

      {/* Glow sutil */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          className="absolute top-1/4 right-1/4 w-full max-w-[min(350px,70vw)] aspect-square rounded-full"
          style={{ background: "radial-gradient(circle, rgba(74, 159, 122, 0.3) 0%, transparent 70%)" }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 2.5, delay: 0.5, repeat: Infinity, repeatType: "reverse" }}
          className="absolute bottom-1/3 left-1/4 w-full max-w-[min(250px,50vw)] aspect-square rounded-full"
          style={{ background: "radial-gradient(circle, rgba(180, 150, 50, 0.2) 0%, transparent 70%)" }}
        />
      </div>

      {/* Progress indicator - mantém visível e anima da direita pra esquerda */}
      <div className="relative z-10 w-full max-w-lg mb-6">
        <div className="flex justify-center gap-1.5">
          {Array.from({ length: totalMoments }).map((_, i) => (
            <motion.div
              key={`${currentIndex}-${i}`}
              initial={{ x: i === currentIndex ? 100 : 0, opacity: i === currentIndex ? 0 : 1 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: i === currentIndex ? 0.1 : 0 }}
              className={`h-1 rounded-full transition-all duration-300 ${
                i <= currentIndex 
                  ? "w-5 md:w-6" 
                  : "w-1.5 md:w-2"
              }`}
              style={{
                background: i <= currentIndex 
                  ? "linear-gradient(90deg, #4a9f7a, #7cb896)" 
                  : "rgba(200, 190, 170, 0.2)",
                boxShadow: i <= currentIndex ? "0 0 8px rgba(74, 159, 122, 0.5)" : "none"
              }}
            />
          ))}
        </div>
      </div>

      {/* Conteúdo do card */}
      <motion.div
        key={moment.id}
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 text-center max-w-lg mx-auto px-6 flex-1 flex flex-col justify-center"
      >

        {/* Título com número */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4"
        >
          <h2 
            className="text-2xl md:text-3xl lg:text-4xl font-normal"
            style={{ 
              fontFamily: "var(--font-playfair)",
              color: "#f5f2ea"
            }}
          >
            <span style={{ color: "#8fd4a8" }}>{moment.id}.</span> {moment.title}
          </h2>
        </motion.div>

        {/* Data badge */}
        {moment.date && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-block px-4 py-1.5 rounded-full text-xs md:text-sm mb-6"
            style={{
              background: "rgba(74, 159, 122, 0.15)",
              border: "1px solid rgba(74, 159, 122, 0.3)",
              color: "#7cb896",
              fontFamily: "var(--font-playfair)"
            }}
          >
            {moment.date}
          </motion.span>
        )}

        {/* Divider simples */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="w-16 h-px mx-auto mb-6"
          style={{ background: "linear-gradient(90deg, transparent, #4a9f7a, transparent)" }}
        />

        {/* Texto da história */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <p 
            className="text-lg md:text-xl lg:text-2xl leading-relaxed whitespace-pre-line"
            style={{ 
              fontFamily: "var(--font-dancing), cursive",
              fontStyle: "italic",
              color: "rgba(235, 225, 210, 0.95)"
            }}
          >
            {moment.text}
          </p>
        </motion.div>

        {/* Imagem opcional */}
        {moment.imageUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="absolute right-6 bottom-12 z-0 w-40 md:w-64 lg:w-80 rounded-lg overflow-hidden shadow-2xl"
            style={{ boxShadow: "0 10px 40px rgba(0,0,0,0.6)" }}
          >
            <img src={moment.imageUrl} alt={moment.title} className="w-full h-auto block" />
          </motion.div>
        )}

        {/* Botão continuar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(74, 159, 122, 0.4)" }}
            whileTap={{ scale: 0.97 }}
            onClick={onContinue}
            className="px-6 py-3 rounded-full text-sm md:text-base font-medium tracking-wide transition-all duration-300 inline-flex items-center gap-2"
            style={{
              background: "linear-gradient(135deg, #5aa882 0%, #7cb896 50%, #5aa882 100%)",
              color: "#1a2f25",
              boxShadow: "0 4px 15px rgba(74, 159, 122, 0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
              border: "1px solid rgba(124, 184, 150, 0.3)",
              fontFamily: "var(--font-playfair)"
            }}
          >
            <Heart className="w-4 h-4 fill-current" />
            Continuar
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
