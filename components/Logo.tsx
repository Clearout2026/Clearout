export default function Logo({ className = 'h-9 w-auto' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" role="img" aria-label="Logo Issa Débarras" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="6" width="28" height="18" rx="2" fill="#15803d" />
      <path d="M31 12h7.5l5.5 7v5H31z" fill="#0f766e" />
      <path d="M34 14.5h4.2l3.2 4H34z" fill="#fff" />
      <circle cx="12" cy="25" r="4" fill="#14532d" stroke="#fff" strokeWidth="1.5" />
      <circle cx="38" cy="25" r="4" fill="#14532d" stroke="#fff" strokeWidth="1.5" />
    </svg>
  )
}
