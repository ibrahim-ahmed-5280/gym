/**
 * Form validation helpers. Each validator returns an `errors` object:
 * { fieldName: 'Message' }. An empty object means the form is valid.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\d\s-]{7,20}$/

export const isEmail = (value) => EMAIL_RE.test(String(value).trim())

export function validateLogin({ email, password }) {
  const errors = {}
  if (!email.trim()) errors.email = 'Email is required.'
  else if (!isEmail(email)) errors.email = 'Enter a valid email address.'
  if (!password) errors.password = 'Password is required.'
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters.'
  return errors
}

export function validateRegister({ name, email, password, confirmPassword, terms }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Full name is required.'
  else if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters.'
  if (!email.trim()) errors.email = 'Email is required.'
  else if (!isEmail(email)) errors.email = 'Enter a valid email address.'
  if (!password) errors.password = 'Password is required.'
  else if (password.length < 8) errors.password = 'Use at least 8 characters.'
  else if (!/\d/.test(password) || !/[A-Za-z]/.test(password)) errors.password = 'Use letters and at least one number.'
  if (!confirmPassword) errors.confirmPassword = 'Please confirm your password.'
  else if (confirmPassword !== password) errors.confirmPassword = 'Passwords do not match.'
  if (!terms) errors.terms = 'You must accept the demo terms to continue.'
  return errors
}

export function validateContact({ name, email, subject, message }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Please tell us your name.'
  if (!email.trim()) errors.email = 'Email is required.'
  else if (!isEmail(email)) errors.email = 'Enter a valid email address.'
  if (!subject) errors.subject = 'Choose a subject.'
  if (!message.trim()) errors.message = 'Write a short message.'
  else if (message.trim().length < 20) errors.message = 'Message should be at least 20 characters.'
  return errors
}

export function validateBookingContact({ name, email, phone }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Full name is required.'
  if (!email.trim()) errors.email = 'Email is required.'
  else if (!isEmail(email)) errors.email = 'Enter a valid email address.'
  if (phone && !PHONE_RE.test(phone)) errors.phone = 'Enter a valid phone number.'
  return errors
}

export function validateProfile({ name, email }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Name is required.'
  if (!email.trim()) errors.email = 'Email is required.'
  else if (!isEmail(email)) errors.email = 'Enter a valid email address.'
  return errors
}

/** True when an errors object has no keys */
export const isValid = (errors) => Object.keys(errors).length === 0
