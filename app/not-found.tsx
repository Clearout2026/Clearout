import Link from 'next/link'

export default function NotFound() {
  return (
    <main id="contenu" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-700 to-teal-700 text-white px-6 text-center">
      <div>
        <p className="text-7xl font-bold mb-4">404</p>
        <h1 className="text-3xl font-bold mb-4">Cette page n'existe pas</h1>
        <p className="text-lg mb-8">Le lien est peut-être cassé ou la page a été déplacée.</p>
        <Link href="/" className="bg-white text-green-700 px-8 py-3 rounded-xl font-bold hover:bg-green-50">
          Retour à l'accueil
        </Link>
      </div>
    </main>
  )
}
