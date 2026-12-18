import { useState } from 'react'
import Button from './Button'

export default function Header({ links }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-bg/90 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">
        <a href="#" className="text-xl font-bold">pizza<span className="text-brand">shop</span></a>
        <nav className="hidden md:flex gap-8 text-sm">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(' ', '')}`} className="hover:text-brand transition">{l}</a>
          ))}
        </nav>
        <Button className="hidden md:block">Order now</Button>
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? '✕' : '☰'}
        </button>
      </div>
      {open && (
        <nav className="md:hidden flex flex-col gap-4 px-4 pb-4">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(' ', '')}`} onClick={() => setOpen(false)}>{l}</a>
          ))}
          <Button>Order now</Button>
        </nav>
      )}
    </header>
  )
}