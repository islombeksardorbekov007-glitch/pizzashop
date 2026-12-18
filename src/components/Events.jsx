import EventCard from './EventCard'

export default function Events({ items }) {
  return (
    <section id="events" className="mx-auto max-w-6xl px-4 py-12">
      <div className="text-right mb-8">
        <h2 className="text-3xl md:text-5xl font-bold">Events</h2>
        <p className="text-sm text-white/60 mt-2 ml-auto max-w-xs">
          There are days for celebrations and special offers. Join us to enjoy every moment.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((e) => (
          <EventCard key={e.id} {...e} />
        ))}
      </div>
    </section>
  )
}