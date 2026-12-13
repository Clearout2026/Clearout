import Logo from './Logo'

export default function Header() {
  return (
    <header className="bg-white border-b-4 border-green-700 sticky top-0 z-40 shadow-md">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4 flex justify-between items-center gap-4">
        <a href="/" className="flex items-center gap-2 text-2xl font-bold text-green-700"><Logo className="h-8 w-auto" /> Issa Débarras</a>
        <nav aria-label="Navigation principale" className="flex gap-4 md:gap-8 items-center text-sm md:text-base">
          <a href="#services" className="text-gray-900 hover:text-green-700 font-semibold hidden sm:inline">Services</a>
          <a href="#faq" className="text-gray-900 hover:text-green-700 font-semibold hidden sm:inline">FAQ</a>
          <a href="#quote" className="bg-green-700 text-white px-4 md:px-5 py-2 rounded-lg font-bold hover:bg-green-800 shadow-md">
            Devis gratuit
          </a>
        </nav>
      </div>
    </header>
  )
}
