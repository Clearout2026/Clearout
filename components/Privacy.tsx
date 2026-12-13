'use client'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Politique de confidentialité</h1>

        <div className="space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Collecte de données</h2>
            <p>Issa Débarras collecte les données suivantes via le formulaire de devis:</p>
            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li>Nom complet</li>
              <li>Adresse email</li>
              <li>Numéro de téléphone</li>
              <li>Type de service demandé</li>
              <li>Description du projet</li>
              <li>Photos jointes (optionnel)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Utilisation des données</h2>
            <p>Vos données sont utilisées uniquement pour:</p>
            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li>Traiter votre demande de devis</li>
              <li>Vous contacter pour confirmer les détails</li>
              <li>Préparer votre intervention</li>
              <li>Vous envoyer une facture</li>
            </ul>
            <p className="mt-3"><strong>Nous ne vendons jamais vos données.</strong></p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Sécurité des données</h2>
            <p>Vos données sont transmises via Formspree (plateforme sécurisée) et stockées de manière sécurisée. Nous appliquons les mesures de protection standard du secteur.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Conservation des données</h2>
            <p>Vos données sont conservées aussi longtemps que nécessaire pour traiter votre demande et vous facturer. Après 2 ans, vos données sont supprimées.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Vos droits</h2>
            <p>Conformément au RGPD et aux lois suisses, vous avez le droit de:</p>
            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li>Accéder à vos données</li>
              <li>Rectifier vos données</li>
              <li>Demander la suppression de vos données</li>
              <li>Obtenir une copie de vos données</li>
            </ul>
            <p className="mt-3">Contactez <strong>contact.issadebarras@gmail.com</strong> pour exercer ces droits.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Cookies</h2>
            <p>Le site n'utilise aucun cookie tant que vous ne l'autorisez pas. Si vous acceptez le bandeau, un outil de mesure d'audience anonyme (adresse IP anonymisée) est activé. Vous pouvez refuser à tout moment en effaçant les données de votre navigateur pour ce site.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Contact</h2>
            <p>Pour toute question sur vos données, écrivez à: <strong>contact.issadebarras@gmail.com</strong></p>
          </section>

          <p className="text-sm text-gray-500 mt-8">Dernière mise à jour: décembre 2026</p>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <a href="/" className="text-green-700 hover:text-green-700 font-semibold">← Retour à l'accueil</a>
        </div>
      </div>
    </div>
  )
}
