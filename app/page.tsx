"use client"

import { useState, useEffect } from "react"
import { AnimatePresence } from "framer-motion"
import { Intro } from "@/components/story/intro"
import { ConfirmationScreen } from "@/components/story/confirmation-screen"
import { TimedScreen } from "@/components/story/timed-screen"
import { StorySlide } from "@/components/story/story-slide"
import { FinalQuestion } from "@/components/story/final-question"
import { FireworksScene } from "@/components/story/fireworks-scene"
import AutoPlayAudio from "@/components/audio/auto-play"
import storyMoments from "../data/story-moments.json"

// Timed messages for different screens - inspired by reference site
const introMessages = [
  { text: "Paixão...", duration: 3000 },
  { text: "Eu queria te mostrar alguns momentos...", duration: 3000 },
  { text: "Momentos que mudaram tudo pra mim.", duration: 3500, isFinal: true },
]

const reflectionMessages = [
  { text: "Desde a primeira vez que dormimos abraçados...", duration: 3000 },
  { text: "Nosso primeiro beijo...", duration: 2500 },
  { text: "Até os momentos mais difíceis que tivemos...", duration: 3000 },
  { text: "Você transformou completamente a minha vida.", duration: 4000, isFinal: true },
]

const preQuestionMessages = [
  { text: "Passamos por tanta coisa juntos...", duration: 3000 },
  { text: "Desafios, distância, dor, sofrimento...", duration: 2500 },
  { text: "Mas cada momento ao seu lado...", duration: 3000 },
  { text: "Valeu cada segundo de espera.", duration: 4000 },
  { text: "Você é tudo pra mim", duration: 4000 },
  { text: "Você é a mulher em que eu quero casar.", duration: 4000 , isFinal: true },

]

const finalBuildupMessages = [
  { text: "Depois de tudo isso...", duration: 2500 },
  { text: "Depois de cada momento que vivemos...", duration: 3500 },
  { text: "Tem algo que eu preciso te perguntar.", duration: 3500 },
  { text: "E eu nunca estive tão certo de nada na minha vida.", duration: 4000, isFinal: true },
]

const storyReflectionMessages = [
  { text: "Paixão, a nossa história nunca foi fácil.", duration: 4000 },
  { text: "Foi improvável. Foi intensa. Foi resistência.", duration: 4000 },
  { text: "A gente caiu, levantou, esperou…", duration: 3500 },
  { text: "e mesmo assim continuou escolhendo um ao outro.", duration: 4000 },
  { text: "Então agora, sem medo e sem consequencias...", duration: 4000, isFinal: true },
]


// storyMoments agora vem do JSON em `data/story-moments.json`

type Stage = 
  | "intro" 
  | "confirmation" 
  | "photo-confirmation"
  | "timed-intro" 
  | "timed-reflection"
  | "story-intro"
  | "story" 
  | "timed-pre-question"
  | "timed-final-buildup"
  | "story-reflection"
  | "ready-check"
  | "question" 
  | "finale"

