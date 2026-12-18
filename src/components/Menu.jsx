import { useState } from 'react'
import PizzaCard from './PizzaCard'
import SectionTitle from './SectionTitle'

export default function Menu({ filters, items }) {
  const [active, setActive] = useState(filters[0])
  const shown = active === filters[0] ? items : items.filter((p) => p.type === active)
  return (
    <section id="menu" className="mx-auto max-w-6xl px-4 py-12">
      <SectionTitle>Menu</SectionTitle>
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`rounded-full px-4 py-2 text-sm cursor-pointer transition ${
              active === f ? 'bg-gradient-to-r from-brand to-brand2' : 'bg-card hover:bg-white/10'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {shown.map((p) => (
          <PizzaCard key={p.id} {...p} />
        ))}
      </div>
    </section>
  )
}