'use client'

import { useState } from 'react'

type FormFields = {
  name: string
  email: string
  phone: string
  address: string
  npa: string
  localite: string
  ascenseur: string
  service: string
  jour: string
  moment: string
  description: string
}

type Errors = Partial<Record<keyof FormFields | 'photos' | 'consent', string>>

const EMPTY: FormFields = { name: '', email: '', phone: '', address: '', npa: '', localite: '', ascenseur: '', service: '', jour: '', moment: '', description: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MAX_PHOTOS = 10
const MAX_PHOTO_MB = 10
const MOMENTS = ['Matin', 'Midi', 'Soir']
const ASCENSEUR = ['Oui', 'Non', 'Rez-de-chaussée']

// Date du jour au format AAAA-MM-JJ (heure locale), pour bloquer les dates passées
const todayISO = () => {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

// "2026-12-21" -> "lundi 21 décembre 2026" pour un email lisible
const formatJour = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('fr-CH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export default function QuoteForm() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [sendError, setSendError] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [formData, setFormData] = useState<FormFields>(EMPTY)
  const [files, setFiles] = useState<File[]>([])
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState('') // champ piège anti-spam: caché, doit rester vide

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || [])
    setFiles(selected)
  }

  const validate = () => {
    const next: Errors = {}
    if (!formData.name.trim()) next.name = 'Nom requis'
    if (!formData.email.trim()) next.email = 'Email requis'
    else if (!EMAIL_RE.test(formData.email.trim())) next.email = 'Adresse email invalide'
    if (!formData.phone.trim()) next.phone = 'Téléphone requis'
    else if (formData.phone.replace(/\D/g, '').length < 9) next.phone = 'Numéro de téléphone invalide'
    if (!formData.address.trim()) next.address = 'Adresse requise'
    if (!/^\d{4}$/.test(formData.npa.trim())) next.npa = '4 chiffres requis'
    if (!formData.localite.trim()) next.localite = 'Localité requise'
    if (!formData.ascenseur) next.ascenseur = 'Indiquez s\'il y a un ascenseur'
    if (!formData.service) next.service = 'Service requis'
    if (!formData.jour) next.jour = 'Choisissez un jour'
    else if (formData.jour < todayISO()) next.jour = 'Ce jour est déjà passé'
    if (!formData.moment) next.moment = 'Choisissez un moment'
    if (!formData.description.trim()) next.description = 'Description requise'
    if (files.length === 0) next.photos = 'Au moins une photo requise'
    else if (files.length > MAX_PHOTOS) next.photos = `Maximum ${MAX_PHOTOS} photos`
    else if (files.some(f => f.size > MAX_PHOTO_MB * 1024 * 1024)) next.photos = `Chaque photo doit faire moins de ${MAX_PHOTO_MB} Mo`
    if (!consent) next.consent = 'Veuillez accepter la politique de confidentialité'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSendError('')
    if (honeypot) return // bot détecté: on fait semblant que tout va bien
    if (!validate()) return

    setLoading(true)
    try {
      const body = new FormData()
      Object.entries(formData).forEach(([key, value]) =>
        body.append(key, key === 'jour' ? formatJour(value) : value)
      )
      body.append('consent', 'oui')
      files.forEach((file, index) => body.append(`photo_${index}`, file))

      const response = await fetch('https://formspree.io/f/xrpkqqep', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
      })

      if (response.ok) {
        setSuccess(true)
        setFormData(EMPTY)
        setFiles([])
        setConsent(false)
        setErrors({})
        window.scrollTo({ top: 0 })
        setTimeout(() => setSuccess(false), 8000)
      } else {
        setSendError("L'envoi a échoué. Réessayez ou écrivez-nous à contact.issadebarras@gmail.com.")
      }
    } catch {
      setSendError('Connexion impossible. Vérifiez votre réseau et réessayez.')
    } finally {
      setLoading(false)
    }
  }

  const fieldClass = (key: keyof Errors) =>
    `w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1 ${
      errors[key] ? 'border-red-600 focus:border-red-700' : 'border-gray-300 focus:border-green-700'
    }`

  const choiceClass = (key: 'moment' | 'ascenseur', value: string) =>
    `cursor-pointer text-center py-2 px-1 rounded-lg border-2 font-semibold text-sm focus-within:ring-2 focus-within:ring-green-500 focus-within:ring-offset-1 ${
      formData[key] === value
        ? 'bg-green-700 border-green-700 text-white'
        : errors[key] ? 'border-red-600 text-gray-800' : 'border-gray-300 text-gray-800 hover:border-green-700'
    }`

  const ErrorText = ({ k }: { k: keyof Errors }) =>
    errors[k] ? (
      <p id={`err-${k}`} role="alert" className="text-red-700 text-sm font-semibold mt-1">⚠️ {errors[k]}</p>
    ) : null

  return (
    <section id="quote" className="bg-gradient-to-r from-green-700 to-teal-700 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Obtenez votre devis gratuit</h2>
          <p className="text-green-50">Envoyez votre demande, recevez notre proposition dans les 24h</p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white text-gray-900 p-6 md:p-8 rounded-xl max-w-md mx-auto shadow-2xl"
        >
          {success && (
            <div role="status" className="mb-4 p-4 bg-green-100 text-green-800 rounded-lg font-semibold">
              ✓ Votre demande a été envoyée. Nous vous contacterons dans les 24h.
            </div>
          )}
          {sendError && (
            <div role="alert" className="mb-4 p-4 bg-red-100 text-red-800 rounded-lg font-semibold">
              {sendError}
            </div>
          )}

          {/* Champ piège anti-spam: invisible pour les humains */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
            <label>
              Ne pas remplir
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" value={honeypot} onChange={e => setHoneypot(e.target.value)} />
            </label>
          </div>

          <div className="mb-4">
            <label htmlFor="name" className="block mb-2 font-semibold text-gray-800">Nom complet</label>
            <input id="name" type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} className={fieldClass('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined} />
            <ErrorText k="name" />
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="block mb-2 font-semibold text-gray-800">Email</label>
            <input id="email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} className={fieldClass('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined} />
            <ErrorText k="email" />
          </div>

          <div className="mb-4">
            <label htmlFor="phone" className="block mb-2 font-semibold text-gray-800">Téléphone</label>
            <input id="phone" type="tel" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} className={fieldClass('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'err-phone' : undefined} />
            <ErrorText k="phone" />
          </div>

          <div className="mb-4">
            <label htmlFor="address" className="block mb-2 font-semibold text-gray-800">Adresse</label>
            <input id="address" type="text" name="address" autoComplete="street-address" placeholder="Rue et numéro" value={formData.address} onChange={handleChange} className={fieldClass('address')} aria-invalid={!!errors.address} aria-describedby={errors.address ? 'err-address' : undefined} />
            <ErrorText k="address" />
          </div>

          <div className="mb-4 grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="npa" className="block mb-2 font-semibold text-gray-800">NPA</label>
              <input id="npa" type="text" name="npa" inputMode="numeric" autoComplete="postal-code" maxLength={4} placeholder="1700" value={formData.npa} onChange={handleChange} className={fieldClass('npa')} aria-invalid={!!errors.npa} aria-describedby={errors.npa ? 'err-npa' : undefined} />
              <ErrorText k="npa" />
            </div>
            <div className="col-span-2">
              <label htmlFor="localite" className="block mb-2 font-semibold text-gray-800">Localité</label>
              <input id="localite" type="text" name="localite" autoComplete="address-level2" placeholder="Fribourg" value={formData.localite} onChange={handleChange} className={fieldClass('localite')} aria-invalid={!!errors.localite} aria-describedby={errors.localite ? 'err-localite' : undefined} />
              <ErrorText k="localite" />
            </div>
          </div>

          <div className="mb-4">
            <p id="ascenseur-label" className="block mb-2 font-semibold text-gray-800">Ascenseur</p>
            <div role="radiogroup" aria-labelledby="ascenseur-label" className="grid grid-cols-3 gap-2">
              {ASCENSEUR.map(a => (
                <label key={a} className={choiceClass('ascenseur', a)}>
                  <input type="radio" name="ascenseur" value={a} checked={formData.ascenseur === a} onChange={handleChange} className="sr-only" />
                  {a}
                </label>
              ))}
            </div>
            <ErrorText k="ascenseur" />
          </div>

          <div className="mb-4">
            <label htmlFor="service" className="block mb-2 font-semibold text-gray-800">Type de débarras</label>
            <select id="service" name="service" value={formData.service} onChange={handleChange} className={fieldClass('service')} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'err-service' : undefined}>
              <option value="">Sélectionnez un service...</option>
              <option value="meubles">Meubles & Encombrants</option>
              <option value="caves">Caves & Greniers</option>
              <option value="demenagement">Déménagement complet</option>
              <option value="electromenager">Électroménager</option>
              <option value="recyclables">Recyclables</option>
              <option value="entreprise">Services entreprises</option>
            </select>
            <ErrorText k="service" />
          </div>

          <fieldset className="mb-4">
            <legend className="block mb-2 font-semibold text-gray-800">Disponibilité souhaitée</legend>
            <label htmlFor="jour" className="block mb-1 text-sm text-gray-700">Jour</label>
            <input id="jour" type="date" name="jour" min={todayISO()} value={formData.jour} onChange={handleChange} className={fieldClass('jour')} aria-invalid={!!errors.jour} aria-describedby={errors.jour ? 'err-jour' : undefined} />
            <ErrorText k="jour" />
            <p id="moment-label" className="mt-3 mb-1 text-sm text-gray-700">Moment de la journée</p>
            <div role="radiogroup" aria-labelledby="moment-label" className="grid grid-cols-3 gap-2">
              {MOMENTS.map(m => (
                <label
                  key={m}
                  className={choiceClass('moment', m)}
                >
                  <input type="radio" name="moment" value={m} checked={formData.moment === m} onChange={handleChange} className="sr-only" />
                  {m}
                </label>
              ))}
            </div>
            <ErrorText k="moment" />
            <p className="text-xs text-gray-600 mt-2">Nous vous appelons ensuite pour confirmer.</p>
          </fieldset>

          <div className="mb-6">
            <label htmlFor="description" className="block mb-2 font-semibold text-gray-800">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Décrivez précisément ce que vous souhaitez débarrasser..."
              className={`${fieldClass('description')} min-h-20`}
            />
            <ErrorText k="description" />

            <label htmlFor="photos" className="block text-sm font-semibold text-gray-700 mb-2 mt-3">Joindre vos photos</label>
            <input
              id="photos"
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              className={fieldClass('photos')} aria-invalid={!!errors.photos} aria-describedby={errors.photos ? 'err-photos' : undefined}
            />
            <p className="text-xs text-gray-600 mt-1">Jusqu'à {MAX_PHOTOS} photos, {MAX_PHOTO_MB} Mo max. chacune.</p>
            <ErrorText k="photos" />
            {files.length > 0 && !errors.photos && (
              <p className="text-sm text-green-800 mt-2 font-semibold">✓ {files.length} photo(s) sélectionnée(s)</p>
            )}
          </div>

          <div className="mb-6">
            <label className="flex gap-3 items-start text-sm text-gray-800">
              <input
                type="checkbox"
                checked={consent}
                onChange={e => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-green-700"
              />
              <span>
                J'ai lu la <a href="/privacy" className="underline font-semibold text-green-800">politique de confidentialité</a> et j'accepte que mes données soient utilisées pour traiter ma demande.
              </span>
            </label>
            <ErrorText k="consent" />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 text-white py-3 rounded-lg font-bold hover:bg-green-800 disabled:opacity-60 transition"
          >
            {loading ? 'Envoi en cours...' : 'Envoyer ma demande'}
          </button>
        </form>
      </div>
    </section>
  )
}
