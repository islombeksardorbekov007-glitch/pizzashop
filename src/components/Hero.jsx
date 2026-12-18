import Button from './Button'

export default function Hero({ title, accent, text }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:py-20 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
          {title} <span className="text-brand">{accent}</span>
        </h1>
        <p className="mt-4 text-white/70 max-w-md">{text}</p>
        <div className="mt-6 flex gap-3">
          <Button>Reorder</Button>
          <Button variant="outline">More info</Button>
        </div>
      </div>
      <div className="relative mx-auto w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-3xl bg-gradient-to-br from-brand to-orange-700 grid place-items-center shadow-2xl shadow-brand/20">
        <span className="text-[9rem] sm:text-[11rem] lg:text-[13rem] leading-none">🍕</span>
        <span className="absolute -bottom-4 -left-4 text-5xl">🍟</span>
        <span className="absolute -top-4 -right-4 text-5xl">🍅</span>
      </div>
    </section>
  )
}