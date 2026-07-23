'use client'

import { useState } from 'react'
import { PersonalityKey, Question } from './QuizApp'

interface Props {
  question: Question
  currentIndex: number
  total: number
  onAnswer: (personality: PersonalityKey) => void
}

export default function QuizQuestion({ question, currentIndex, total, onAnswer }: Props) {
  const [selected, setSelected] = useState<PersonalityKey | null>(null)

  function handleSelect(personality: PersonalityKey) {
    if (selected) return
    setSelected(personality)
    setTimeout(() => {
      setSelected(null)
      onAnswer(personality)
    }, 320)
  }

  const progressPct = Math.round(((currentIndex) / total) * 100)

  return (
    <div className="bg-white rounded-2xl shadow-md w-full max-w-lg overflow-hidden">
      {/* Progress bar */}
      <div className="h-1 bg-stone-100">
        <div
          className="h-1 bg-amber-500 transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="p-8">
        <p className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-4">
          Question {currentIndex + 1} of {total}
        </p>
        <h2 className="text-xl font-semibold text-stone-800 mb-6 leading-snug">{question.text}</h2>

        <div className="flex flex-col gap-3">
          {question.options.map((option) => {
            const isSelected = selected === option.personality
            return (
              <button
                key={option.personality}
                onClick={() => handleSelect(option.personality)}
                className={`flex items-center gap-4 w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-150 cursor-pointer
                  ${isSelected
                    ? 'border-amber-400 bg-amber-50'
                    : 'border-stone-200 bg-white hover:border-stone-400 hover:bg-stone-50'
                  }`}
              >
                <span className="text-2xl w-9 shrink-0 text-center">{option.icon}</span>
                <span className={`text-sm leading-snug ${isSelected ? 'text-stone-800 font-medium' : 'text-stone-600'}`}>
                  {option.text}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
