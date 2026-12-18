export default function Button({ children, variant = 'primary', className = '', ...rest }) {
  const styles = {
    primary: 'bg-gradient-to-r from-brand to-brand2 text-white hover:brightness-110',
    outline: 'border border-white/30 text-white hover:bg-white/10',
  }
  return (
    <button
      className={`rounded-full px-5 py-2 text-sm font-semibold transition cursor-pointer ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}