import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Conditions générales',
  description: 'Conditions générales de vente et d\'utilisation de Issa Débarras Sàrl.',
}

export default function CGU() {
  return (
    <>
      <Header />
      <main id="contenu" className="min-h-screen bg-gray-50 py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Conditions générales</h1>
          <div className="space-y-8 text-gray-700">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Objet</h2>
              <p>Les présentes conditions régissent l'utilisation du site Issa Débarras et les prestations de débarras et de nettoyage proposées par Issa Débarras Sàrl dans la région de Fribourg et de Suisse romande.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Devis</h2>
              <p>Toute demande via le formulaire fait l'objet d'un devis gratuit, envoyé dans les 24 heures ouvrables. Le devis est établi sur la base des photos et informations transmises. Aucun prix fixe n'est affiché sur le site: le tarif dépend du temps d'intervention, du volume ou du poids des objets.</p>
              <p className="mt-3">Le devis est une offre. La prestation est confirmée après acceptation écrite (email ou téléphone) de la part du client.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Prestations et suppléments</h2>
              <p>Le nettoyage de la zone d'intervention est inclus. Le démontage de meubles et la réévaluation d'objets peuvent faire l'objet de frais supplémentaires, communiqués dans le devis.</p>
              <p className="mt-3">Certains objets ne sont pas acceptés (par exemple: matières dangereuses, produits chimiques, amiante). Les objets de plus de 3 m ou de plus de 100 kg doivent être signalés avant l'intervention.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Tri et valorisation</h2>
              <p>Issa Débarras trie les objets. Ce qui peut être donné ou vendu est valorisé. Le reste est acheminé vers les filières de recyclage ou, en dernier recours, vers une déchetterie autorisée.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Paiement</h2>
              <p>Le paiement s'effectue par virement bancaire sur le compte indiqué sur la facture, dans le délai qui y figure. La référence du devis doit être mentionnée.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Annulation</h2>
              <p>Toute annulation doit être annoncée au minimum 24 heures avant l'intervention. Une annulation tardive peut entraîner des frais de déplacement.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Responsabilité</h2>
              <p>Issa Débarras Sàrl s'engage à exécuter les prestations avec soin. Le client est tenu de signaler avant l'intervention les objets de valeur ou fragiles. Issa Débarras Sàrl ne peut être tenue responsable des dommages liés à des objets non signalés ou à des informations inexactes transmises.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Données personnelles</h2>
              <p>Le traitement des données personnelles est décrit dans la <a href="/privacy" className="text-green-700 underline font-semibold">politique de confidentialité</a>.</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Droit applicable et for</h2>
              <p>Le droit suisse est applicable. Le for est à Fribourg, sous réserve des dispositions impératives.</p>
            </section>
            <p className="text-sm text-gray-500">Dernière mise à jour: décembre 2026</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
