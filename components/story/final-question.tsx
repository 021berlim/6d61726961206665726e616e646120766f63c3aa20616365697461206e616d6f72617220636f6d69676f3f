"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Heart } from "lucide-react"
import { Fireflies } from "@/components/decorative/fireflies"

interface FinalQuestionProps {
  onAnswer: (answer: "sim" | "nao") => void
}

export function FinalQuestion({ onAnswer }: FinalQuestionProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [hasInteracted, setHasInteracted] = useState(false)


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
      <audio ref={audioRef} loop>
        <source src="/audio/amor-dos-deuses.mp3" type="audio/mpeg" />
      </audio>

      <Fireflies count={40} />

      {/* Glows animados */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[min(700px,90vw)] aspect-square rounded-full"
          style={{ background: "radial-gradient(circle, rgba(74, 159, 122, 0.25) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute top-1/4 right-1/4 w-full max-w-[min(500px,80vw)] aspect-square rounded-full"
          style={{ background: "radial-gradient(circle, rgba(180, 150, 50, 0.15) 0%, transparent 70%)" }}
        />
      </div>

      {/* Corações flutuantes decorativos */}
      <motion.div
        animate={{ 
          y: [-15, 15, -15],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[15%] left-[20%] pointer-events-none"
      >
        <Heart className="w-6 h-6" style={{ color: "rgba(74, 159, 122, 0.3)", fill: "rgba(74, 159, 122, 0.15)" }} />
      </motion.div>
      <motion.div
        animate={{ 
          y: [15, -15, 15],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] right-[25%] pointer-events-none"
      >
        <Heart className="w-8 h-8" style={{ color: "rgba(74, 159, 122, 0.4)", fill: "rgba(74, 159, 122, 0.2)" }} />
      </motion.div>

      {/* Conteúdo central */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="relative z-10 text-center flex flex-col items-center max-w-xl px-6"
      >
        {/* Coração principal */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8, type: "spring" }}
          className="mb-8"
        >
          <Heart 
            className="w-14 h-14 md:w-16 md:h-16" 
            style={{ 
              color: "#4a9f7a",
              fill: "rgba(74, 159, 122, 0.4)",
              filter: "drop-shadow(0 0 12px rgba(74, 159, 122, 0.5))"
            }} 
          />
        </motion.div>

        {/* Texto principal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mb-10"
        >
          <p 
            className="text-3xl md:text-4xl lg:text-5xl font-normal mb-6"
            style={{ 
              fontFamily: "var(--font-playfair)",
              color: "#8fd4a8"
            }}
          >
            Qual foi a resposta?
          </p>
        </motion.div>

        {/* Botões */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.4, duration: 0.6, type: "spring" }}
          className="flex flex-col gap-3 w-full max-w-xs"
        >
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(74, 159, 122, 0.5)" }}
            whileTap={{ scale: 0.97 }}
            onClick={async (e) => {
              // Trigger lofy fade-out (crossfade) and then play amor-dos-deuses starting at 84s
              const crossfadeSec = 2.5
              try {
                window.dispatchEvent(new CustomEvent('lofy:fadeOut', { detail: { duration: crossfadeSec } }))
              } catch {}

              // Use Web Audio API for smooth fade-in of amor-dos-deuses
              try {
                const Ctx = (window as any).AudioContext || (window as any).webkitAudioContext
                const audioEl = audioRef.current
                if (!audioEl) {
                  onAnswer("sim")
                  return
                }

                // Create context and gain
                const ctx = new Ctx()
                const src = ctx.createMediaElementSource(audioEl)
                const gain = ctx.createGain()
                gain.gain.setValueAtTime(0.0, ctx.currentTime)
                src.connect(gain)
                gain.connect(ctx.destination)

                // Seek to 84s then play
                const setStart = () => {
                  try { audioEl.currentTime = 84 } catch {}
                }
                if (audioEl.readyState > 0) setStart()
                else audioEl.addEventListener('loadedmetadata', setStart, { once: true })

                try {
                  await audioEl.play()
                } catch {
                  // if blocked, user click (this handler) should allow play
                  await audioEl.play().catch(() => {})
                }

                const now = ctx.currentTime
                const target = 0.65
                gain.gain.cancelScheduledValues(now)
                gain.gain.setValueAtTime(0.0, now)
                gain.gain.linearRampToValueAtTime(target, now + crossfadeSec)
              } catch (e) {
                // fallback: simple element volume ramp
                try {
                  const audioEl = audioRef.current
                  if (audioEl) {
                    audioEl.volume = 0
                    audioEl.currentTime = 84
                    await audioEl.play().catch(() => {})
                    const steps = 30
                    const step = 0.65 / steps
                    let i = 0
                    const iv = window.setInterval(() => {
                      i++
                      if (!audioEl) return
                      audioEl.volume = Math.min(0.65, audioEl.volume + step)
                      if (i >= steps) window.clearInterval(iv)
                    }, (crossfadeSec * 1000) / steps)
                  }
                } catch {}
              }

              // finally notify parent with answer
              onAnswer("sim")
            }}
            className="px-8 py-4 rounded-full text-lg font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-300 active:translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #5aa882 0%, #7cb896 50%, #5aa882 100%)",
              color: "#1a2f25",
              boxShadow: "0 4px 20px rgba(74, 159, 122, 0.4), inset 0 1px 0 rgba(255,255,255,0.15)",
              border: "1px solid rgba(124, 184, 150, 0.3)",
              fontFamily: "var(--font-playfair)"
            }}
          >
            <Heart className="w-5 h-5 fill-current" />
            SIM
            <Heart className="w-5 h-5 fill-current" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              try { alert('Mentirinha, eu sei que é SIM! 💚') } catch {}
              onAnswer("nao")
            }}
            className="px-8 py-4 rounded-full text-base font-medium tracking-wide transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-200 active:translate-y-0.5"
            style={{
              background: "transparent",
              color: "rgba(200, 190, 170, 0.5)",
              border: "1px solid rgba(200, 190, 170, 0.15)",
              fontFamily: "var(--font-playfair)"
            }}
          >
            NÃO
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
