import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Lock, Mail, User } from 'lucide-react'
import AuthSplit from '../components/sections/AuthSplit.jsx'
import FormInput, { Checkbox } from '../components/forms/FormInput.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import DemoBadge from '../components/common/DemoBadge.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { useAuth } from '../hooks/useAuth.js'
import { PHOTOS } from '../data/images.js'
import { cn } from '../utils/helpers.js'
import { isValid, validateRegister } from '../utils/validators.js'

/** Simple password strength score (0–4) for the meter */
function passwordScore(pw) {
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++
  if (/\d/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 12) score++
  return score
}
const STRENGTH = ['Too short', 'Weak', 'Fair', 'Good', 'Strong']

export default function Register() {
  useDocumentTitle('Create account')
  const { register, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname ?? '/dashboard'

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', terms: false })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const score = passwordScore(form.password)

  if (isAuthenticated && !submitting) return <Navigate to={redirectTo} replace />

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validateRegister(form)
    setErrors(found)
    if (!isValid(found)) return
    setSubmitting(true)
    setTimeout(() => {
      register({ name: form.name, email: form.email }) // password intentionally discarded
      toast.success(`Welcome to IRONCORE, ${form.name.trim().split(' ')[0]}.`)
      navigate(redirectTo, { replace: true })
    }, 700)
  }

  return (
    <AuthSplit
      image={PHOTOS.registerAthlete}
      imageAlt="Athlete training with battle ropes"
      headline={['Start', 'today.']}
      caption="Create a free demo account to book coaching sessions, save workouts and track your progress."
    >
      <DemoBadge>Demo sign-up · stored in this browser</DemoBadge>
      <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-none text-white">Create account</h1>
      <p className="mt-3 text-[15px] text-muted">
        Already a member?{' '}
        <Link to="/login" state={location.state} className="font-semibold text-lime underline-offset-4 hover:underline">
          Log in
        </Link>
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-10 grid gap-5">
        <FormInput label="Full name" name="name" icon={User} autoComplete="name" value={form.name} onChange={handleChange} error={errors.name} required />
        <FormInput label="Email" name="email" type="email" icon={Mail} autoComplete="email" value={form.email} onChange={handleChange} error={errors.email} required />
        <div>
          <FormInput label="Password" name="password" type="password" icon={Lock} autoComplete="new-password" value={form.password} onChange={handleChange} error={errors.password} hint="At least 8 characters with letters and a number" required />
          {form.password && (
            <div className="mt-3 flex items-center gap-3" aria-live="polite">
              <div className="grid flex-1 grid-cols-4 gap-1" aria-hidden="true">
                {[1, 2, 3, 4].map((n) => (
                  <span key={n} className={cn('h-1', n <= score ? (score >= 3 ? 'bg-lime' : score === 2 ? 'bg-warning' : 'bg-error') : 'bg-surface')} />
                ))}
              </div>
              <span className="w-20 text-right text-xs font-semibold text-muted">{STRENGTH[score]}</span>
            </div>
          )}
        </div>
        <FormInput label="Confirm password" name="confirmPassword" type="password" icon={Lock} autoComplete="new-password" value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} required />
        <Checkbox name="terms" checked={form.terms} onChange={handleChange} error={errors.terms}>
          I agree to the{' '}
          <Link to="/legal/terms" className="text-white underline underline-offset-2">
            terms
          </Link>{' '}
          and{' '}
          <Link to="/legal/privacy" className="text-white underline underline-offset-2">
            privacy policy
          </Link>
          .
        </Checkbox>
        <PrimaryButton type="submit" fullWidth disabled={submitting} className="mt-2">
          {submitting ? 'Creating account…' : 'Create account'}
        </PrimaryButton>
      </form>
      <p className="mt-8 text-xs leading-relaxed text-muted">Passwords are validated in the browser and then discarded. Nothing is sent to a server.</p>
    </AuthSplit>
  )
}
