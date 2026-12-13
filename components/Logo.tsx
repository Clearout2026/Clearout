export default function Logo({ className = 'h-9 w-auto' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" role="img" aria-label="Logo Issa Débarras" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="5" width="28" height="19" rx="5" fill="#15803d" />
      <path d="M31 12.5h6.2c1.2 0 2.3.5 3 1.4l4.3 5.2c.5.6.8 1.3.8 2.1V24.5a1.5 1.5 0 0 1-1.5 1.5H31z" fill="#0f766e" />
      <path d="M34.5 14.5h3.6c.6 0 1.1.2 1.5.7l2.6 3.3H34.5z" fill="#fff" />
      <circle cx="11" cy="25" r="4.2" fill="#14532d" stroke="#fff" strokeWidth="1.6" />
      <circle cx="38" cy="25" r="4.2" fill="#14532d" stroke="#fff" strokeWidth="1.6" />
    </svg>
  )
}
