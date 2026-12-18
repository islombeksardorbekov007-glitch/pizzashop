import Button from './Button'

export default function EventCard({ title, icon }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl bg-card p-6 border border-white/5 hover:border-brand/50 transition">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-bold uppercase tracking-wide">{title}</h3>
        <span className="text-4xl">{icon}</span>
      </div>
      <div className="mt-6">
        <Button>More</Button>
      </div>
    </article>
  )
}
