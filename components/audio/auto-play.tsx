"use client"

import { useEffect, useRef } from "react"

interface AutoPlayProps {
  play?: boolean
  volume?: number
}

// AudioBuffer-based player for `/audio/lofy.mp3`
// - starts from the beginning (0s)
// - uses GainNode for fades
// - fallback to <audio> element if Web Audio API is unavailable
export default function AutoPlayAudio({ play = false, volume = 0.65 }: AutoPlayProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null) // fallback
  const ctxRef = useRef<AudioContext | null>(null)
  const gainRef = useRef<GainNode | null>(null)
  const bufferRef = useRef<AudioBuffer | null>(null)
  const sourceRef = useRef<AudioBufferSourceNode | null>(null)
  const startedRef = useRef<boolean>(false)
  const isFadingOutRef = useRef<boolean>(false)

  // load and decode buffer once
  useEffect(() => {
    const Ctx = (window as any).AudioContext || (window as any).webkitAudioContext
    if (!Ctx) {
      console.warn("Web Audio API not supported — using element fallback")
      return
    }

    const ctx = new Ctx()
    ctxRef.current = ctx
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0, ctx.currentTime)
    gain.connect(ctx.destination)
    gainRef.current = gain

    let aborted = false
    const load = async () => {
      try {
        const res = await fetch("/audio/lofy.mp3")
        const ab = await res.arrayBuffer()
        const decoded = await ctx.decodeAudioData(ab)
        if (!aborted) {
          bufferRef.current = decoded
          fetch("/api/log", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ msg: "lofy buffer decoded" }) }).catch(() => {})
        }
      } catch (e) {
        fetch("/api/log", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ msg: `lofy buffer decode error: ${String(e)}` }) }).catch(() => {})
      }
    }

    load()

    return () => {
      aborted = true
      try { gain.disconnect() } catch {}
    }
  }, [])

  useEffect(() => {
    const ctx = ctxRef.current
    const gain = gainRef.current
    const buffer = bufferRef.current

    const log = (msg: string) => {
      fetch("/api/log", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ msg }) }).catch(() => {})
    }

    // fallback element player behavior
    if (!ctx || !gain) {
      if (play && audioRef.current) {
        try {
          // start from beginning for lofy
          if (!(audioRef.current as any)._startTimeSetRef) {
            try { audioRef.current.currentTime = 0 } catch {}
            ;(audioRef.current as any)._startTimeSetRef = true
          }
        } catch {}
        audioRef.current.volume = 0.2
        audioRef.current.loop = true
        audioRef.current.play().catch(() => {})
        log("lofy fallback element play started from 0 to target")
      }
      if (!play && audioRef.current) {
        try { audioRef.current.pause() } catch {}
        log("lofy fallback element paused")
      }
      return
    }

    const fadeInSec = 2
    const fadeOutSec = 1.5

    const startBuffer = async () => {
      if (!buffer) {
        log("lofy buffer not ready yet")
        return
      }
      if (startedRef.current) {
        log("lofy already playing - start skipped")
        return
      }

      try { if (ctx.state === "suspended") await ctx.resume() } catch {}

      const src = ctx.createBufferSource()
      src.buffer = buffer
      src.loop = true
      src.connect(gain)
      sourceRef.current = src

      // start at 0s for lofy
      try {
        src.start(0, 0)
      } catch (e) {
        log(`lofy buffer start error: ${String(e)}`)
        return
      }

      const now = ctx.currentTime
      const initial = 0.2
      gain.gain.cancelScheduledValues(now)
      gain.gain.setValueAtTime(initial, now)
      gain.gain.linearRampToValueAtTime(volume, now + fadeInSec)
      startedRef.current = true
      log(`lofy buffer fade-in started from ${initial} to ${volume}`)
    }

    const stopBuffer = () => {
      if (!startedRef.current) return
      if (isFadingOutRef.current) return
      isFadingOutRef.current = true
      const now = ctx.currentTime
      try {
        gain.gain.cancelScheduledValues(now)
        gain.gain.setValueAtTime(gain.gain.value, now)
        gain.gain.linearRampToValueAtTime(0, now + fadeOutSec)
        log("lofy buffer fade-out started")
        setTimeout(() => {
          try { sourceRef.current?.stop(); sourceRef.current?.disconnect() } catch {}
          sourceRef.current = null
          startedRef.current = false
          isFadingOutRef.current = false
          log("lofy buffer stopped after fade-out")
        }, fadeOutSec * 1000 + 120)
      } catch (e) {
        log(`lofy buffer fade-out error: ${String(e)}`)
        isFadingOutRef.current = false
      }
    }

    if (play) startBuffer()
    else stopBuffer()

    return () => {}
  }, [play, volume])

  // Listen for external fade-out requests (crossfade trigger)
  useEffect(() => {
    const handler = (ev: Event) => {
      try {
        const detail = (ev as CustomEvent)?.detail || {}
        const duration = typeof detail.duration === "number" ? detail.duration : 2
        const ctx = ctxRef.current
        const gain = gainRef.current
        if (!ctx || !gain) return
        if (!startedRef.current) return

        const now = ctx.currentTime
        gain.gain.cancelScheduledValues(now)
        gain.gain.setValueAtTime(gain.gain.value, now)
        gain.gain.linearRampToValueAtTime(0, now + duration)
        fetch("/api/log", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ msg: `lofy external fade-out started (${duration}s)` }) }).catch(() => {})
        setTimeout(() => {
          try { sourceRef.current?.stop(); sourceRef.current?.disconnect() } catch {}
          sourceRef.current = null
          startedRef.current = false
          fetch("/api/log", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ msg: `lofy external faded out and stopped` }) }).catch(() => {})
        }, duration * 1000 + 120)
      } catch {}
    }

    window.addEventListener("lofy:fadeOut", handler as EventListener)
    return () => window.removeEventListener("lofy:fadeOut", handler as EventListener)
  }, [])

  return <audio ref={audioRef} style={{ display: "none" }} />
}

