import PizzaCard from './PizzaCard'

export default function Popular({ items }) {
  return (
    <section id="popular" className="bg-gradient-to-b from-orange-950/60 to-transparent py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-2xl md:text-4xl font-bold tracking-wide mb-10">MOST POPULAR PIZZA</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((p) => (
            <PizzaCard key={p.id} {...p} emoji="🍕" compact />
          ))}
        </div>
      </div>
    </section>
  )
}