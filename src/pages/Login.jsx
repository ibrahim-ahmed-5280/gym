import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Mail, Lock, Zap } from 'lucide-react'
import AuthSplit from '../components/sections/AuthSplit.jsx'
import FormInput from '../components/forms/FormInput.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import DemoBadge from '../components/common/DemoBadge.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { useAuth } from '../hooks/useAuth.js'
import { PHOTOS } from '../data/images.js'
import { isValid, validateLogin } from '../utils/validators.js'

/**
 * Login — controlled form + validation + programmatic navigation.
 * After logging in we send the user back to the page they originally
 * requested (ProtectedRoute stores it in location.state.from).
 */
export default function Login() {
  useDocumentTitle('Log in')
  const { login, demoLogin, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname ?? '/dashboard'

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated && !submitting) return <Navigate to={redirectTo} replace />

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validateLogin(form)
    setErrors(found)
    if (!isValid(found)) return
    setSubmitting(true)
    // Simulated network delay so the loading state is visible
    setTimeout(() => {
      const user = login({ email: form.email }) // the password is never stored
      toast.success(`Welcome back, ${user.name.split(' ')[0]}.`)
      navigate(redirectTo, { replace: true })
    }, 600)
  }

  function handleDemo() {
    setSubmitting(true)
    demoLogin()
    toast.success('Logged in to the demo account.')
    navigate(redirectTo, { replace: true })
  }

  return (
    <AuthSplit
      image={PHOTOS.loginAthlete}
      imageAlt="Athlete preparing to lift in a dark gym"
      headline={['Welcome', 'back.']}
      caption="Pick up where you left off — your sessions, saved workouts and progress are waiting."
    >
      <DemoBadge>Demo login · no real accounts</DemoBadge>
      <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-none text-white">Log in</h1>
      <p className="mt-3 text-[15px] text-muted">
        New here?{' '}
        <Link to="/register" state={location.state} className="font-semibold text-lime underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-10 grid gap-5">
        <FormInput label="Email" name="email" type="email" icon={Mail} autoComplete="email" value={form.email} onChange={handleChange} error={errors.email} required />
        <FormInput label="Password" name="password" type="password" icon={Lock} autoComplete="current-password" value={form.password} onChange={handleChange} error={errors.password} required />
        <PrimaryButton type="submit" fullWidth disabled={submitting} className="mt-2">
          {submitting ? 'Logging in…' : 'Log in'}
        </PrimaryButton>
      </form>

      <div className="my-8 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>
      <SecondaryButton fullWidth icon={Zap} onClick={handleDemo} disabled={submitting}>
        Use demo account
      </SecondaryButton>
      <p className="mt-8 text-xs leading-relaxed text-muted">
        This is a front-end demo. Any email and a password of 6+ characters will work. Passwords are validated but never saved — only your name and email are kept in this browser&apos;s LocalStorage.
      </p>
    </AuthSplit>
  )
}
