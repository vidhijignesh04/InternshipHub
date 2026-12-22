import { useState } from 'react'
import { toast } from 'react-hot-toast'
import api from '../services/api.js'

const initialForm = {
  studentName: '',
  studentEmail: '',
  resumeUrl: '',
  coverLetter: '',
}

function ApplicationForm({ internshipId }) {
  const [form, setForm] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setErrorMessage('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')

    try {
      await api.post('/applications', {
        ...form,
        internship: internshipId,
      })
      setSubmitted(true)
      setForm(initialForm)
      toast.success('Your application was submitted.')
    } catch (error) {
      const message = error.response?.data?.message || 'We could not submit your application. Please try again.'
      setErrorMessage(message)
      toast.error(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div aria-live="polite" className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <h3 className="text-sm font-semibold text-emerald-900">Application received</h3>
        <p className="mt-1 text-xs leading-5 text-emerald-800">
          Thanks for applying. Your details were saved successfully.
        </p>
        <button
          className="mt-3 text-xs font-semibold text-emerald-900 underline underline-offset-2"
          onClick={() => setSubmitted(false)}
          type="button"
        >
          Submit another application
        </button>
      </div>
    )
  }

  return (
    <form className="mt-6 border-t border-line pt-5" onSubmit={handleSubmit}>
      <h3 className="text-base font-bold text-ink">Apply for this internship</h3>
      <p className="mt-1 text-xs leading-5 text-muted">
        Share your details and a link to your resume.
      </p>

      <div className="mt-4 space-y-3">
        <label className="block text-xs font-medium text-ink">
          Full name
          <input
            autoComplete="name"
            className="mt-1.5 min-h-11 w-full rounded-lg border border-line px-3 text-sm font-normal outline-none transition focus:border-brand focus:ring-2 focus:ring-indigo-100"
            maxLength="120"
            minLength="2"
            name="studentName"
            onChange={updateField}
            required
            value={form.studentName}
          />
        </label>

        <label className="block text-xs font-medium text-ink">
          Email address
          <input
            autoComplete="email"
            className="mt-1.5 min-h-11 w-full rounded-lg border border-line px-3 text-sm font-normal outline-none transition focus:border-brand focus:ring-2 focus:ring-indigo-100"
            maxLength="254"
            name="studentEmail"
            onChange={updateField}
            required
            type="email"
            value={form.studentEmail}
          />
        </label>

        <label className="block text-xs font-medium text-ink">
          Resume URL
          <input
            className="mt-1.5 min-h-11 w-full rounded-lg border border-line px-3 text-sm font-normal outline-none transition focus:border-brand focus:ring-2 focus:ring-indigo-100"
            maxLength="2048"
            name="resumeUrl"
            onChange={updateField}
            placeholder="https://"
            required
            type="url"
            value={form.resumeUrl}
          />
        </label>

        <label className="block text-xs font-medium text-ink">
          Cover letter <span className="font-normal text-muted">(optional)</span>
          <textarea
            className="mt-1.5 min-h-24 w-full resize-y rounded-lg border border-line px-3 py-2 text-sm font-normal outline-none transition focus:border-brand focus:ring-2 focus:ring-indigo-100"
            maxLength="5000"
            name="coverLetter"
            onChange={updateField}
            value={form.coverLetter}
          />
        </label>
      </div>

      {errorMessage && (
        <p aria-live="assertive" className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-xs leading-5 text-rose-700">
          {errorMessage}
        </p>
      )}

      <button
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? 'Submitting…' : 'Submit application'}
      </button>
    </form>
  )
}

export default ApplicationForm
