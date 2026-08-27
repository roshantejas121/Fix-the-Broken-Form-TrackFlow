import { useState } from 'react'
import { submitBugReport } from './api.js'

export const EMPTY_FORM = {
  title: '',
  severity: '',
  description: '',
  stepsCount: '',
}

export function validate(data) {
  const errs = {}

  if (!data.title.trim()) {
    errs.title = 'Bug title is required.'
  }

  if (!data.severity) {
    errs.severity = 'Please select a severity level.'
  }

  if (!data.description.trim()) {
    errs.description = 'Please describe the bug.'
  }

  const steps = Number(data.stepsCount)
  if (!data.stepsCount.toString().trim()) {
    errs.stepsCount = 'Please enter the number of reproduction steps.'
  } else if (!Number.isInteger(steps) || steps < 1) {
    errs.stepsCount = 'Steps must be a whole number greater than 0.'
  }

  return errs
}

function FieldMessage({ id, children }) {
  return (
    <span id={id} className="field-message" role="alert">
      <span aria-hidden="true">!</span> {children}
    </span>
  )
}

export default function App() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [successId, setSuccessId] = useState('')
  const [serverError, setServerError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setSuccessId('')
    setServerError('')
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSuccessId('')
    setServerError('')

    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setErrors({})
    setLoading(true)

    try {
      const result = await submitBugReport(form)
      setSuccessId(result.id)
      setForm(EMPTY_FORM)
    } catch (err) {
      if (err?.field) {
        setErrors({ [err.field]: err.message || 'This field could not be accepted.' })
      } else {
        setServerError(err?.message || 'Something went wrong. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="app-shell">
      <section className="hero" aria-labelledby="page-title">
        <div className="brand-row">
          <div className="brand-mark" aria-hidden="true">TF</div>
          <span className="eyebrow">TRACKFLOW INC. · INTERNAL TOOLING</span>
        </div>
        <h1 id="page-title">Report a bug</h1>
        <p className="hero-copy">
          Capture the details your team needs to reproduce, prioritise, and fix issues before the next sprint.
        </p>
      </section>

      <section className="form-card" aria-label="Bug report form">
        <div className="card-heading">
          <div>
            <p className="section-kicker">NEW BUG REPORT</p>
            <h2>Tell us what happened</h2>
          </div>
          <span className="required-note">* Required</span>
        </div>

        {successId && (
          <div className="notice notice-success" role="status">
            <span className="notice-icon" aria-hidden="true">✓</span>
            <div>
              <strong>Bug report submitted</strong>
              <span>Your report {successId} is ready for triage.</span>
            </div>
          </div>
        )}

        {serverError && (
          <div className="notice notice-error" role="alert">
            <span className="notice-icon" aria-hidden="true">!</span>
            <div>
              <strong>We could not submit your report</strong>
              <span>{serverError}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="title">Bug title <span aria-hidden="true">*</span></label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Search results disappear after filtering"
              className={errors.title ? 'has-error' : ''}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'title-error' : undefined}
            />
            {errors.title && <FieldMessage id="title-error">{errors.title}</FieldMessage>}
          </div>

          <div className="two-column">
            <div className="field-group">
              <label htmlFor="severity">Severity <span aria-hidden="true">*</span></label>
              <select
                id="severity"
                name="severity"
                value={form.severity}
                onChange={handleChange}
                className={errors.severity ? 'has-error' : ''}
                aria-invalid={Boolean(errors.severity)}
                aria-describedby={errors.severity ? 'severity-error' : undefined}
              >
                <option value="">Select severity</option>
                <option value="low">Low · Cosmetic or minor</option>
                <option value="medium">Medium · Workaround available</option>
                <option value="high">High · Blocks key workflow</option>
                <option value="critical">Critical · Production outage</option>
              </select>
              {errors.severity && <FieldMessage id="severity-error">{errors.severity}</FieldMessage>}
            </div>

            <div className="field-group">
              <label htmlFor="stepsCount">Reproduction steps <span aria-hidden="true">*</span></label>
              <input
                id="stepsCount"
                name="stepsCount"
                type="number"
                min="1"
                step="1"
                value={form.stepsCount}
                onChange={handleChange}
                placeholder="e.g. 4"
                className={errors.stepsCount ? 'has-error' : ''}
                aria-invalid={Boolean(errors.stepsCount)}
                aria-describedby={errors.stepsCount ? 'stepsCount-error' : undefined}
              />
              {errors.stepsCount && <FieldMessage id="stepsCount-error">{errors.stepsCount}</FieldMessage>}
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="description">Description <span aria-hidden="true">*</span></label>
            <textarea
              id="description"
              name="description"
              rows="6"
              value={form.description}
              onChange={handleChange}
              placeholder="What did you expect to happen, and what happened instead?"
              className={errors.description ? 'has-error' : ''}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={errors.description ? 'description-error' : undefined}
            />
            {errors.description && <FieldMessage id="description-error">{errors.description}</FieldMessage>}
          </div>

          <div className="form-footer">
            <p className="privacy-note"><span aria-hidden="true">↗</span> Your report will be visible to the engineering team.</p>
            <button type="submit" disabled={loading}>
              {loading ? 'Submitting…' : 'Submit bug report'}
              <span aria-hidden="true">{loading ? '◌' : '→'}</span>
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}
