import { useState } from 'react'
import Button from './Button'

const sizes = ['S', 'M', 'L']

export default function PizzaCard({ name, price, desc, emoji = '🍕', compact = false }) {
  const [size, setSize] = useState('M')
  const mult = { S: 0.8, M: 1, L: 1.3 }[size]
  return (
    <article className="flex flex-col items-center text-center rounded-2xl bg-card p-4 border border-white/5 hover:border-brand/50 transition">
      <div className="grid place-items-center w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-brand/30 to-transparent text-6xl sm:text-7xl">
        {emoji}
      </div>
      <h3 className="mt-3 font-semibold">{name}</h3>
      {!compact && <p className="text-xs text-white/60 mt-1 min-h-8">{desc}</p>}
      <div className="flex gap-2 mt-3">
        {sizes.map((s) => (
          <button
            key={s}
            onClick={() => setSize(s)}
            className={`w-7 h-7 rounded-full text-xs cursor-pointer transition ${
              size === s ? 'bg-brand text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <p className="mt-3 text-lg font-bold text-brand2">{(price * mult).toFixed(2)}$</p>
      <Button className="mt-2 w-full">Add to cart</Button>
    </article>
  )
}