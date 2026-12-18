import Header from './components/Header'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Popular from './components/Popular'
import Events from './components/Events'
import About from './components/About'
import Footer from './components/Footer'
import { navLinks, filters, pizzas, popular, events, footerCols } from './data'

export default function App() {
  return (
    <>
      <Header links={navLinks} />
      <main>
        <Hero
          title="The Fastest Pizza"
          accent="Delivery"
          text="We will deliver any pizza to your hands in 30 minutes. If late, pizza is free!"
        />
        <Menu filters={filters} items={pizzas} />
        <Popular items={popular} />
        <Events items={events} />
        <About
          title="About us"
          paragraphs={[
            'A pizza is a type of pizza. We serve several styles: Neapolitan, Thin, Sicilian and more, baked fresh every day.',
            'Our mission is simple: great pizza, fast delivery, and happy customers.',
          ]}
        />
      </main>
      <Footer columns={footerCols} />
    </>
  )
}