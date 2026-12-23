'use client'

import { useState } from 'react'
import QuizQuestion from './QuizQuestion'
import Results from './Results'

export type PersonalityKey = 'boldAdventurer' | 'sweetEnthusiast' | 'healthNut' | 'artisanSnob'

export const PERSONALITIES: Record<PersonalityKey, { name: string; coffee: string; tagline: string }> = {
  boldAdventurer: { name: 'Bold Adventurer', coffee: 'Double Espresso', tagline: 'You live for intensity' },
  sweetEnthusiast: { name: 'Sweet Enthusiast', coffee: 'Caramel Latte', tagline: "Life's too short for bitter" },
  healthNut: { name: 'Health Nut', coffee: 'Oat Milk Americano', tagline: 'Wellness in every sip' },
  artisanSnob: { name: 'Artisan Snob', coffee: 'Pour-Over, Single Origin', tagline: 'You know what you like' },
}

export interface Option {
  icon: string
  text: string
  personality: PersonalityKey
}

export interface Question {
  text: string
  options: Option[]
}

const QUESTIONS: Question[] = [
  {
    text: "It's Friday night. What are you doing?",
    options: [
      { icon: '🧗', text: 'Trying something new — a concert, a pop-up, a spontaneous plan', personality: 'boldAdventurer' },
      { icon: '🍰', text: 'Treating yourself — nice dinner, dessert, something indulgent', personality: 'sweetEnthusiast' },
      { icon: '🧘', text: 'Early night — workout done, meal prepped, ready for tomorrow', personality: 'healthNut' },
      { icon: '📖', text: "Deep in a hobby — vinyl records, a craft project, something you've perfected", personality: 'artisanSnob' },
    ],
  },
  {
    text: 'Your ideal Saturday morning?',
    options: [
      { icon: '🏔️', text: 'Up early for a hike or outdoor adventure', personality: 'boldAdventurer' },
      { icon: '☕', text: 'Slow morning, good pastry, no rush', personality: 'sweetEnthusiast' },
      { icon: '🥑', text: 'Morning run, smoothie, and a healthy breakfast', personality: 'healthNut' },
      { icon: '🎵', text: 'Quiet, intentional — coffee ritual, music, no distractions', personality: 'artisanSnob' },
    ],
  },
  {
    text: 'How do you order at a new restaurant?',
    options: [
      { icon: '🌶️', text: 'Whatever sounds most adventurous on the menu', personality: 'boldAdventurer' },
      { icon: '🍮', text: 'Whatever sounds most delicious — probably the one with dessert built in', personality: 'sweetEnthusiast' },
      { icon: '🥗', text: "Whatever's freshest and cleanest", personality: 'healthNut' },
      { icon: '🔍', text: 'Ask the server what the chef recommends, then interrogate them about it', personality: 'artisanSnob' },
    ],
  },
  {
    text: 'Your travel style?',
    options: [
      { icon: '🗺️', text: 'Minimal planning — figure it out when you get there', personality: 'boldAdventurer' },
      { icon: '🏨', text: 'Boutique hotel, good food scene, comfort is key', personality: 'sweetEnthusiast' },
      { icon: '🚴', text: 'Active trip — hiking, cycling, or some kind of physical challenge', personality: 'healthNut' },
      { icon: '🎨', text: 'Cultural immersion — local markets, museums, off-the-beaten-path spots', personality: 'artisanSnob' },
    ],
  },
  {
    text: 'Your relationship with your phone?',
    options: [
      { icon: '📲', text: 'Always on — you like staying connected and spontaneous', personality: 'boldAdventurer' },
      { icon: '📸', text: "It's basically a food photography device", personality: 'sweetEnthusiast' },
      { icon: '⌚', text: 'Mostly for tracking workouts and sleep', personality: 'healthNut' },
      { icon: '🔕', text: "Do Not Disturb, usually. You're intentional about screen time", personality: 'artisanSnob' },
    ],
  },
  {
    text: 'Someone asks for a gift recommendation. You...',
    options: [
      { icon: '🎟️', text: 'Suggest an experience — tickets, a class, something to do', personality: 'boldAdventurer' },
      { icon: '🎁', text: "Go straight to the best chocolate/candle/treat shop you know", personality: 'sweetEnthusiast' },
      { icon: '🌿', text: 'Recommend something practical and good for them', personality: 'healthNut' },
      { icon: '🎶', text: 'Put serious thought into it — quality over quantity, always', personality: 'artisanSnob' },
    ],
  },
]

const initialScores = (): Record<PersonalityKey, number> => ({
  boldAdventurer: 0,
  sweetEnthusiast: 0,
  healthNut: 0,
  artisanSnob: 0,
})

export default function QuizApp() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [scores, setScores] = useState<Record<PersonalityKey, number>>(initialScores())
  const [showResults, setShowResults] = useState(false)

  function handleAnswer(personality: PersonalityKey) {
    const newScores = { ...scores, [personality]: scores[personality] + 1 }
    setScores(newScores)
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setShowResults(true)
    }
  }

  function handleRetake() {
    setScores(initialScores())
    setCurrentIndex(0)
    setShowResults(false)
  }

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-2">☕ Personality Quiz</p>
        <h1 className="text-3xl font-bold text-stone-800 tracking-tight">What&apos;s Your Coffee Personality?</h1>
        <p className="text-stone-400 mt-2 text-sm">Answer 6 questions to find your perfect brew</p>
      </div>

      {showResults ? (
        <Results scores={scores} onRetake={handleRetake} />
      ) : (
        <QuizQuestion
          question={QUESTIONS[currentIndex]}
          currentIndex={currentIndex}
          total={QUESTIONS.length}
          onAnswer={handleAnswer}
        />
      )}
    </main>
  )
}
