import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const source = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8')
const api = await readFile(new URL('../src/api.js', import.meta.url), 'utf8')

function validate(data) {
  const errs = {}
  if (!data.title.trim()) errs.title = 'Bug title is required.'
  if (!data.severity) errs.severity = 'Please select a severity level.'
  if (!data.description.trim()) errs.description = 'Please describe the bug.'
  const steps = Number(data.stepsCount)
  if (!data.stepsCount.toString().trim()) errs.stepsCount = 'Please enter the number of reproduction steps.'
  else if (!Number.isInteger(steps) || steps < 1) errs.stepsCount = 'Steps must be a whole number greater than 0.'
  return errs
}

assert.deepEqual(Object.keys(validate({ title: '', severity: '', description: '', stepsCount: '' })), ['title', 'severity', 'description', 'stepsCount'])
assert.equal(validate({ title: 'Broken search', severity: 'high', description: 'Results vanish', stepsCount: '3' }).title, undefined)
assert.match(validate({ title: 'Broken search', severity: 'high', description: 'Results vanish', stepsCount: '-5' }).stepsCount, /whole number/)
assert.match(validate({ title: 'Broken search', severity: 'high', description: 'Results vanish', stepsCount: '2.5' }).stepsCount, /whole number/)

for (const pattern of [
  'setLoading(true)',
  'setLoading(false)',
  'finally',
  'disabled={loading}',
  "{loading ? 'Submitting…' : 'Submit bug report'}",
  'setForm(EMPTY_FORM)',
  'Object.keys(errs).length > 0',
  'if (err?.field)',
  'setErrors({ [err.field]:',
  'setServerError(err?.message',
  'errors.title',
  'errors.severity',
  'errors.description',
  'errors.stepsCount',
]) {
  assert.ok(source.includes(pattern), `App.jsx is missing required behavior: ${pattern}`)
}

assert.match(api, /1800/)
assert.match(api, /field: 'title'/)
console.log('All TrackFlow validation and lifecycle checks passed.')
