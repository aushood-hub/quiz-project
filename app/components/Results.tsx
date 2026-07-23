'use client'

import { useEffect, useState } from 'react'
import { PersonalityKey, PERSONALITIES } from './QuizApp'

interface Props {
  scores: Record<PersonalityKey, number>
  onRetake: () => void
}

export default function Results({ scores, onRetake }: Props) {
  const [visible, setVisible] = useState(false)
  const [barsReady, setBarsReady] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 50)
    const t2 = setTimeout(() => setBarsReady(true), 400)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const total = Object.values(scores).reduce((a, b) => a + b, 0)

  const ranked = (Object.keys(scores) as PersonalityKey[])
    .map((key) => ({
      key,
      count: scores[key],
      pct: total > 0 ? Math.round((scores[key] / total) * 100) : 0,
      ...PERSONALITIES[key],
    }))
    .sort((a, b) => b.pct - a.pct)

  const top = ranked[0]

  return (
    <div
      className="bg-white rounded-2xl shadow-md w-full max-w-lg overflow-hidden transition-all duration-500"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
      }}
    >
      {/* Full progress bar */}
      <div className="h-1 bg-amber-500" />

      <div className="p-8">
        {/* Header fades in first */}
        <div
          className="transition-all duration-500"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(8px)' }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-1">Your result</p>
          <h2 className="text-2xl font-bold text-stone-800 mb-1">You're a {top.name}</h2>
          <p className="text-amber-600 font-medium mb-6">Your coffee: {top.coffee}</p>
        </div>

        {/* Bars animate in staggered */}
        <div className="flex flex-col gap-4 mb-8">
          {ranked.map((r, i) => (
            <div
              key={r.key}
              className="transition-all duration-500"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(12px)',
                transitionDelay: `${i * 80 + 150}ms`,
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <div>
                  <span className={`text-sm font-semibold ${i === 0 ? 'text-stone-800' : 'text-stone-500'}`}>
                    {r.name}
                  </span>
                  <span className="text-xs text-stone-400 ml-2">— {r.coffee}</span>
                </div>
                <span className={`text-sm font-bold ${i === 0 ? 'text-amber-600' : 'text-stone-400'}`}>
                  {r.pct}%
                </span>
              </div>
              <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                <div
                  className={`h-2 rounded-full transition-all duration-700 ease-out ${i === 0 ? 'bg-amber-500' : 'bg-stone-300'}`}
                  style={{
                    width: barsReady ? `${r.pct}%` : '0%',
                    transitionDelay: `${i * 100}ms`,
                  }}
                />
              </div>
              {i === 0 && (
                <p className="text-xs text-stone-400 italic mt-1">{r.tagline}</p>
              )}
            </div>
          ))}
        </div>

        <div
          className="transition-all duration-500"
          style={{
            opacity: visible ? 1 : 0,
            transitionDelay: '600ms',
          }}
        >
          <button
            onClick={onRetake}
            className="w-full py-3 rounded-xl border border-stone-200 text-stone-500 text-sm font-medium hover:border-stone-400 hover:text-stone-700 transition-colors"
          >
            Take it again
          </button>
        </div>
      </div>
    </div>
  )
}
