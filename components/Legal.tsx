'use client'

export default function Legal() {
  return (
    <div className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Mentions légales</h1>

        <div className="space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Entreprise</h2>
            <p><strong>Raison sociale:</strong> Issa Débarras Sàrl</p>
            <p><strong>Localisation:</strong> Fribourg, Suisse</p>
            <p><strong>Email:</strong> contact.issadebarras@gmail.com</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Responsabilité</h2>
            <p>Les informations publiées sur ce site sont fournies à titre informatif. Issa Débarras Sàrl s'efforce d'assurer l'exactitude des contenus mais ne garantit pas l'absence d'erreurs.</p>
            <p>Issa Débarras Sàrl décline toute responsabilité en cas de dommages directs ou indirects résultant de l'utilisation du site.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Propriété intellectuelle</h2>
            <p>Le contenu, les images et le design de ce site sont protégés par les droits d'auteur. Toute reproduction est interdite sans autorisation écrite.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Modification des conditions</h2>
            <p>Issa Débarras Sàrl se réserve le droit de modifier ces mentions légales à tout moment. Les modifications entrent en vigueur dès leur publication.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Droit applicable</h2>
            <p>Ces conditions sont régies par la loi suisse. Les litiges seront soumis aux tribunaux compétents du canton de Fribourg.</p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <a href="/" className="text-green-700 hover:text-green-700 font-semibold">← Retour à l'accueil</a>
        </div>
      </div>
    </div>
  )
}