export default function Home() {
  const [stage, setStage] = useState<Stage>("intro")
  const [currentMoment, setCurrentMoment] = useState(0)
  const [keepPlayingLofy, setKeepPlayingLofy] = useState(false)
  const [finalAnswer, setFinalAnswer] = useState<string | null>(null)

  useEffect(() => {
    if (stage === "timed-intro") {
      setKeepPlayingLofy(true)
    }
    // keep playing through the question stage; stop when entering the finale
    if (stage === "finale") {
      setKeepPlayingLofy(false)
    }
  }, [stage])

  const handleStart = () => {
    setStage("confirmation")
  }

  const handleConfirmYes = () => {
    setStage("photo-confirmation")
  }

  const handleConfirmNo = () => {
    alert("Então você não deveria estar acessando este site. Vaza, mano!")
    window.location.href = "https://www.dicio.com.br/trouxa/"
  }

  const handlePhotoConfirmYes = () => {
    setStage("timed-intro")
  }

  const handlePhotoConfirmNo = () => {
    alert("Então você não deveria estar acessando este site. Vaza, mano!")
    window.location.href = "https://www.dicio.com.br/trouxa/"
  }

  const handleTimedIntroComplete = () => {
    setStage("timed-reflection")
  }

  const handleTimedReflectionComplete = () => {
    setStage("story-intro")
  }

  const handleStoryIntroStart = () => {
    setStage("story")
  }

  const handleContinue = () => {
    if (currentMoment < storyMoments.length - 1) {
      setCurrentMoment((prev) => prev + 1)
    } else {
      setStage("timed-pre-question")
    }
  }

  const handlePreQuestionComplete = () => {
    setStage("timed-final-buildup")
  }

  const handleFinalBuildupComplete = () => {
    setStage("story-reflection")
  }

  const handleStoryReflectionComplete = () => {
    setStage("ready-check")
  }

  const handleReadyYes = () => {
    setStage("question")
  }

  const handleAnswer = (answer?: "sim" | "nao") => {
    if (answer) setFinalAnswer(answer)
    setStage("finale")
  }

  return (
    <main className="h-screen h-[100dvh] bg-background overflow-hidden w-full">
      <AutoPlayAudio play={keepPlayingLofy} volume={0.65} />
      <AnimatePresence mode="wait">
        {stage === "intro" && (
          <Intro key="intro" onStart={handleStart} />
        )}
        
        {stage === "confirmation" && (
          <ConfirmationScreen
            key="confirmation"
            question="Você é a Maria Fernanda?"
            subtitle="Antes de começar, confirme:"
            onYes={handleConfirmYes}
            onNo={handleConfirmNo}
          />
        )}

        {stage === "photo-confirmation" && (
          <ConfirmationScreen
            key="photo-confirmation"
            question="Tem certeza?"
            subtitle="Olhe bem pra isso:"
            imageUrl="/mafe-image-zoada.png"
            onYes={handlePhotoConfirmYes}
            onNo={handlePhotoConfirmNo}
          />
        )}

        {stage === "timed-intro" && (
          <TimedScreen
            key="timed-intro"
            messages={introMessages}
            onComplete={handleTimedIntroComplete}
            backgroundColor="dark"
            textColor="light"
          />
        )}

        {stage === "timed-reflection" && (
          <TimedScreen
            key="timed-reflection"
            messages={reflectionMessages}
            onComplete={handleTimedReflectionComplete}
            backgroundColor="dark"
            textColor="light"
          />
        )}

        {stage === "story-intro" && (
          <ConfirmationScreen
            key="story-intro"
            question="E eu quero te mostrar isso."
            subtitle="Como você mudou minha vida..."
            onYes={handleStoryIntroStart}
            singleButton={true}
            buttonText="Continuar"
          />
        )}

        {stage === "story" && (
          <StorySlide
            key={`story-${currentMoment}`}
            moment={storyMoments[currentMoment]}
            currentIndex={currentMoment}
            totalMoments={storyMoments.length}
            onContinue={handleContinue}
          />
        )}

        {stage === "timed-pre-question" && (
          <TimedScreen
            key="timed-pre-question"
            messages={preQuestionMessages}
            onComplete={handlePreQuestionComplete}
            backgroundColor="dark"
            textColor="light"
          />
        )}

        {stage === "timed-final-buildup" && (
          <TimedScreen
            key="timed-final-buildup"
            messages={finalBuildupMessages}
            onComplete={handleFinalBuildupComplete}
            backgroundColor="dark"
            textColor="muted"
          />
        )}

        {stage === "story-reflection" && (
          <TimedScreen
            key="story-reflection"
            messages={storyReflectionMessages}
            onComplete={handleStoryReflectionComplete}
            backgroundColor="dark"
            textColor="light"
          />
        )}

        {stage === "ready-check" && (
          <ConfirmationScreen
            key="ready-check"
            question="Quando estiver pronta, é só apertar o botão."
            subtitle="Você está pronta?"
            onYes={handleReadyYes}
            singleButton={true}
            buttonText="Estou pronta"
          />
        )}

        {/* Play lofy from the timed-intro stage until the question stage (component mounted once above) */}

        

        {stage === "question" && (
          <FinalQuestion key="question" onAnswer={handleAnswer} />
        )}
        
        {stage === "finale" && (
          <FireworksScene key="finale" />
        )}
      </AnimatePresence>
    </main>
  )
}
