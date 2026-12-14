import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { FaWhatsapp } from 'react-icons/fa'
import Section from './Section'
import { site } from '../data/content'

const empty = { name: '', email: '', company: '', subject: '', message: '' }
const fields = [
  { id: 'name', label: 'Full Name', type: 'text', auto: 'name' },
  { id: 'email', label: 'Email Address', type: 'email', auto: 'email' },
  { id: 'company', label: 'Company Name', type: 'text', auto: 'organization' },
  { id: 'subject', label: 'Subject', type: 'text' },
]

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', text: '' })
  const [sending, setSending] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const validate = () => {
    const er = {}
    fields.concat({ id: 'message', label: 'Message' }).forEach((f) => { if (!form[f.id].trim()) er[f.id] = `${f.label} is required.` })
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Enter a valid email address.'
    return er
  }

  const submit = async (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) { setStatus({ type: 'error', text: 'Please fix the highlighted fields.' }); return }

    // 1) Open WhatsApp right away (inside the click, so browsers don't block it)
    const text =
      `Hello Shahidar,\n\nName: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nSubject: ${form.subject}\n\nMessage:\n${form.message}`
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')

    // 2) Send email notification with EmailJS
    const { VITE_EMAILJS_SERVICE_ID: s, VITE_EMAILJS_TEMPLATE_ID: t, VITE_EMAILJS_PUBLIC_KEY: k } = import.meta.env
    if (!s || !t || !k) {
      setStatus({ type: 'error', text: 'WhatsApp opened, but the email could not be sent because EmailJS is not configured.' })
      return
    }
    setSending(true)
    try {
      await emailjs.send(s, t, {
        from_name: form.name, from_email: form.email, company: form.company, subject: form.subject, message: form.message,
        reply_to: form.email,
      }, { publicKey: k })
      setStatus({ type: 'success', text: 'Thank you. Your message was emailed and WhatsApp has been opened.' })
      setForm(empty)
    } catch {
      setStatus({ type: 'error', text: 'WhatsApp opened, but the email failed to send. Please try again or message on WhatsApp.' })
    } finally { setSending(false) }
  }

  const input = (id) => `mt-1 w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-denim ${errors[id] ? 'border-red-500' : 'border-denim/20'}`

  return (
    <Section id="contact" title="Contact" intro="Tell me about your denim project. Your message goes to my email and opens in WhatsApp.">
      <div className="grid gap-10 lg:grid-cols-3">
        <form onSubmit={submit} noValidate className="space-y-4 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="text-sm font-semibold text-denim">{f.label} *</label>
                <input id={f.id} type={f.type} autoComplete={f.auto} value={form[f.id]} onChange={set(f.id)} aria-invalid={!!errors[f.id]} className={input(f.id)} />
                {errors[f.id] && <p className="mt-1 text-sm text-red-600">{errors[f.id]}</p>}
              </div>
            ))}
          </div>
          <div>
            <label htmlFor="message" className="text-sm font-semibold text-denim">Message *</label>
            <textarea id="message" rows={5} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} className={input('message')} />
            {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
          </div>
          <button type="submit" disabled={sending} className="rounded-full bg-denim px-8 py-3 font-semibold text-white transition hover:bg-charcoal disabled:opacity-60">
            {sending ? 'SENDING...' : 'SEND MESSAGE'}
          </button>
          <p role="status" aria-live="polite" className={`text-sm ${status.type === 'success' ? 'text-green-700' : 'text-red-600'}`}>{status.text}</p>
        </form>
        <aside className="twill h-fit rounded-2xl p-6 text-white">
          <h3 className="text-xl font-bold">Prefer to chat?</h3>
          <p className="mt-2 text-white/80">Message directly on WhatsApp.</p>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-denim">
            <FaWhatsapp size={20} aria-hidden /> {site.whatsappDisplay}
          </a>
        </aside>
      </div>
    </Section>
  )
}
