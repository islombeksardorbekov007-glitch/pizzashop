export default function About({ title, paragraphs }) {
  return (
    <section id="aboutus" className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h2 className="text-3xl md:text-5xl font-bold mb-6">{title}</h2>
        {paragraphs.map((p, i) => (
          <p key={i} className="text-white/70 mb-4">{p}</p>
        ))}
      </div>
      <div className="aspect-square max-w-md mx-auto w-full rounded-3xl bg-gradient-to-br from-orange-900 to-card grid place-items-center text-[10rem] md:text-[12rem]">
        🍕
      </div>
    </section>
  )
}