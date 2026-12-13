export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-green-700 via-green-600 to-teal-700 py-20 md:py-24 px-6 text-center text-white">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Débarras & Nettoyage à Fribourg
        </h1>
        <p className="text-lg md:text-xl mb-3 max-w-2xl mx-auto">
          Récupérez votre espace en quelques heures. <strong>Nettoyage inclus!</strong>
        </p>
        <p className="text-base md:text-lg mb-10 max-w-2xl mx-auto font-semibold">
          ♻️ Tri, réutilisation et recyclage responsable
        </p>
        <div className="flex justify-center mb-10">
          <a href="#quote" className="bg-white text-green-800 px-8 py-3 rounded-xl font-bold hover:bg-green-50 shadow-lg">
            Demander mon devis gratuit
          </a>
        </div>
        <p className="text-base">
          <span className="text-yellow-300" aria-hidden="true">★★★★★</span>{' '}
          <span className="font-semibold">4.8/5</span> basé sur 10 avis
        </p>
      </div>
    </section>
  )
}
