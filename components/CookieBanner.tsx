'use client'

import { useEffect, useState } from 'react'
import Script from 'next/script'

const KEY = 'clearout-cookie-consent'

// Affiche le bandeau seulement si un outil de mesure est configuré (NEXT_PUBLIC_GA_ID).
// Sans outil, le site ne dépose aucun cookie et il n'y a rien à consentir.
export default function CookieBanner({ gaId }: { gaId?: string }) {
  const [choice, setChoice] = useState<string | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setChoice(localStorage.getItem(KEY))
    setReady(true)
  }, [])

  if (!gaId || !ready) {
    return null
  }

  const decide = (value: 'accepted' | 'declined') => {
    localStorage.setItem(KEY, value)
    setChoice(value)
  }

  return (
    <>
      {choice === 'accepted' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}', { anonymize_ip: true });`}
          </Script>
        </>
      )}

      {choice === null && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Consentement aux cookies"
          className="fixed bottom-0 inset-x-0 z-50 bg-gray-900 text-white p-4 md:p-6 shadow-2xl"
        >
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center gap-4">
            <p className="text-sm md:flex-1">
              Nous utilisons un outil de mesure d'audience anonyme pour améliorer le site. Vous pouvez refuser sans conséquence.{' '}
              <a href="/privacy" className="underline font-semibold">En savoir plus</a>
            </p>
            <div className="flex gap-3 shrink-0">
              <button
                onClick={() => decide('declined')}
                className="px-4 py-2 rounded-lg border-2 border-white font-semibold hover:bg-white hover:text-gray-900 transition"
              >
                Refuser
              </button>
              <button
                onClick={() => decide('accepted')}
                className="px-4 py-2 rounded-lg bg-green-700 font-semibold hover:bg-green-800 transition"
              >
                Accepter
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
