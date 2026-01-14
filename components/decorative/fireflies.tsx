"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface Firefly {
  id: number
  x: number
  y: number
  delay: number
  duration: number
  size: number
}

export function Fireflies({ count = 15 }: { count?: number }) {
  const [fireflies, setFireflies] = useState<Firefly[]>([])

  useEffect(() => {
    // Distribui os vagalumes uniformemente por toda a tela usando grade
    const flies: Firefly[] = []
    const gridCols = Math.ceil(Math.sqrt(count * 1.5)) // Mais colunas que linhas
    const gridRows = Math.ceil(count / gridCols)
    
    for (let i = 0; i < count; i++) {
      const col = i % gridCols
      const row = Math.floor(i / gridCols)
      
      // Posição base na grade com variação aleatória
      const baseX = (col / gridCols) * 100
      const baseY = (row / gridRows) * 100
      
      // Adiciona variação aleatória para parecer natural
      const randomOffsetX = (Math.random() - 0.5) * (100 / gridCols)
      const randomOffsetY = (Math.random() - 0.5) * (100 / gridRows)
      
      flies.push({
        id: i,
        x: Math.max(2, Math.min(98, baseX + randomOffsetX)),
        y: Math.max(2, Math.min(98, baseY + randomOffsetY)),
        delay: Math.random() * 4,
        duration: 4 + Math.random() * 3,
        size: 3 + Math.random() * 4,
      })
    }
    setFireflies(flies)
  }, [count])

  return (
    <div 
      className="fixed pointer-events-none" 
      style={{ 
        zIndex: 5,
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        overflow: "hidden"
      }}
    >
      {fireflies.map((firefly) => (
        <motion.div
          key={firefly.id}
          className="absolute rounded-full"
          style={{
            left: `${firefly.x}%`,
            top: `${firefly.y}%`,
            width: `${firefly.size}px`,
            height: `${firefly.size}px`,
            background: "#fff9e6",
            boxShadow: `
              0 0 ${firefly.size * 3}px #fff9e6,
              0 0 ${firefly.size * 6}px #f4d03f,
              0 0 ${firefly.size * 9}px rgba(212, 175, 55, 0.5)
            `,
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.3, 0.8],
            x: [0, Math.random() * 40 - 20, 0],
            y: [0, Math.random() * 40 - 20, 0],
          }}
          transition={{
            duration: firefly.duration,
            delay: firefly.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}
