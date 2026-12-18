export default function SectionTitle({ children, align = 'center' }) {
  return (
    <h2 className={`text-3xl md:text-5xl font-bold mb-8 md:mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {children}
    </h2>
  )
}