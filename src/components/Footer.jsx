export default function Footer({ columns }) {
  return (
    <footer className="border-t border-white/10 mt-12 py-10">
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
        <div className="col-span-2 md:col-span-1">
          <p className="text-xl font-bold">pizza<span className="text-brand">shop</span></p>
          <p className="text-white/60 mt-2">+998 71 123 45 67</p>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h4 className="font-semibold mb-3">{c.title}</h4>
            <ul className="space-y-2 text-white/60">
              {c.links.map((l) => (
                <li key={l}><a href="#" className="hover:text-brand">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  )
}